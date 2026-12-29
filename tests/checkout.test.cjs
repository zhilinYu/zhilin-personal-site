const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { runInNewContext } = require('node:vm');
const { webcrypto } = require('node:crypto');

const source = readFileSync(resolve(__dirname, '../assets/checkout.js'), 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));
function deferred() {
  let resolve, reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}
function response(data, status = 200) {
  return { ok: status < 400, status, json: async () => data, blob: async () => new Blob(['test']) };
}
function harness({ purchases = [], fetchOrder, available = true, storageFails = false, nonSellableSkus = [], unavailableSkus = [], statusResponse, includeDetail = false } = {}) {
  const elements = new Map();
  function element(id) {
    if (elements.has(id)) return elements.get(id);
    const handlers = {};
    const el = {
      textContent: '', hidden: false, open: false, disabled: false, children: [], dataset: {},
      addEventListener(type, fn) { handlers[type] = fn; },
      click() { return handlers.click?.(); },
      showModal() { this.open = true; },
      close() { this.open = false; handlers.close?.(); },
      removeAttribute(name) { delete this[name]; },
      setAttribute(name, value) { this[name] = value; },
      replaceChildren() { this.children = []; },
      append(child) { this.children.push(child); },
      remove() {}, focus() {},
    };
    elements.set(id, el);
    return el;
  }
  const shop = ['quant-risk', 'trend-leader', 'hot-money', 'countertrend', 'limit-up-pullback', 'research-bundle', 'ashare-five-strategies', 'investment-agent-remote', 'one-on-one', 'workflow-building'].map(sku => ({sku, title:sku, amount:sku === 'research-bundle' ? 3990 : ['one-on-one','workflow-building'].includes(sku) ? 19900 : 990, sellable:sku !== 'research-bundle' && !nonSellableSkus.includes(sku)}));
  element('shop-catalog').textContent = JSON.stringify(shop);
  const buyButtons = shop.filter(item => item.sellable).map(item => {
    const button = element('buy-' + item.sku); button.dataset.buySku = item.sku; return button;
  });
  if (includeDetail) {
    const detailButton = element('detailBuy');
    detailButton.dataset.buySku = '';
    detailButton.disabled = true;
    detailButton.textContent = '购买暂未开放';
    buyButtons.push(detailButton);
  }
  const statusRequest = statusResponse && typeof statusResponse.then === 'function'
    ? statusResponse
    : Promise.resolve(response(statusResponse ?? { available, available_skus: shop.filter(item => !unavailableSkus.includes(item.sku)).map(item => item.sku) }));
  const windowHandlers = {};
  const window = { addEventListener(type, fn) { windowHandlers[type] = fn; } };
  let saved = JSON.stringify(purchases), blobId = 0;
  const requests = [];
  runInNewContext(source, {
    window,
    document: {
      getElementById: element,
      querySelectorAll: () => buyButtons,
      createElement: () => element('created-' + elements.size),
      body: element('body'),
    },
    localStorage: { getItem: () => saved, setItem: (_, value) => { if (storageFails) throw Error('storage disabled'); saved = value; } },
    crypto: webcrypto, Uint8Array, Date, AbortSignal,
    URL: { createObjectURL: () => 'blob:test-' + ++blobId, revokeObjectURL() {} },
    setTimeout: () => 1, clearTimeout() {},
    fetch: (url, options) => {
      requests.push({ url, options });
      if (url === '/api/shop/status') return statusRequest;
      return fetchOrder(url, options);
    },
  });
  return {
    elements, requests, element,
    buy: async (sku = 'quant-risk') => { await flush(); return element('buy-' + sku).click(); },
    navigate: () => windowHandlers.popstate(),
    window,
    saved: () => JSON.parse(saved),
  };
}

