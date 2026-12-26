import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {buildSite} from '../tools/build.mjs';
import {createPreview} from '../tools/preview.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const page = read('index.html');
const scriptJson = (html, id) => {
  const match = html.match(new RegExp(`<script id="${id}" type="application/json">([\\s\\S]*?)<\\/script>`));
  assert.ok(match, `${id} JSON exists`);
  return JSON.parse(match[1]);
};
const data = scriptJson(page, 'site-data');
const shop = scriptJson(page, 'shop-catalog');
const sellableSkus = shop.filter(item => item.sellable).map(item => item.sku);
const stockIds = data.filter(item => item.group === 'stock' || (item.tags || []).includes('股票研究') || item.id === 'ashare-local').map(item => item.id);
const projectCopy = t => {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'zhilin-seo-'));
  t.after(() => fs.rmSync(copy, {recursive: true, force: true}));
  for (const name of ['assets', 'content', 'templates', 'admin', 'resume', '资源']) {
    fs.cpSync(path.join(root, name), path.join(copy, name), {recursive: true, dereference: false});
  }
  return copy;
};

test('build writes crawlable robots, sitemap and llms files next to the exported homepage', t => {
  const copy = projectCopy(t);
  buildSite(copy);
  const robots = fs.readFileSync(path.join(copy, 'robots.txt'), 'utf8');
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  for (const privatePath of ['/admin/', '/api/', '/cms/']) assert.match(robots, new RegExp(`^Disallow: ${privatePath.replace(/\//g, '\\/')}$`, 'm'));
  assert.match(robots, /^Sitemap: https:\/\/zhilin\.club\/sitemap\.xml$/m);

  const sitemap = fs.readFileSync(path.join(copy, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(locs, [
    'https://zhilin.club/',
    'https://zhilin.club/assets/games/2048.html',
    'https://zhilin.club/assets/games/tetris.html',
    'https://zhilin.club/assets/games/tank-battle/index.html',
    'https://zhilin.club/assets/games/pixel-hop/index.html',
  ]);
  for (const loc of locs) {
    const local = new URL(loc).pathname;
    const file = local === '/' ? 'index.html' : local.slice(1);
    assert.ok(fs.existsSync(path.join(copy, file)), `${file} is a real published path`);
  }
  assert.equal((sitemap.match(/<url>/g) || []).length, locs.length);
  assert.equal((sitemap.match(/<\/url>/g) || []).length, locs.length);

  const llms = fs.readFileSync(path.join(copy, 'llms.txt'), 'utf8');
  assert.match(llms, /^# 灵机派\n/);
  assert.match(llms, /站点地图：https:\/\/zhilin\.club\/sitemap\.xml/);
  for (const sku of sellableSkus) {
    const item = data.find(entry => entry.sku === sku);
    assert.ok(item, sku);
    assert.ok(llms.includes(`https://zhilin.club/?item=${encodeURIComponent(item.id)}#`), `${item.id} appears in llms.txt`);
  }
  for (const id of ['quant-risk', 'v6-lite']) assert.ok(llms.includes(`https://zhilin.club/?item=${id}#`), `${id} free template appears in llms.txt`);
  assert.match(llms, /不构成投资建议/);
  assert.match(llms, /Umami/);
});

test('homepage head declares canonical, social cards, JSON-LD and static fallback content', () => {
  assert.match(page, /<link rel="canonical" href="https:\/\/zhilin\.club\/">/);
  assert.match(page, /<meta property="og:url" content="https:\/\/zhilin\.club\/">/);
  for (const property of ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) {
    assert.match(page, new RegExp(`<meta property="${property}" content="[^"]+"`), property);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
    assert.match(page, new RegExp(`<meta name="${name}" content="[^"]+"`), name);
  }
  assert.match(page, /<link rel="alternate" type="text\/plain" href="https:\/\/zhilin\.club\/llms\.txt"/);
  assert.doesNotMatch(page, /<!-- CMS:/);
  const ogImage = page.match(/<meta property="og:image" content="https:\/\/zhilin\.club\/([^"]+)"/)[1];
  assert.ok(fs.existsSync(path.join(root, decodeURIComponent(ogImage))));

  const blocks = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1);
  const graph = JSON.parse(blocks[0][1]);
  assert.equal(graph['@context'], 'https://schema.org');
  assert.ok(Array.isArray(graph['@graph']));
  const nodes = graph['@graph'];
  const byType = type => nodes.filter(node => node['@type'] === type);
  for (const type of ['Organization', 'WebSite', 'WebPage', 'Product', 'Service', 'Article']) assert.ok(byType(type).length > 0, type);
  assert.equal(byType('Organization').length, 1);
  assert.equal(byType('WebSite').length, 1);
  assert.equal(byType('WebPage').length, 1);

  const products = byType('Product');
  const services = byType('Service');
  assert.equal(products.length + services.length, sellableSkus.length, 'one offer node per sellable SKU');
  const productBySku = new Map(products.map(item => [item.sku, item]));
  for (const sku of sellableSkus) {
    const item = data.find(entry => entry.sku === sku);
    assert.ok(item, sku);
    const expectedPrice = (shop.find(entry => entry.sku === sku).amount / 100).toFixed(1);
    const offer = item.type === 'service'
      ? services.find(node => node['@id'] === `https://zhilin.club/?item=${item.id}#service`)?.offers
      : productBySku.get(sku)?.offers;
    assert.ok(offer, sku);
    assert.equal(offer.price, expectedPrice, sku);
    assert.equal(offer.priceCurrency, 'CNY', sku);
    assert.equal(offer.availability, 'https://schema.org/InStock', sku);
    assert.match(offer.url, /^https:\/\/zhilin\.club\/\?item=/);
  }
  for (const product of products) {
    assert.ok(sellableSkus.includes(product.sku), product.sku);
    assert.ok(product.name && product.description);
    if (product.image) {
      const local = new URL(product.image).pathname.slice(1);
      assert.ok(fs.existsSync(path.join(root, decodeURIComponent(local))), product.image);
    }
  }
  const articles = byType('Article');
  assert.equal(articles.length, data.filter(item => item.type === 'article').length);
  for (const article of articles) {
    const item = data.find(entry => entry.id === new URL(article.url).searchParams.get('item'));
    assert.ok(item, article.url);
    assert.equal(article.headline, item.title);
    assert.equal(article.description, item.desc);
    assert.ok(article.mainEntityOfPage.startsWith('https://zhilin.club/?item='));
    assert.equal(article.datePublished, /^\d{4}-\d{2}-\d{2}$/.test(item.date || '') ? item.date : undefined);
  }
  assert.doesNotMatch(block0Text(page), /aggregateRating|ratingValue|reviewCount|"review"/i);
  const study = page.match(/<aside class="study-offers" id="study-offers"[\s\S]*?<\/aside>/)?.[0];
  assert.ok(study, 'study offers card exists');
  assert.ok(page.indexOf('id="study-offers"') > page.indexOf('id="hero"'));
  assert.ok(page.indexOf('id="study-offers"') < page.indexOf('id="research"'), 'entry card lives outside the research window');
  for (const item of data.filter(entry => entry.type === 'paid-prompt')) {
    assert.match(study, new RegExp(`href="\\?item=${item.id}#research" data-open="${item.id}"`), item.id);
  }
  assert.match(study, /href="\?item=ashare-local#research" data-open="ashare-local"/);
  assert.match(study, /href="\?item=quant-risk#research" data-open="quant-risk"/);
  assert.match(study, /href="#services"/);
  assert.match(study, /¥99 起/);

  const noscript = page.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1];
  assert.ok(noscript);
  assert.doesNotMatch(noscript, /<!-- CMS:/);
  assert.match(noscript, /<div class="nojs-page">/);
  assert.match(noscript, /<h1>灵机派：AI 创作、独立开发与 A 股投研提示词<\/h1>/);
  for (const id of [...stockIds, 'v6-lite']) {
    const item = data.find(entry => entry.id === id);
    assert.ok(noscript.includes(item.title), `${item.title} is readable without JavaScript`);
  }
  for (const item of data.filter(entry => entry.type === 'service')) assert.ok(noscript.includes(item.title), item.title);
  for (const item of data.filter(entry => entry.type === 'article')) {
    assert.ok(noscript.includes(item.title), item.title);
    const needle = (item.bodyHtml || '').match(/<p>([^<]{6,})<\/p>/)?.[1];
    if (needle) assert.ok(noscript.includes(needle.slice(0, 12)), `${item.id} keeps article body text`);
  }
  assert.match(noscript, /href="assets\/games\/2048\.html"/);
  assert.match(noscript, /渝ICP备2026011149号/);
  assert.doesNotMatch(page, /<main class="workspace" hidden/);
  assert.match(read('assets/desktop/apps.css'), /\.nojs-page\{position:fixed/);
});

function block0Text(html) {
  return html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
}

test('local preview serves robots, sitemap and llms while hiding source files', async t => {
  const server = createPreview();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const [file, mime, needle] of [
    ['robots.txt', 'text/plain', 'Sitemap: https://zhilin.club/sitemap.xml'],
    ['sitemap.xml', 'application/xml', '<loc>https://zhilin.club/</loc>'],
    ['llms.txt', 'text/plain', '# 灵机派'],
  ]) {
    const response = await fetch(`${origin}/${file}`);
    assert.equal(response.status, 200, file);
    assert.equal(response.headers.get('content-type').split(';')[0], mime, file);
    assert.ok((await response.text()).includes(needle), file);
  }
  for (const privatePath of ['/content/settings/site.json', '/templates/index.html', '/tools/seo.mjs', '/package.json', '/%E8%B5%84%E6%BA%90/%E5%86%85%E5%AE%B9%E4%B8%8E%E6%9D%A5%E6%BA%90.json']) {
    assert.equal((await fetch(origin + privatePath)).status, 404, privatePath);
  }
});

