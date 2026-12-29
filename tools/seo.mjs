import {SHOP_CATALOG} from './shop-catalog.mjs';

export const SITE_ORIGIN = 'https://zhilin.club';
export const SITE_NAME = '灵机派';
export const SITE_TITLE = '灵机派 OS · 成都像素桌面';
export const SITE_DESCRIPTION = '从成都的屋顶打开灵机派 OS：A 股投研提示词（¥9.9 起）、免费研究模板与观澜历史试算，AI 工具配置与工作流搭建服务，以及像素桌面、短片和小游戏。';

const STOCK_IDS = ['trend-leader', 'hot-money', 'countertrend', 'limit-up-pullback', 'quant-risk', 'v6-lite', 'ashare-local'];
const SERVICE_IDS = ['investment-agent-remote', 'one-on-one', 'workflow-building'];
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const absoluteAsset = value => `${SITE_ORIGIN}/${encodeURI(String(value).replace(/^\//, ''))}`;
const date = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? value : '';

export function isStockItem(item) {
  return Boolean(item) && (item.group === 'stock' || STOCK_IDS.includes(item.id) || (item.tags || []).includes('股票研究'));
}

function sectionAnchor(item) {
  if (item.type === 'service') return 'services';
  if (item.type === 'article') return isStockItem(item) ? 'research' : 'articles';
  if (item.type === 'product') return 'projects';
  if (isStockItem(item)) return 'research';
  return 'library';
}

export function itemPath(item) {
  return `?item=${encodeURIComponent(item.id)}#${sectionAnchor(item)}`;
}

export function itemUrl(item) {
  return `${SITE_ORIGIN}/${itemPath(item)}`;
}

function itemId(item, suffix) {
  return `${SITE_ORIGIN}/?item=${encodeURIComponent(item.id)}#${suffix}`;
}

function shortTitle(item) {
  return item.title.replace(/^A 股研究提示词｜/, '').replace(/^A 股研究资料整理卡 · /, '');
}

function offerFor(item, organizationId) {
  const amount = SHOP_CATALOG[item.sku]?.amount;
  if (amount == null) return null;
  return {
    '@type': 'Offer',
    url: itemUrl(item),
    price: (amount / 100).toFixed(1),
    priceCurrency: 'CNY',
    availability: 'https://schema.org/InStock',
    seller: {'@id': organizationId},
  };
}

export function buildJsonLd(items) {
  const organizationId = `${SITE_ORIGIN}/#organization`;
  const websiteId = `${SITE_ORIGIN}/#website`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      description: '灵机派位于成都，做 AI 应用与创作工具，提供 A 股投研提示词、免费研究模板、工具配置与工作流搭建服务。',
      logo: {'@type': 'ImageObject', url: `${SITE_ORIGIN}/assets/desktop/flower.svg`},
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: '灵机派 OS',
      alternateName: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      description: SITE_DESCRIPTION,
      inLanguage: 'zh-CN',
      publisher: {'@id': organizationId},
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}/#webpage`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: 'zh-CN',
      isPartOf: {'@id': websiteId},
      about: {'@id': organizationId},
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/assets/og-cover.jpg`,
        width: 1200,
        height: 630,
      },
    },
  ];
  for (const item of items) {
    if (!item.sku) continue;
    const offer = offerFor(item, organizationId);
    if (!offer) continue;
    if (item.type === 'service') {
      graph.push({
        '@type': 'Service',
        '@id': itemId(item, 'service'),
        name: item.title,
        description: item.desc,
        provider: {'@id': organizationId},
        offers: offer,
      });
      continue;
    }
    const product = {
      '@type': 'Product',
      '@id': itemId(item, 'product'),
      name: item.title,
      description: item.desc,
      sku: item.sku,
      brand: {'@type': 'Brand', name: SITE_NAME},
      offers: offer,
    };
    if (item.image) product.image = absoluteAsset(item.image);
    graph.push(product);
  }
  for (const item of items) {
    if (item.type !== 'article') continue;
    const article = {
      '@type': 'Article',
      '@id': itemId(item, 'article'),
      headline: item.title,
      description: item.desc,
      url: itemUrl(item),
      inLanguage: 'zh-CN',
      mainEntityOfPage: itemUrl(item),
      publisher: {'@id': organizationId},
      author: item.source && item.source !== '本站原创' ? {'@type': 'Organization', name: item.source} : {'@id': organizationId},
    };
    const published = date(item.date);
    if (published) article.datePublished = published;
    if (item.image) article.image = absoluteAsset(item.image);
    if (item.tag) article.articleSection = item.tag;
    graph.push(article);
  }
  return {'@context': 'https://schema.org', '@graph': graph};
}

export function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    'Disallow: /api/',
    'Disallow: /cms/',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml() {
  const paths = [
    '/',
    '/assets/games/2048.html',
    '/assets/games/tetris.html',
    '/assets/games/tank-battle/index.html',
    '/assets/games/pixel-hop/index.html',
  ];
  const rows = paths.map((pathname, index) => `  <url>
    <loc>${escapeHtml(SITE_ORIGIN + pathname)}</loc>
    <changefreq>${index === 0 ? 'weekly' : 'monthly'}</changefreq>
    <priority>${index === 0 ? '1.0' : '0.5'}</priority>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;
}