// Changing the poll result-order protection must make these two tests fail.
test('older pending response cannot overwrite a newer paid result', async () => {
  const oldPoll = deferred();
  let queries = 0;
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder(url) {
      if (url.endsWith('/qr')) return Promise.resolve(response({}));
      return ++queries === 1 ? oldPoll.promise : Promise.resolve(response({ status: 'PAID' }));
    },
  });
  await page.buy();
  page.element('checkoutRefresh').click();
  await flush();
  assert.equal(page.element('checkoutDownload').hidden, false);
  oldPoll.resolve(response({ status: 'PENDING', qr_available: true }));
  await flush();
  assert.equal(page.element('checkoutDownload').hidden, false);
  assert.equal(page.element('checkoutQr').hidden, true);
  assert.match(page.element('checkoutStatus').textContent, /付款已确认/);
});

test('older QR response cannot reappear after a newer paid result', async () => {
  const oldQr = deferred();
  let queries = 0;
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder(url) {
      if (url.endsWith('/qr')) return oldQr.promise;
      return Promise.resolve(response(++queries === 1 ? { status: 'PENDING', qr_available: true } : { status: 'PAID' }));
    },
  });
  await page.buy();
  await flush();
  page.element('checkoutRefresh').click();
  await flush();
  oldQr.resolve(response({}));
  await flush();
  assert.equal(page.element('checkoutQr').hidden, true);
  assert.match(page.element('checkoutStatus').textContent, /付款已确认/);
});

// Removing generation protection from download messages must make this fail.
test('download completion does not overwrite a newly opened purchase history', async () => {
  const download = deferred();
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder: url => url.endsWith('/download') ? download.promise : Promise.resolve(response({ status: 'PAID' })),
  });
  await page.buy();
  await flush();
  const downloading = page.element('checkoutDownload').click();
  page.element('checkoutClose').click();
  page.element('myPurchases').click();
  const historyStatus = page.element('checkoutStatus').textContent;
  download.resolve(response({}));
  await downloading;
  assert.equal(page.element('checkoutStatus').textContent, historyStatus);
  assert.equal(page.element('body').children.length, 0, 'closed checkout must not trigger a late file download');
});

test('expired lost-response order retains its identity and next purchase uses a new token', async () => {
  const oldToken = 'a'.repeat(64);
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: oldToken, created: Date.now() - 16 * 60 * 1000 }],
    fetchOrder(url, options) {
      if (url === '/api/shop/orders') {
        if (options.headers['Idempotency-Key'] === oldToken) {
          return Promise.resolve(response({ id: 'expired-order', status: 'PENDING', error: '订单已到期，请重新购买' }, 410));
        }
        return Promise.resolve(response({ id: 'new-order', status: 'PENDING' }, 201));
      }
      return Promise.resolve(response({ status: 'PENDING', qr_available: false }));
    },
  });
  await page.buy();
  assert.equal(page.saved()[0].id, 'expired-order');
  page.element('checkoutClose').click();
  await page.buy();
  const creates = page.requests.filter(request => request.url === '/api/shop/orders');
  assert.equal(creates.length, 2);
  assert.notEqual(creates[1].options.headers['Idempotency-Key'], oldToken);
  assert.equal(page.saved().find(order => order.token === oldToken).id, 'expired-order');
});

test('older failed poll cannot overwrite a newer paid result', async () => {
  const oldPoll = deferred();
  let queries = 0;
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder: () => ++queries === 1 ? oldPoll.promise : Promise.resolve(response({ status: 'PAID' })),
  });
  await page.buy();
  page.element('checkoutRefresh').click();
  await flush();
  oldPoll.resolve(response({ error: '旧查询失败' }, 502));
  await flush();
  assert.match(page.element('checkoutStatus').textContent, /付款已确认/);
});

test('download error does not overwrite a newly opened purchase history', async () => {
  const download = deferred();
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder: url => url.endsWith('/download') ? download.promise : Promise.resolve(response({ status: 'PAID' })),
  });
  await page.buy();
  await flush();
  const downloading = page.element('checkoutDownload').click();
  page.element('checkoutClose').click();
  page.element('myPurchases').click();
  const historyStatus = page.element('checkoutStatus').textContent;
  download.resolve(response({ error: '旧下载失败' }, 502));
  await downloading;
  assert.equal(page.element('checkoutStatus').textContent, historyStatus);
  assert.equal(page.element('checkoutDownload').disabled, false);
});