class FakeElement {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase();
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.children = [];
    this.textContent = '';
    this.innerHTML = '';
    this.value = '';
    this.hidden = false;
    this.disabled = false;
    this.open = false;
    this.href = '';
    this.type = '';
    this.scrollTop = 0;
    this.isConnected = true;
    this._queries = new Map();
  }
  append(...nodes) { for (const node of nodes) this.children.push(node); }
  replaceChildren(...nodes) { this.children = [...nodes]; }
  addEventListener(type, handler) { (this.listeners[type] ||= []).push(handler); }
  dispatch(type, event = {}) {
    const payload = {target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...event};
    for (const handler of this.listeners[type] || []) handler(payload);
    return payload;
  }
  setAttribute(name, value) { this.attributes[name] = String(value); if (name === 'hidden') this.hidden = true; }
  getAttribute(name) { return Object.hasOwn(this.attributes, name) ? this.attributes[name] : null; }
  showModal() { this.open = true; this.dispatch('open'); }
  close() { if (!this.open) return; this.open = false; this.dispatch('close'); }
  scrollTo() {}
  focus() {}
  select() {}
  getBoundingClientRect() { return {left: 0, right: 0, top: 0, bottom: 0}; }
  getClientRects() { return this.isConnected ? [{}] : []; }
  click() { return this.dispatch('click'); }
  querySelector(selector) { return this._queries.get(selector) || null; }
  querySelectorAll(selector) {
    const all = [];
    const walk = node => {
      for (const child of node.children) {
        if (selector === '[data-buy-sku]' && Object.hasOwn(child.dataset, 'buySku')) all.push(child);
        else if (selector === 'a' && child.tagName === 'A') all.push(child);
        walk(child);
      }
    };
    walk(this);
    return all;
  }
}

