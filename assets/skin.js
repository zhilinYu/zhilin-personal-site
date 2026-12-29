(() => {
  "use strict";

  const contentNode = document.getElementById("site-data");
  const content = JSON.parse(contentNode?.textContent || "[]");
  const catalog = new Map(content.map((item) => [item.id, item]));
  const filterControls = document.getElementById("library-controls");
  const cards = [...document.querySelectorAll("[data-resource-card]")];
  const search = document.querySelector("[data-search-input]");
  const result = document.getElementById("result-line");
  const filterButtons = [...document.querySelectorAll("[data-filter-value]")];
  const topicButtons = [...document.querySelectorAll("[data-topic-value]")];
  const expand = document.getElementById("load-more");
  const empty = document.getElementById("no-results");
  const previewSize = 6;
  let expanded = false;
  let selectedGroup = "all";
  let selectedTopic = "all";
  function resetTopic() {
    selectedTopic = "all";
    topicButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.topicValue === "all")));
  }
  function applyFilter(showAll = false) {
    expanded = showAll;
    const query = (search?.value || "").trim().toLocaleLowerCase("zh-CN");
    let total = 0;
    cards.forEach((card) => {
      const matchesGroup = selectedGroup === "all" || card.dataset.group === selectedGroup;
      const matchesTopic = selectedTopic === "all" || card.dataset.topic === selectedTopic;
      const matchesSearch = !query || (card.dataset.search || "").includes(query);
      const matched = matchesGroup && matchesTopic && matchesSearch;
      card.hidden = !matched || (!expanded && total >= previewSize);
      if (matched) total += 1;
    });
    if (result) result.textContent = !expanded && total > previewSize ? `共 ${total} 项，显示前 ${previewSize} 项` : `显示 ${total} 项`;
    if (empty) empty.hidden = total !== 0;
    if (expand) {
      expand.hidden = total <= previewSize;
      expand.setAttribute("aria-expanded",String(expanded));
      expand.textContent = expanded ? "收起资源 ↑" : `展开全部 ${total} 项 ↓`;
    }
  }
  filterButtons.forEach((button) => button.addEventListener("click", () => {
    selectedGroup = button.dataset.filterValue || "all";
    resetTopic();
    filterButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
    applyFilter();
  }));
  topicButtons.forEach((button) => button.addEventListener("click", () => {
    selectedTopic = button.dataset.topicValue || "all";
    topicButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
    applyFilter();
  }));
  search?.addEventListener("input", () => applyFilter());
  expand?.addEventListener("click", () => {
    applyFilter(!expanded);
    if (expanded) {
      const visible = cards.filter(card => !card.hidden);
      visible[previewSize]?.querySelector("button").focus({preventScroll:true});
    } else document.querySelector("#library .pane")?.scrollTo({top: 0});
  });
  document.querySelectorAll("[data-filter-link]").forEach((link) => link.addEventListener("click", () => {
    selectedGroup = link.dataset.filterLink || "all";
    resetTopic();
    if (search) search.value = "";
    filterButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate.dataset.filterValue === selectedGroup)));
    applyFilter();
  }));
  applyFilter();
  const allowedThemes = new Set(["tech", "fresh", "paper", "graphite"]);
  const themeKey = "lingjipai-theme";
  // Import the pre-redesign preference once unless a game specified a theme.
  try {
    const previous = localStorage.getItem("zhilin-site-theme");
    if (!localStorage.getItem(themeKey) && allowedThemes.has(previous) && !new URLSearchParams(location.search).has("theme")) {
      document.documentElement.dataset.theme = previous;
      localStorage.setItem(themeKey, previous);
    }
  } catch { /* File previews can run without storage. */ }
  const games = document.querySelectorAll('a[href^="assets/games/"]');
  function applyTheme(value, persist = true) {
    const theme = allowedThemes.has(value) ? value : "paper";
    const themeColors = { tech: "#dceaff", fresh: "#d9fae6", paper: "#efeaff", graphite: "#2c2447" };
    document.documentElement.dataset.theme = theme;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) themeColorMeta.content = themeColors[theme];
    document.querySelectorAll("[data-theme-select]").forEach((select) => { select.value = theme; });
    games.forEach((link) => {
      const target = new URL(link.href);
      target.searchParams.set("theme", theme);
      link.href = target.href;
    });
    if (persist) {
      try { localStorage.setItem(themeKey, theme); } catch { /* Keep the selected theme for this page. */ }
    }
    const currentUrl = new URL(location.href);
    if (currentUrl.searchParams.has("theme")) {
      currentUrl.searchParams.set("theme", theme);
      try { history.replaceState(null, "", `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`); } catch { /* Keep the saved theme if URL updates are unavailable. */ }
    }
  }
  document.querySelectorAll("[data-theme-select]").forEach((select) => {
    select.addEventListener("change", () => applyTheme(select.value));
  });
  addEventListener("storage", (event) => {
    if (event.key === themeKey && allowedThemes.has(event.newValue)) applyTheme(event.newValue, false);
  });
  applyTheme(document.documentElement.dataset.theme || "paper", false);
  window.ZhilinTheme = { set: applyTheme, get: () => document.documentElement.dataset.theme };

  const dialog = document.getElementById("detail");
  const copyButton = document.getElementById("copy-prompt");
  const related = dialog?.querySelector?.("#detailRelated");
  const stockOffers = ["trend-leader", "hot-money", "countertrend", "limit-up-pullback", "ashare-local", "quant-risk"];
  const stockIds = new Set([...stockOffers, "v6-lite"]);
  const serviceOffers = ["investment-agent-remote", "one-on-one", "workflow-building"];
  let opener = null;
  function isStockItem(item) {
    return Boolean(item) && (item.group === "stock" || stockIds.has(item.id) || (item.tags || []).includes("股票研究"));
  }
  function updateItemUrl(id) {
    try {
      const url = new URL(location.href);
      if (id) url.searchParams.set("item", id);
      else url.searchParams.delete("item");
      const next = `${url.pathname}${url.search}${url.hash}`;
      const current = `${location.pathname || ""}${location.search || ""}${location.hash || ""}`;
      if (next === current) return;
      if (typeof history?.replaceState === "function") history.replaceState(null, "", next);
    } catch { /* Local file previews can keep their current address. */ }
  }
  function syncBuyButton(button, item) {
    const ready = Boolean(item?.sku && window.ZhilinCheckout?.availableFor?.(item.sku));
    button.disabled = !ready;
    button.textContent = ready ? "微信扫码购买" : "购买暂未开放";
  }
  function syncRelatedButtons(container) {
    container?.querySelectorAll?.("[data-buy-sku]").forEach(button => {
      const sku = button.dataset.buySku;
      const ready = Boolean(sku && window.ZhilinCheckout?.availableFor?.(sku));
      button.disabled = !ready;
      button.textContent = ready ? "微信扫码购买" : "购买暂未开放";
    });
  }
  function relatedOffers(item) {
    if (isStockItem(item)) {
      return {
        title: "相关投研提示词",
        offers: stockOffers.map(id => catalog.get(id)).filter(offer => offer && offer.id !== item.id),
      };
    }
    if (item.type === "article") {
      return {
        title: "需要协助落地？",
        offers: serviceOffers.map(id => catalog.get(id)).filter(Boolean),
      };
    }
    return null;
  }
  function renderRelated(item) {
    if (!related || typeof document.createElement !== "function" || typeof related.replaceChildren !== "function") return;
    const data = relatedOffers(item);
    if (!data || !data.offers.length) {
      related.replaceChildren();
      related.hidden = true;
      return;
    }
    const heading = document.createElement("div");
    heading.className = "related-head";
    const kicker = document.createElement("small");
    kicker.textContent = "RELATED / 灵机派";
    const title = document.createElement("h3");
    title.textContent = data.title;
    heading.append(kicker, title);
    const list = document.createElement("div");
    list.className = "related-list";
    for (const offer of data.offers) {
      const row = document.createElement("div");
      row.className = "related-row";
      const info = document.createElement("div");
      info.className = "related-info";
      const name = document.createElement("strong");
      name.textContent = offer.title;
      const note = document.createElement("small");
      note.textContent = offer.desc || "";
      info.append(name, note);
      const actions = document.createElement("div");
      actions.className = "related-actions";
      const view = document.createElement("button");
      view.type = "button";
      view.className = "link";
      view.dataset.relatedView = offer.id;
      view.textContent = "查看";
      view.addEventListener("click", () => openItem(offer.id, view));
      actions.append(view);
      if (offer.sku) {
        const price = document.createElement("span");
        price.className = "related-price";
        price.textContent = offer.price || "";
        const buy = document.createElement("button");
        buy.type = "button";
        buy.className = "related-buy";
        buy.dataset.buySku = offer.sku;
        buy.addEventListener("click", () => {
          if (buy.disabled) return;
          const checkout = window.ZhilinCheckout;
          if (typeof checkout?.buy === "function") checkout.buy(offer.sku);
        });
        actions.append(price, buy);
      } else if (offer.attachment) {
        const download = document.createElement("a");
        download.className = "link";
        download.href = offer.attachment.replace(/^\//, "");
        download.setAttribute("download", "");
        download.textContent = "免费下载 ZIP ↓";
        actions.append(download);
      } else {
        const tag = document.createElement("span");
        tag.className = "related-price";
        tag.textContent = offer.tag || "免费";
        actions.append(tag);
      }
      row.append(info, actions);
      list.append(row);
    }
    related.replaceChildren(heading, list);
    related.hidden = false;
    syncRelatedButtons(related);
  }
  function openItem(id, button, options = {}) {
    const item = catalog.get(id);
    if (!item) return;
    opener = button || null;
    dialog.querySelector(".dialog-eyebrow").textContent = item.tag || item.type || "";
    dialog.querySelector("#detail-title").textContent = item.title + (item.price ? ` · ${item.price}` : "");
    dialog.querySelector(".dialog-description").textContent = item.desc === item.body ? "" : item.desc || "";
    const detail = dialog.querySelector(".dialog-detail");
    if (item.body === item.desc) detail.textContent = "";
    else if (item.bodyHtml) detail.innerHTML = item.bodyHtml;
    else detail.textContent = item.detail || "";
    detail.querySelectorAll('img[src^="/assets/"]').forEach(image => {
      image.src = image.getAttribute("src").slice(1);
    });
    detail.querySelectorAll("a").forEach(link => {
      if (link.getAttribute("href")?.startsWith("#")) return;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
    dialog.setAttribute("data-type", item.type);
    dialog.dataset.item = item.id;
    const example = document.getElementById("project-example");
    if (example) {
      const panel = document.getElementById("example-" + item.id);
      example.textContent = "";
      if (panel?.content) example.append(panel.content.cloneNode(true));
      example.hidden = !panel?.content;
    }

    const promptBox = dialog.querySelector(".prompt-content");
    const download = dialog.querySelector(".dialog-download");
    download.hidden = !item.attachment;
    download.href = item.attachment?.replace(/^\//, "") || "#";
    download.textContent = item.id === "quant-risk" ? "下载提示词 ZIP ↓" : "下载 Skill ZIP ↓";
    promptBox.hidden = !item.prompt;
    promptBox.value = item.prompt || "";
    copyButton.hidden = !item.prompt;

    const source = dialog.querySelector(".dialog-source");
    source.hidden = !item.url && !item.license;
    source.querySelector("span").textContent = [item.source, item.license].filter(Boolean).join(" · ");
    source.querySelector(".origin-link").hidden = !item.url;
    source.querySelector(".origin-link").href = item.url || "#";
    const license = source.querySelector(".license-link");
    license.href = item.licenseUrl || "#";
    license.hidden = !item.licenseUrl;

    const buy = dialog.querySelector("#detailBuy");
    buy.hidden = !item.sku;
    buy.dataset.buySku = item.sku || "";
    syncBuyButton(buy, item);
    dialog.querySelector(".dialog-status").textContent = "";
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    renderRelated(item);
    if (!options.fromLocation) updateItemUrl(item.id);
  }
  function openFromLocation() {
    let id = null;
    try { id = new URLSearchParams(location.search || "").get("item"); } catch { /* Ignore malformed addresses. */ }
    if (!id) return false;
    const item = catalog.get(id);
    if (!item) return false;
    if (dialog?.open && dialog.dataset.item === id) return true;
    openItem(id, null, {fromLocation: true});
    return true;
  }
  document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", (event) => {
      if (button.tagName === "A" && event?.preventDefault) event.preventDefault();
      openItem(button.dataset.open, button);
    });
  });
  window.LingjiCatalog = {openItem, openFromLocation, items: content};
  dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog?.addEventListener("close", () => {
    updateItemUrl(null);
    if (!dialog.open && opener?.isConnected && !opener.hidden && opener.getClientRects().length) opener.focus({ preventScroll: true });
  });
  copyButton?.addEventListener("click", async () => {
    const status = dialog.querySelector(".dialog-status");
    const promptBox = dialog.querySelector(".prompt-content");
    try {
      await navigator.clipboard.writeText(promptBox.value);
      status.textContent = "已复制提示词";
    } catch {
      promptBox.focus();
      promptBox.select();
      status.textContent = "已选中全文，可按复制快捷键复制";
    }
  });

  if (filterControls) filterControls.setAttribute("aria-label", "筛选和搜索资源");
})();