test('closing an order while its poll is pending preserves reopened history', async () => {
  const poll = deferred();
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder: () => poll.promise,
  });
  await page.buy();
  page.element('checkoutClose').click();
  page.element('myPurchases').click();
  const historyStatus = page.element('checkoutStatus').textContent;
  poll.resolve(response({ status: 'PAID' }));
  await flush();
  assert.equal(page.element('checkoutStatus').textContent, historyStatus);
  assert.equal(page.element('checkoutDownload').hidden, true);
});

test('download completion still updates the active order', async () => {
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'order-1', created: Date.now() }],
    fetchOrder: () => Promise.resolve(response({ status: 'PAID' })),
  });
  await page.buy();
  await flush();
  await page.element('checkoutDownload').click();
  assert.match(page.element('checkoutStatus').textContent, /下载已开始/);
  assert.equal(page.element('checkoutDownload').disabled, false);
  assert.equal(page.element('body').children.length, 1);
});

test('manual retry recovers a failed creation using the same order and token', async () => {
  let creates = 0;
  const page = harness({ fetchOrder(url) {
    if (url === '/api/shop/orders') {
      creates++;
      return Promise.resolve(creates === 1
        ? response({ id: 'recover-order', error: '暂时不可用', retryable: true, retry_after: 5 }, 502)
        : response({ id: 'recover-order', status: 'PENDING', retryable: false }));
    }
    if (url.endsWith('/qr')) return Promise.resolve(response({}));
    return Promise.resolve(creates === 1
      ? response({ error: '微信尚无订单', retryable: true, retry_after: 0 }, 502)
      : response({ status: 'PENDING', qr_available: true, retryable: false }));
  }});
  await page.buy();
  await flush();
  assert.equal(page.element('checkoutRefresh').textContent, '重新获取付款二维码');
  await page.element('checkoutRefresh').click();
  await flush();
  const posts = page.requests.filter(request => request.url === '/api/shop/orders');
  assert.equal(posts.length, 2);
  assert.equal(posts[0].options.headers['Idempotency-Key'], posts[1].options.headers['Idempotency-Key']);
  assert.equal(page.saved().length, 1);
  assert.equal(page.saved()[0].id, 'recover-order');
  assert.equal(page.element('checkoutQr').hidden, false);
});

test('retry from history preserves the selected older order rather than choosing a newer same-SKU record', async () => {
  const oldToken = 'a'.repeat(64), newerToken = 'b'.repeat(64);
  const page = harness({
    purchases: [
      { sku: 'quant-risk', token: oldToken, id: 'old-order', created: Date.now() - 1000 },
      { sku: 'quant-risk', token: newerToken, id: 'newer-order', created: Date.now() },
    ],
    fetchOrder(url) {
      if (url === '/api/shop/orders') return Promise.resolve(response({ id: 'old-order', status: 'PENDING' }));
      return Promise.resolve(response({ status: 'CREATING', qr_available: false, retryable: true, retry_after: 0 }));
    },
  });
  page.element('myPurchases').click();
  await page.element('purchaseList').children[1].click();
  await flush();
  await page.element('checkoutRefresh').click();
  await flush();
  const posts = page.requests.filter(request => request.url === '/api/shop/orders');
  assert.equal(posts.length, 1);
  assert.equal(posts[0].options.headers['Idempotency-Key'], oldToken);
});

test('delayed retry response cannot overwrite reopened purchase history', async () => {
  const retry = deferred();
  const page = harness({
    purchases: [{ sku: 'quant-risk', token: 'a'.repeat(64), id: 'retry-order', created: Date.now() }],
    fetchOrder: url => url === '/api/shop/orders' ? retry.promise
      : Promise.resolve(response({ status: 'CREATING', qr_available: false, retryable: true, retry_after: 0 })),
  });
  await page.buy();
  await flush();
  const retrying = page.element('checkoutRefresh').click();
  page.element('checkoutClose').click();
  page.element('myPurchases').click();
  const historyStatus = page.element('checkoutStatus').textContent;
  retry.resolve(response({ id: 'retry-order', status: 'PENDING' }));
  await retrying;
  await flush();
  assert.equal(page.element('checkoutStatus').textContent, historyStatus);
  assert.equal(page.requests.filter(request => request.url === '/api/shop/orders').length, 1);
});