function skinHarness({url = 'https://zhilin.club/', available = () => true, buy = () => {}} = {}) {
  let current = new URL(url);
  const dialog = new FakeElement('dialog');
  const related = new FakeElement('div');
  const parts = new Map();
  const part = selector => {
    if (!parts.has(selector)) parts.set(selector, new FakeElement());
    return parts.get(selector);
  };
  for (const selector of ['.dialog-eyebrow', '#detail-title', '.dialog-description', '.dialog-detail', '.dialog-source', '.dialog-status', '.dialog-close', '#detailBuy', '.dialog-actions', '.prompt-content', '.dialog-download']) {
    dialog._queries.set(selector, part(selector));
  }
  dialog._queries.set('#detailRelated', related);
  const source = part('.dialog-source');
  source._queries.set('span', new FakeElement('span'));
  source._queries.set('.origin-link', new FakeElement('a'));
  source._queries.set('.license-link', new FakeElement('a'));
  const detail = part('.dialog-detail');
  detail._queries.set('img[src^="/assets/"]', new FakeElement('img'));
  for (const item of data) {
    const example = new FakeElement('template');
    example.content = new FakeElement('div');
    dialog._queries.set('#example-' + item.id, example);
  }
  const copyButton = new FakeElement('button');
  const openers = ['trend-leader', 'article-0'].map(id => {
    const button = new FakeElement(id === 'article-0' ? 'a' : 'button');
    button.dataset.open = id;
    return button;
  });
  const storage = new Map([['lingjipai-theme', 'paper']]);
  const document = {
    documentElement: {dataset: {theme: 'paper'}},
    getElementById(id) {
      if (id === 'site-data') return {textContent: JSON.stringify(data)};
      if (id === 'detail') return dialog;
      if (id === 'copy-prompt') return copyButton;
      return null;
    },
    querySelector(selector) {
      if (selector === '[data-search-input]') return null;
      if (selector === 'meta[name="theme-color"]') return null;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === '[data-open]') return openers;
      return [];
    },
    createElement(tag) { return new FakeElement(tag); },
    addEventListener() {}
  };
  const location = {
    get href() { return current.href; },
    get pathname() { return current.pathname; },
    get search() { return current.search; },
    get hash() { return current.hash; }
  };
  const history = {
    replaceState(_state, _title, next) { current = new URL(next, current); }
  };
  const window = {
    ZhilinCheckout: {available: true, availableFor: available, buy}
  };
  const context = {
    document, window, location, history, URL, URLSearchParams,
    localStorage: {getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value)},
    matchMedia: () => ({matches: false}),
    addEventListener() {}
  };
  vm.runInNewContext(read('assets/skin.js'), context);
  return {
    dialog, related, parts, part, openers, window,
    get url() { return current; },
    set url(next) { current = new URL(next); }
  };
}