export function buildStudyOffers(items) {
  const paid = items.filter(item => item.type === 'paid-prompt' && item.sku);
  const skill = items.find(item => item.id === 'ashare-local' && item.sku);
  const free = items.filter(item => item.id === 'quant-risk' || item.id === 'v6-lite');
  const services = items.filter(item => item.type === 'service');
  if (!paid.length && !skill) return '';
  const rows = paid.map(item => `<a class="study-item" href="${escapeHtml(itemPath(item))}" data-open="${escapeHtml(item.id)}">
        <span class="study-name"><strong>${escapeHtml(shortTitle(item))}</strong><small>${escapeHtml(item.desc)}</small></span>
        <span class="study-price">${escapeHtml(item.price)}</span>
      </a>`).join('\n      ');
  const links = [];
  if (skill) links.push(`<a href="${escapeHtml(itemPath(skill))}" data-open="${escapeHtml(skill.id)}"><b>${escapeHtml(skill.title)}</b><span>${escapeHtml(skill.price)}</span></a>`);
  for (const item of free) links.push(`<a href="${escapeHtml(itemPath(item))}" data-open="${escapeHtml(item.id)}"><b>${escapeHtml(item.title)}</b><span>${item.attachment ? '免费下载' : '免费体验'}</span></a>`);
  if (services.length) {
    const minimum = Math.min(...services.map(item => SHOP_CATALOG[item.sku]?.amount ?? Infinity));
    links.push(`<a href="#services"><b>远程协助 / 一对一咨询 / 工作流定制</b><span>¥${(minimum / 100).toFixed(0)} 起</span></a>`);
  }
  return `<aside class="study-offers" id="study-offers" aria-labelledby="study-offers-title">
      <div class="study-head">
        <div><small>A 股投研 · 微信扫码即买</small><h2 id="study-offers-title">研究提示词与 AI 工具</h2></div>
        <a class="study-more" href="#research">股票研究窗口 →</a>
      </div>
      <div class="study-grid">
      ${rows}
      </div>
      <div class="study-more-links">
      ${links.join('\n      ')}
      </div>
    </aside>`;
}