test('double purchase click creates one request with only the SKU', async () => {
  const create = deferred();
  const page = harness({fetchOrder: url => url === '/api/shop/orders' ? create.promise : Promise.resolve(response({status:'PENDING'}))});
  const first = page.buy();
  await flush(); await page.buy();
  const posts = page.requests.filter(x=>x.url === '/api/shop/orders');
  assert.equal(posts.length,1);
  assert.deepEqual(JSON.parse(posts[0].options.body),{sku:'quant-risk'});
  assert.match(posts[0].options.headers['Idempotency-Key'],/^[a-f0-9]{64}$/);
  create.resolve(response({id:'one-order',status:'PENDING'},201));await first;
  assert.equal(page.saved().length,1);
});

test('unavailable shop and denied browser storage never submit orders', async () => {
  for (const option of [{available:false},{storageFails:true}]) {
    const page = harness({...option,fetchOrder:()=>{throw Error('must not call provider');}});
    await page.buy();
    assert.equal(page.requests.filter(x=>x.url === '/api/shop/orders').length,0);
    if(option.storageFails)assert.match(page.element('checkoutStatus').textContent,/无法保存购买记录/);
  }
});

test('refunded and closed orders hide QR and download', async () => {
  for (const state of ['REFUNDED','CLOSED','EXPIRED']) {
    const page = harness({purchases:[{sku:'quant-risk',id:'terminal',token:'a'.repeat(64),created:Date.now()}],fetchOrder:()=>Promise.resolve(response({status:state,qr_available:true}))});
    await page.buy();await flush();
    assert.equal(page.element('checkoutDownload').hidden,true);
    assert.equal(page.element('checkoutQr').hidden,true);
    assert.match(page.element('checkoutStatus').textContent,state==='REFUNDED'?/已退款/:/到期或关闭/);
  }
});

test('browser return navigation invalidates outstanding status responses', async () => {
  const query=deferred();
  const page=harness({purchases:[{sku:'quant-risk',id:'return-order',token:'a'.repeat(64),created:Date.now()}],fetchOrder:()=>query.promise});
  await page.buy();page.navigate();
  assert.equal(page.element('checkoutDialog').open,false);
  page.element('myPurchases').click();const message=page.element('checkoutStatus').textContent;
  query.resolve(response({status:'PAID'}));await flush();
  assert.equal(page.element('checkoutStatus').textContent,message);
  assert.equal(page.element('checkoutDownload').hidden,true);
});

test('old bundle purchase remains recoverable at its existing price',async()=>{
  const page=harness({purchases:[{sku:'research-bundle',id:'old-bundle',token:'a'.repeat(64),created:1}],fetchOrder:()=>Promise.resolve(response({status:'PAID'}))});
  page.element('myPurchases').click();await page.element('purchaseList').children[0].click();await flush();
  assert.equal(page.element('checkoutPrice').textContent,'¥39.9');
  assert.equal(page.element('checkoutDownload').hidden,false);
  assert.equal(page.requests.filter(x=>x.url === '/api/shop/orders').length,0);
});

test('confirmed refunded order is retained in history and a new purchase uses a new token',async()=>{
  const old='a'.repeat(64);
  const page=harness({purchases:[{sku:'quant-risk',id:'refunded-order',token:old,created:Date.now()}],fetchOrder:url=>Promise.resolve(response(url==='/api/shop/orders'?{id:'new-order',status:'PENDING'}:{status:'REFUNDED'}))});
  await page.buy();await flush();page.element('checkoutClose').click();await page.buy();
  const posts=page.requests.filter(x=>x.url==='/api/shop/orders');
  assert.equal(posts.length,1);assert.notEqual(posts[0].options.headers['Idempotency-Key'],old);
  assert.equal(page.saved().find(x=>x.token===old).status,'REFUNDED');
});