test('item query links open the detail dialog and closing it restores a clean address', () => {
  const context = skinHarness({url: 'https://zhilin.club/?item=trend-leader#research'});
  assert.equal(typeof context.window.LingjiCatalog.openFromLocation, 'function');
  assert.equal(context.window.LingjiCatalog.openFromLocation(), true);
  assert.equal(context.dialog.open, true);
  assert.equal(context.dialog.dataset.item, 'trend-leader');
  assert.match(context.part('#detail-title').textContent, /趋势与龙头/);
  const buy = context.part('#detailBuy');
  assert.equal(buy.hidden, false);
  assert.equal(buy.dataset.buySku, 'trend-leader');
  assert.equal(buy.disabled, false);
  assert.equal(buy.textContent, '微信扫码购买');
  assert.equal(context.url.searchParams.get('item'), 'trend-leader', 'deep-link load keeps the shareable address');
  assert.equal(context.url.hash, '#research');

  context.dialog.close();
  assert.equal(context.dialog.open, false);
  assert.equal(context.url.searchParams.has('item'), false);
  assert.equal(context.url.hash, '#research');

  context.url = new URL('https://zhilin.club/?item=not-a-real-item#research');
  assert.equal(context.window.LingjiCatalog.openFromLocation(), false);
  assert.equal(context.dialog.open, false);
});

test('opening a detail item updates the shareable query and closing clears it', () => {
  const context = skinHarness();
  const view = context.openers.find(button => button.dataset.open === 'trend-leader');
  const buttonEvent = view.click();
  assert.equal(buttonEvent.defaultPrevented, false, 'button clicks keep default behavior');
  assert.equal(context.dialog.open, true);
  assert.equal(context.dialog.dataset.item, 'trend-leader');
  assert.equal(context.url.searchParams.get('item'), 'trend-leader');
  context.dialog.close();
  assert.equal(context.url.searchParams.has('item'), false);

  const link = context.openers.find(button => button.dataset.open === 'article-0');
  const event = link.click();
  assert.equal(event.defaultPrevented, true, 'anchor entries prevent a trailing hash jump');
  assert.equal(context.dialog.dataset.item, 'article-0');
  assert.equal(context.url.searchParams.get('item'), 'article-0');
});

