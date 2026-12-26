(() => {
  const dialog = document.getElementById('checkoutDialog');
  const title = document.getElementById('checkoutTitle');
  const price = document.getElementById('checkoutPrice');
  const status = document.getElementById('checkoutStatus');
  const qr = document.getElementById('checkoutQr');
  const orderNumber = document.getElementById('checkoutOrder');
  const download = document.getElementById('checkoutDownload');
  const refresh = document.getElementById('checkoutRefresh');
  const historyList = document.getElementById('purchaseList');
  const contact = document.getElementById('checkoutContact');
  const phone = document.getElementById('checkoutPhone');
  const submit = document.getElementById('checkoutSubmit');
  const serviceSkus = new Set(['investment-agent-remote', 'one-on-one', 'workflow-building']);
  const storageKey = 'zhilin.purchases.v1';
  const catalog = new Map(JSON.parse(document.getElementById('shop-catalog').textContent).map(item => [item.sku, item]));
  const detail = document.getElementById('detail');
  const checkoutState = window.ZhilinCheckout = { available: false, availableFor: () => false };
  let availableSkus = new Set();
  let active = null, timer = 0, qrUrl = '', generation = 0, pollSequence = 0, downloading = false, buying = false;
  function syncBuyButtons() {
    document.querySelectorAll('[data-buy-sku]').forEach(button => {
      const sku = button.dataset.buySku;
      const item = catalog.get(sku);
      if (!item) return;
      const ready = Boolean(checkoutState.available && item.sellable && checkoutState.availableFor(sku));
      button.disabled = !ready;
      button.textContent = ready ? '微信扫码购买' : '购买暂未开放';
    });
  }

  function purchases() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(data) ? data.filter(x => x && /^[a-f0-9]{64}$/.test(x.token) && typeof x.sku === 'string').slice(-50) : [];
    } catch { return []; }
  }
  function remember(order) {
    const list = purchases().filter(x => x.token !== order.token);
    localStorage.setItem(storageKey, JSON.stringify([...list, order].slice(-50)));
  }
  function showStatus(message) { status.textContent = message; }
  function clearQr() {
    qr.hidden = true;
    qr.removeAttribute('src');
    if (qrUrl) URL.revokeObjectURL(qrUrl);
    qrUrl = '';
  }
  function stop() {
    clearTimeout(timer);
    generation++;
    clearQr();
  }
  async function api(path, options = {}) {
    const response = await fetch('/api/shop/' + path, {
      ...options, cache: 'no-store', credentials: 'same-origin',
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const error = new Error(data.error || '连接暂时不可用，请稍后重试');
      error.data = data; error.status = response.status;
      throw error;
    }
    return response;
  }
  function headers(order) { return { Authorization: 'Bearer ' + order.token }; }
  function open(order) {
    stop();
    active = order;
    const item = catalog.get(order.sku);
    title.textContent = item ? item.title : '我的购买';
    price.textContent = item ? '¥' + (item.amount / 100).toFixed(1) + (order.sku === 'workflow-building' ? ' 定金 · 需求确认后沟通补差价' : '') : '';
    orderNumber.textContent = order.id ? '订单号：' + order.id : '';
    historyList.hidden = true;
    contact.hidden = true; phone.value = '';
    download.hidden = true;
    refresh.hidden = true; refresh.disabled = false;
    refresh.textContent = '查询付款状态';
    document.getElementById('checkoutHelp').hidden = false;
    showStatus('正在查询订单…');
    if (!dialog.open) dialog.showModal();
  }
  function showRefresh(order, data = {}) {
    order.retryable = data.retryable === true;
    refresh.textContent = order.retryable ? '重新获取付款二维码' : '查询付款状态';
    refresh.hidden = false;
  }
  async function poll(current = generation) {
    if (!dialog.open || !active || !active.id) return;
    clearTimeout(timer);
    const order = active;
    const sequence = ++pollSequence;
    try {
      const data = await (await api('orders/' + order.id, { headers: headers(order) })).json();
      if (current !== generation || sequence !== pollSequence || !dialog.open) return;
      order.status = data.status;
      try { remember(order); } catch { /* Existing order remains usable in this open window. */ }
      orderNumber.textContent = '订单号：' + order.id;
      showRefresh(order, data);
      const service = serviceSkus.has(order.sku);
      download.hidden = data.status !== 'PAID' || service;
      if (data.status === 'PAID') {
        clearQr();
        showStatus(order.sku === 'workflow-building' ? '定金已确认。我们会通过您留下的联系电话沟通需求、总价及补差价安排。' : service ? '付款已确认。我们会通过您留下的联系电话与您沟通服务安排。' : '付款已确认。现在可以下载完整文档。');
        return;
      }
      if (data.status === 'REFUNDED') {
        clearQr(); showStatus(service ? '此服务订单已退款。' : '此订单已退款，下载权限已关闭。'); return;
      }
      if (['EXPIRED', 'CLOSED'].includes(data.status)) {
        clearQr(); showStatus('订单已到期或关闭，请关闭窗口后重新购买。'); return;
      }
      showStatus(data.qr_available ? '请用微信扫一扫付款。二维码有效期为 15 分钟。' : '二维码暂时不可用，请稍后查询，或联系售后。');
      if (data.qr_available && !qrUrl) {
        const image = await api('orders/' + order.id + '/qr', { headers: headers(order) });
        const blob = await image.blob();
        if (current !== generation || sequence !== pollSequence || !dialog.open) return;
        qrUrl = URL.createObjectURL(blob);
        qr.src = qrUrl; qr.hidden = false;
      }
    } catch (error) {
      if (current !== generation || sequence !== pollSequence || !dialog.open) return;
      showStatus(error.message); showRefresh(order, error.data);
    }
    if (current === generation && sequence === pollSequence && dialog.open) timer = setTimeout(() => poll(current), 5000);
  }
  async function buy(sku) {
    if (buying || !checkoutState.availableFor(sku) || !catalog.get(sku)?.sellable) return;
    buying = true;
    try {
      let order = purchases().reverse().find(x => x.sku === sku && !(serviceSkus.has(sku) && x.status === 'PAID') && !['REFUNDED','CLOSED','EXPIRED'].includes(x.status) && (!x.id || x.created > Date.now() - 15 * 60 * 1000));
      if (!order) {
        const bytes = crypto.getRandomValues(new Uint8Array(32));
        order = { sku, token: [...bytes].map(b => b.toString(16).padStart(2, '0')).join(''), created: Date.now() };
      }
      // Persist before payment begins so a lost response can be recovered.
      try { remember(order); } catch {
        open(order);
        showStatus('浏览器无法保存购买记录。请允许本站使用本地存储后再购买。');
        return;
      }
      open(order);
      const current = generation;
      if (!order.id && serviceSkus.has(order.sku)) { contact.hidden = false; showStatus('请先留下联系电话，用于购买后安排服务。'); phone.focus(); return; }
      if (!order.id && !await prepareOrder(order, current)) return;
      if (current === generation) poll(current);
    } finally { buying = false; }
  }
  async function prepareOrder(order, current, contactPhone) {
    showStatus(order.id ? '正在重新获取付款二维码…' : '正在创建付款订单…');
    refresh.disabled = true;
    try {
      const data = await (await api('orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': order.token },
        body: JSON.stringify({ sku: order.sku, ...(contactPhone ? { phone: contactPhone } : {}) }),
      })).json();
      order.id = data.id;
      order.status = data.status;
      order.retryable = data.retryable === true;
      remember(order);
      return true;
    } catch (error) {
      if (error.data && error.data.id) {
        order.id = error.data.id;
        if (error.status === 410) order.status = 'EXPIRED';
        remember(order);
      }
      if (current !== generation || !dialog.open) return false;
      showStatus(error.message);
      showRefresh(order, error.data);
      // A timed-out create may already be paid; reconcile without creating a new order.
      if (order.id) timer = setTimeout(() => poll(current), 5000);
      return false;
    } finally {
      if (current === generation) refresh.disabled = false;
    }
  }
  document.getElementById('checkoutClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    stop(); active = null; phone.value = ''; contact.hidden = true;
    document.getElementById('myPurchases').focus({ preventScroll: true });
  });
  // Invalidate requests before browser return navigation or page teardown.
  window.addEventListener('popstate', () => { if (dialog.open) dialog.close(); });
  window.addEventListener('pagehide', stop);
  refresh.addEventListener('click', async () => {
    if (refresh.disabled) return;
    if (active && (!active.id || active.retryable)) {
      const order = active;
      if (!order.id && serviceSkus.has(order.sku)) { contact.hidden = false; phone.focus(); return; }
      open(order); // Invalidate older polls before retrying this exact token.
      const current = generation;
      if (await prepareOrder(order, current) && current === generation) poll(current);
    } else poll();
  });
  submit.addEventListener('click', async () => {
    if (!active || !serviceSkus.has(active.sku) || submit.disabled) return;
    const value = phone.value.trim();
    if (!/^\+?[0-9][0-9 -]{5,23}$/.test(value) || (value.match(/[0-9]/g) || []).length < 6 || (value.match(/[0-9]/g) || []).length > 20) {
      showStatus('请填写有效的联系电话。'); phone.focus(); return;
    }
    const order = active, current = generation;
    submit.disabled = true;
    try {
      if (await prepareOrder(order, current, value) && current === generation) {
        contact.hidden = true; phone.value = ''; poll(current);
      }
    } finally { submit.disabled = false; }
  });
  download.addEventListener('click', async () => {
    if (!active || downloading) return;
    const order = active;
    const current = generation;
    downloading = true; download.disabled = true;
    try {
      const response = await api('orders/' + order.id + '/download', { headers: headers(order) });
      const blob = await response.blob();
      if (current !== generation || !dialog.open || active !== order) return;
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = (catalog.get(order.sku)?.title || '研究提示词') + '.zip';
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
      if (current === generation && dialog.open) showStatus('下载已开始。可在“我的购买”中重新领取。');
    } catch (error) {
      if (current === generation && dialog.open) {
        showStatus(error.message);
        if (error.status === 403) { download.hidden = true; poll(current); }
      }
    }
    finally { downloading = false; download.disabled = false; }
  });
  document.getElementById('myPurchases').addEventListener('click', () => {
    stop(); active = null;
    title.textContent = '我的购买'; price.textContent = '';
    orderNumber.textContent = ''; contact.hidden = true; phone.value = '';
    clearQr(); download.hidden = true; refresh.hidden = true;
    document.getElementById('checkoutHelp').hidden = true;
    historyList.replaceChildren(); historyList.hidden = false;
    const list = purchases().reverse();
    showStatus(list.length ? '点击订单可查询付款状态或重新领取。' : '此浏览器暂无购买记录。');
    for (const order of list) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'purchase-row';
      const name = catalog.get(order.sku)?.title || '研究提示词';
      button.textContent = name + ' · ' + (order.id || '未完成订单');
      button.addEventListener('click', () => buyExisting(order));
      historyList.append(button);
    }
    if (!dialog.open) dialog.showModal();
  });
  async function buyExisting(order) {
    open(order);
    const current = generation;
    if (!order.id && serviceSkus.has(order.sku)) { contact.hidden = false; showStatus('请先留下联系电话，用于购买后安排服务。'); phone.focus(); return; }
    if (!order.id && !await prepareOrder(order, current)) return;
    if (current === generation) poll(current);
  }
  function beginPurchase(sku) {
    if (!checkoutState.availableFor(sku) || !catalog.get(sku)?.sellable || buying) return;
    if (detail.open) detail.close();
    return buy(sku);
  }
  checkoutState.buy = beginPurchase;
  checkoutState.sync = syncBuyButtons;
  document.querySelectorAll('[data-buy-sku]').forEach(button => {
    button.addEventListener('click', () => beginPurchase(button.dataset.buySku));
  });
  if (typeof location !== 'undefined' && location.protocol === 'file:') return;
  api('status').then(r => r.json()).then(data => {
    if (!data.available) return;
    const legacySkus = ['trend-leader', 'hot-money', 'countertrend', 'limit-up-pullback', 'research-bundle'];
    const supported = Object.hasOwn(data, 'available_skus') ? data.available_skus : legacySkus;
    availableSkus = new Set(Array.isArray(supported) ? supported : []);
    checkoutState.available = true;
    checkoutState.availableFor = sku => availableSkus.has(sku);
    syncBuyButtons();
  }).catch(() => {});
})();