test('non-sellable quant-risk stays recoverable from existing purchase history', async () => {
  const page = harness({
    nonSellableSkus: ['quant-risk'],
    purchases: [{ sku:'quant-risk', token:'a'.repeat(64), id:'old-quant-order', created:Date.now() }],
    fetchOrder: url => Promise.resolve(response({ status:'PAID' })),
  });

  page.element('myPurchases').click();
  assert.equal(page.element('purchaseList').children.length, 1);
  await page.element('purchaseList').children[0].click();
  await flush();

  assert.equal(page.element('checkoutTitle').textContent, 'quant-risk');
  assert.equal(page.requests.filter(request => request.url === '/api/shop/orders').length, 0);
  assert.ok(page.requests.some(request => request.url === '/api/shop/orders/old-quant-order'));
  assert.equal(page.element('checkoutDownload').hidden, false);
});

test('missing paid Skill disables only its own checkout button',async()=>{
  const page=harness({unavailableSkus:['ashare-five-strategies'],fetchOrder:()=>Promise.resolve(response({id:'new',status:'PENDING'}))});
  await flush();
  assert.equal(page.window.ZhilinCheckout.availableFor('ashare-five-strategies'),false);
  assert.equal(page.window.ZhilinCheckout.availableFor('trend-leader'),true);
  await page.buy('ashare-five-strategies');
  assert.equal(page.requests.filter(r=>r.url==='/api/shop/orders').length,0);
  await page.buy('trend-leader');
  assert.equal(page.requests.filter(r=>r.url==='/api/shop/orders').length,1);
});

test('old payment service keeps old products available while new Skill and retired SKU stay closed',async()=>{
  const page=harness({statusResponse:{available:true},fetchOrder:()=>Promise.resolve(response({id:'new',status:'PENDING'}))});
  await flush();
  assert.equal(page.window.ZhilinCheckout.availableFor('trend-leader'),true);
  assert.equal(page.window.ZhilinCheckout.availableFor('ashare-five-strategies'),false);
  assert.equal(page.window.ZhilinCheckout.availableFor('quant-risk'),false);
  await page.buy('ashare-five-strategies');
  assert.equal(page.requests.filter(r=>r.url==='/api/shop/orders').length,0);
  await page.buy('trend-leader');
  assert.equal(page.requests.filter(r=>r.url==='/api/shop/orders').length,1);
});

test('new service empty or invalid SKU list fails closed',async()=>{
  for (const available_skus of [[],null]) {
    const page=harness({statusResponse:{available:true,available_skus},fetchOrder:()=>{throw Error('unexpected order')}});
    await flush();
    assert.equal(page.window.ZhilinCheckout.availableFor('trend-leader'),false);
    assert.equal(page.window.ZhilinCheckout.availableFor('ashare-five-strategies'),false);
    await page.buy('trend-leader');
    assert.equal(page.requests.filter(r=>r.url==='/api/shop/orders').length,0);
  }
});


test('service checkout requires contact, keeps it out of browser storage, and never offers a download', async () => {
  const page = harness({fetchOrder(url, options) {
    if (url === '/api/shop/orders') return Promise.resolve(response({id:'service-1',status:'PENDING'}, 201));
    return Promise.resolve(response({status:'PAID'}));
  }});
  await page.buy('investment-agent-remote');
  assert.equal(page.element('checkoutContact').hidden, false);
  await page.element('checkoutSubmit').click();
  assert.equal(page.requests.filter(x=>x.url === '/api/shop/orders').length, 0);
  page.element('checkoutPhone').value = '13800138000';
  await page.element('checkoutSubmit').click();
  await flush();
  const request = page.requests.find(x=>x.url === '/api/shop/orders');
  assert.equal(JSON.parse(request.options.body).phone, '13800138000');
  assert.doesNotMatch(JSON.stringify(page.saved()), /13800138000/);
  assert.equal(page.element('checkoutDownload').hidden, true);
  assert.match(page.element('checkoutStatus').textContent, /联系电话/);
});