test('stock items and articles offer direct view and WeChat purchase entries for related offers', () => {
  const purchases = [];
  const context = skinHarness({
    available: sku => sellableSkus.includes(sku),
    buy: sku => purchases.push(sku)
  });
  context.window.LingjiCatalog.openItem('article-0');
  assert.equal(context.related.hidden, false);
  const heading = context.related.children[0];
  assert.match(heading.children[1].textContent, /相关投研提示词/);
  assert.equal(context.related.children[1].children.length, 6, 'five other stock offers plus the free research template');
  const row = id => context.related.children[1].children.find(entry => entry.children[0].children[0].textContent === data.find(item => item.id === id).title);
  for (const id of ['trend-leader', 'hot-money', 'countertrend', 'limit-up-pullback']) {
    const entry = row(id);
    assert.ok(entry, id);
    const actions = entry.children[1];
    const view = actions.children.find(child => child.dataset.relatedView === id);
    assert.ok(view && view.textContent === '查看', `${id} has a view button`);
    const price = actions.children.find(child => child.className === 'related-price');
    assert.equal(price.textContent, '¥9.9');
    const buy = actions.children.find(child => child.dataset.buySku === id);
    assert.ok(buy, `${id} has a direct purchase button`);
    assert.equal(buy.disabled, false);
    assert.equal(buy.textContent, '微信扫码购买');
    buy.click();
    assert.equal(purchases.at(-1), id);
  }
  const skillRow = row('ashare-local');
  const skillBuy = skillRow.children[1].children.find(child => child.dataset.buySku === 'ashare-five-strategies');
  assert.ok(skillBuy);
  assert.equal(skillBuy.textContent, '微信扫码购买');
  skillBuy.click();
  assert.equal(purchases.at(-1), 'ashare-five-strategies');
  const freeRow = row('quant-risk');
  assert.equal(freeRow.children[1].children.some(child => Object.hasOwn(child.dataset, 'buySku')), false);
  const freeDownload = freeRow.children[1].children.find(child => child.tagName === 'A');
  assert.ok(freeDownload);
  assert.equal(freeDownload.href, data.find(item => item.id === 'quant-risk').attachment.replace(/^\//, ''));
  assert.equal(freeDownload.textContent, '免费下载 ZIP ↓');

  const view = row('trend-leader').children[1].children.find(child => child.dataset.relatedView === 'trend-leader');
  view.click();
  assert.equal(context.dialog.dataset.item, 'trend-leader');
  assert.equal(context.url.searchParams.get('item'), 'trend-leader');
  assert.equal(row('trend-leader'), undefined, 'current item drops out of its own related list');

  context.window.LingjiCatalog.openItem('article-3');
  assert.match(context.related.children[0].children[1].textContent, /需要协助落地/);
  assert.equal(context.related.children[1].children.length, 3);
  const serviceBuy = context.related.children[1].children[0].children[1].children.find(child => child.dataset.buySku);
  assert.ok(sellableSkus.includes(serviceBuy.dataset.buySku));
  assert.equal(serviceBuy.textContent, '微信扫码购买');
  serviceBuy.click();
  assert.equal(purchases.at(-1), serviceBuy.dataset.buySku);

  context.window.LingjiCatalog.openItem('blue-tuanzi');
  assert.equal(context.related.hidden, true);
  assert.equal(context.related.children.length, 0);
});

test('related purchase buttons stay closed until checkout reports availability', () => {
  const purchases = [];
  const context = skinHarness({available: () => false, buy: sku => purchases.push(sku)});
  context.window.LingjiCatalog.openItem('trend-leader');
  const buyButtons = context.related.querySelectorAll('[data-buy-sku]');
  assert.ok(buyButtons.length > 0);
  for (const button of buyButtons) {
    assert.equal(button.disabled, true);
    assert.equal(button.textContent, '购买暂未开放');
    button.click();
  }
  assert.deepEqual(purchases, [], 'closed buttons never start an order');
});

test('desktop boot keeps the deep-link hook and production-only Umami injection', () => {
  const os = read('assets/desktop/os.js');
  assert.match(os, /route\(\);\s*window\.LingjiCatalog\?\.openFromLocation\?\.\(\);/);
  const analytics = os.slice(os.indexOf("if (location.hostname === 'zhilin.club')"));
  assert.match(analytics, /script\.src = '\/analytics\.js'/);
  assert.match(analytics, /script\.dataset\.websiteId = '839f8301-213a-4a93-8036-e65c33cfae67'/);
  assert.match(analytics, /script\.dataset\.domains = location\.hostname/);
  assert.match(read('templates/index.html'), /<script src="assets\/desktop\/os\.js"/);
});