export function buildNoScriptContent(items) {
  const stock = items.filter(isStockItem);
  const services = items.filter(item => item.type === 'service');
  const articles = items.filter(item => item.type === 'article').sort((a, b) => (b.date || '').localeCompare(a.date || '') || (a.order ?? 0) - (b.order ?? 0));
  const tools = items.filter(item => ['open-prompt', 'paid-prompt', 'link-prompt', 'skill', 'local-skill'].includes(item.type) && !isStockItem(item));
  const linked = (item, anchor = itemPath(item)) => `<a href="${escapeHtml(anchor)}">${escapeHtml(item.title)}</a>`;
  const note = item => item.price ? `（${escapeHtml(item.price)}）` : item.attachment ? '（免费下载）' : item.sku ? '' : '';
  return `<div class="nojs-page">
  <header>
    <p class="nojs-kicker">LINGJIPAI OS · 成都像素桌面</p>
    <h1>灵机派：AI 创作、独立开发与 A 股投研提示词</h1>
    <p>一些灵感，在这里变成作品。灵机派在成都做 AI 应用和创作工具，提供 A 股投研提示词、免费研究模板，以及 AI 工具配置和工作流搭建服务。启用 JavaScript 后可以体验像素桌面与微信扫码购买；以下是无需脚本也能阅读的核心内容。</p>
  </header>
  <section>
    <h2>A 股投研提示词与模板</h2>
    <ul>
      ${stock.map(item => `<li>${linked(item)}${note(item)} — ${escapeHtml(item.desc)}</li>`).join('\n      ')}
    </ul>
    <p>已购买的内容可在站内「我的购买」按订单找回。内容仅供学习和研究，不构成投资建议。</p>
  </section>
  <section>
    <h2>服务与合作</h2>
    <ul>
      ${services.map(item => `<li>${linked(item)}（${escapeHtml(item.tag || '')}）— ${escapeHtml(item.desc)}</li>`).join('\n      ')}
    </ul>
  </section>
  <section>
    <h2>投研手记与创作手记</h2>
    ${articles.map(item => `<article>
      <h3>${linked(item)}</h3>
      <p>${escapeHtml([item.date, item.tag].filter(Boolean).join(' · '))}</p>
      <p>${escapeHtml(item.desc)}</p>
      <div class="markdown-body">${item.bodyHtml || ''}</div>
    </article>`).join('\n    ')}
  </section>
  <section>
    <h2>AI 工具箱</h2>
    <ul>
      ${tools.map(item => `<li>${linked(item)} — ${escapeHtml(item.desc)}</li>`).join('\n      ')}
    </ul>
  </section>
  <section>
    <h2>桌面应用与小游戏</h2>
    <p>灵机影院、灵机实验室、股票研究、游戏厅、作品集、创作手记与灵机随身听可在启用 JavaScript 后打开。也可以直接进入独立小游戏：<a href="assets/games/2048.html">2048</a>、<a href="assets/games/tetris.html">方块时间</a>、<a href="assets/games/tank-battle/index.html">坦克大战</a>、<a href="assets/games/pixel-hop/index.html">像素跳跃</a>。</p>
  </section>
  <footer><p>© 2026 灵机派 · 中国成都 · 渝ICP备2026011149号</p></footer>
</div>`;
}

export function buildLlmsTxt(items) {
  const paid = items.filter(item => item.sku && item.type !== 'service');
  const free = items.filter(item => ['open-prompt', 'link-prompt'].includes(item.type) && isStockItem(item));
  const services = items.filter(item => item.type === 'service');
  const articles = items.filter(item => item.type === 'article').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const tools = items.filter(item => ['open-prompt', 'link-prompt', 'skill'].includes(item.type) && !isStockItem(item));
  const entry = item => `- [${item.title}](${itemUrl(item)}): ${item.desc}${item.price ? `（${item.price}）` : item.tag ? `（${item.tag}）` : ''}`;
  const lines = [
    `# ${SITE_NAME}`,
    '',
    '> 灵机派是位于成都的 AI 创作与独立开发工作室。站点提供 A 股投研提示词、免费研究模板、AI 工具配置与工作流搭建服务，以及像素桌面、短片、实验和小游戏。',
    '',
    `- 站点：${SITE_ORIGIN}/`,
    `- 站点地图：${SITE_ORIGIN}/sitemap.xml`,
    '',
  ];
  if (paid.length) lines.push('## A 股投研提示词与工具（微信扫码购买）', '', ...paid.map(entry), '');
  if (free.length) lines.push('## 免费研究模板', '', ...free.map(entry), '');
  if (services.length) lines.push('## AI 投研与工具服务', '', ...services.map(entry), '');
  if (articles.length) lines.push('## 投研手记与创作手记', '', ...articles.map(entry), '');
  if (tools.length) lines.push('## AI 工具箱', '', ...tools.map(entry), '');
  lines.push(
    '## 使用说明',
    '',
    '- 收费提示词、Skill 与服务通过页面内的微信支付二维码购买；「加我微信」二维码仅用于联系，不参与结算。',
    '- 行情、历史试算与投研内容仅供学习和研究，不构成投资建议；历史试算不代表未来表现。',
    '- 本站访问统计使用自托管 Umami，仅在生产域名启用。',
    '',
  );
  return lines.join('\n');
}