test('workflow service clearly identifies the charge as a deposit before and after payment', async () => {
  const page = harness({fetchOrder(url) {
    if (url === '/api/shop/orders') return Promise.resolve(response({id:'service-deposit',status:'PENDING'}, 201));
    return Promise.resolve(response({status:'PAID'}));
  }});
  await page.buy('workflow-building');
  assert.match(page.element('checkoutPrice').textContent, /¥199\.0 定金.*补差价/);
  assert.equal(page.element('checkoutContact').hidden, false);
  page.element('checkoutPhone').value = '13800138000';
  await page.element('checkoutSubmit').click();
  await flush();
  assert.match(page.element('checkoutStatus').textContent, /定金已确认.*补差价/);
  assert.equal(page.element('checkoutDownload').hidden, true);
  assert.doesNotMatch(JSON.stringify(page.saved()), /13800138000/);
});

test('a detail button opened before shop status becomes purchasable once status arrives', async () => {
  const status = deferred();
  const page = harness({
    includeDetail: true,
    nonSellableSkus: ['quant-risk'],
    statusResponse: status.promise,
    fetchOrder(url) {
      if (url === '/api/shop/orders') return Promise.resolve(response({id: 'detail-order', status: 'PENDING'}, 201));
      return Promise.resolve(response({status: 'PENDING', qr_available: false}));
    },
  });
  const detail = page.element('detailBuy');
  // The detail dialog opened while /api/shop/status was still pending.
  detail.dataset.buySku = 'trend-leader';
  detail.disabled = true;
  detail.textContent = '购买暂未开放';
  await detail.click();
  await flush();
  assert.equal(page.requests.filter(request => request.url === '/api/shop/orders').length, 0, 'pending status never starts an order');

  status.resolve(response({available: true, available_skus: [
    'trend-leader', 'hot-money', 'countertrend', 'limit-up-pullback', 'ashare-five-strategies',
    'investment-agent-remote', 'one-on-one', 'workflow-building', 'quant-risk', 'research-bundle',
  ]}));
  await flush();

  assert.equal(detail.disabled, false);
  assert.equal(detail.textContent, '微信扫码购买');
  for (const sku of ['trend-leader', 'hot-money', 'countertrend', 'limit-up-pullback', 'ashare-five-strategies', 'investment-agent-remote', 'one-on-one', 'workflow-building']) {
    const button = page.element('buy-' + sku);
    assert.equal(button.disabled, false, sku);
    assert.equal(button.textContent, '微信扫码购买', sku);
  }

  await detail.click();
  await flush();
  const posts = page.requests.filter(request => request.url === '/api/shop/orders');
  assert.equal(posts.length, 1);
  assert.deepEqual(JSON.parse(posts[0].options.body), {sku: 'trend-leader'});
});

test('failed shop status keeps all purchase buttons closed', async () => {
  const page = harness({
    includeDetail: true,
    nonSellableSkus: ['quant-risk'],
    available: false,
    fetchOrder: () => { throw Error('must not call provider'); },
  });
  await flush();
  const detail = page.element('detailBuy');
  detail.dataset.buySku = 'trend-leader';
  detail.disabled = true;
  detail.textContent = '购买暂未开放';
  page.window.ZhilinCheckout.sync();
  assert.equal(detail.disabled, true);
  assert.equal(detail.textContent, '购买暂未开放');
  for (const button of page.elements.values()) {
    if (button.dataset.buySku || button.dataset.buySku === '') {
      if (button.dataset.buySku) {
        assert.equal(button.disabled, true, button.dataset.buySku);
        assert.equal(button.textContent, '购买暂未开放', button.dataset.buySku);
      }
    }
  }
  await detail.click();
  await flush();
  assert.equal(page.requests.filter(request => request.url === '/api/shop/orders').length, 0);
});
