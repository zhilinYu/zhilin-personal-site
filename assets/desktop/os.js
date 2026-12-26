(() => {
  'use strict';
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const windows = new Map(all('.window').map(el => [el.id, el]));
  const menu = $('#start-menu');
  const tabs = new Map();
  const mobile = matchMedia('(max-width:720px)');
  const showChange = () => document.dispatchEvent(new Event('desktopchange'));
  const pixel = id => `<svg class="pixel" viewBox="0 0 32 32" aria-hidden="true"><use href="#px-${id}"/></svg>`;
  all('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', pixel(el.dataset.icon)));
  const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai', hour:'2-digit', minute:'2-digit'});
  const tellTime = () => { $('[data-clock]').textContent = clock.format(new Date()); };
  tellTime();
  setInterval(tellTime, 10000);

  // A window keeps its DOM while minimized, including searches, scroll position and drafts.
  let current = null;
  let stack = [];
  let savedStack = [];
  let stopGame = null;
  let dragging = null;
  const selectors = all('[data-page-anchor]').map(el => el.id);
  const aliases = {contact:'services', agents:'projects', hero:'about', prompts:'library', skills:'library',
    'prompt-feature':'research', 'skills-feature':'research', notes:'articles', games:'play', guanlan:'research', laboratory:'lab', settings:'wallpaper'};
  function writeAddress(id, push) {
    if (location.hash === '#' + id || (!location.hash && id === 'about')) return;
    try {
      history[push ? 'pushState' : 'replaceState'](null, '', '#' + id);
    } catch { /* Some local file viewers don't support history changes. */ }
  }
  function redraw() {
    current = stack.at(-1) || null;
    windows.forEach((el, id) => {
      const layer = stack.indexOf(id);
      const selected = id === current;
      el.hidden = layer < 0 || (mobile.matches && !selected);
      el.style.zIndex = 10 + layer;
      el.classList.toggle('active', selected);
      const tab = tabs.get(id);
      if (tab) {
        tab.classList.toggle('chosen', selected);
        tab.setAttribute('aria-pressed', String(selected));
      }
    });
    if (current !== 'postal' && stopGame) stopGame.pause();
    const tab = tabs.get(current);
    if (tab) {
      const row = $('.tasks');
      if (tab.offsetLeft < row.scrollLeft) row.scrollLeft = tab.offsetLeft;
      if (tab.offsetLeft + tab.offsetWidth > row.scrollLeft + row.clientWidth) row.scrollLeft = tab.offsetLeft + tab.offsetWidth - row.clientWidth;
    }
    $('#overview').setAttribute('aria-label', current ? '显示桌面' : '恢复窗口');
    showChange();
  }
  function clamp(el) {
    if (mobile.matches || el.hidden || el.matches('.maxed,[data-snap]')) return;
    const left = Math.max(0, Math.min(parseFloat(el.style.left) || 0, innerWidth - el.offsetWidth - 6));
    const top = Math.max(48, Math.min(parseFloat(el.style.top) || 0, innerHeight - 55 - el.offsetHeight));
    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }
  function place(el, n) {
    el.classList.remove('maxed','resized');
    delete el.dataset.snap;
    el.style.removeProperty('--user-w');
    el.style.removeProperty('--user-h');
    setMaxLabel(el);
    el.style.left = (innerWidth - el.offsetWidth) * .49 + (n % 4) * 24 + 'px';
    el.style.top = (innerHeight - el.offsetHeight) * .48 + (n % 4) * 25 + 'px';
    if (el.id === 'about' && innerWidth <= 1060 && !mobile.matches)
      el.style.left = Math.max(171,(innerWidth - el.offsetWidth) * .5) + 'px';
    clamp(el);
  }
  function setMaxLabel(el) {
    const maximized = el.classList.contains('maxed');
    const button = $('.max', el);
    button.textContent = maximized ? '❐' : '□';
    button.setAttribute('aria-label', maximized ? '还原' : '最大化');
  }
  function maximize(el) {
    if (mobile.matches) return;
    delete el.dataset.snap;
    el.classList.toggle('maxed');
    setMaxLabel(el);
    clamp(el);
  }
  function addTab(el) {
    const tab = document.createElement('button');
    tab.innerHTML = pixel(el.dataset.iconName || el.id) + '<span></span>';
    $('span', tab).textContent = el.dataset.title;
    tab.setAttribute('aria-label', el.dataset.title);
    tab.title = el.dataset.title;
    tab.oncontextmenu = e => windowMenu(e,el);
    tab.onclick = () => current === el.id ? minimize(el.id) : launch(el.id);
    tabs.set(el.id, tab);
    $('.tasks').append(tab);
  }
  function launch(id, mode = 'open') {
    const el = windows.get(id);
    if (!el) return;
    const fresh = !tabs.has(id);
    if (fresh) addTab(el);
    if (id === 'spark' && mode !== 'focus') drawIdea();
    if (id === 'postal' && !stopGame) stopGame = window.startPostalGame($('[data-game]'));
    savedStack = [];
    stack = [...stack.filter(other => other !== id), id];
    redraw();
    if (fresh) place(el, tabs.size - 1);
    else clamp(el);
    if (mode !== 'focus' && mode !== 'route') el.focus({preventScroll:true});
    if (mode !== 'route') writeAddress(id, mode === 'open');
  }
  function minimize(id, close = false) {
    savedStack = savedStack.filter(key => key !== id);
    stack = stack.filter(key => key !== id);
    if (close) {
      const el = windows.get(id);
      el.dispatchEvent(new Event('desktopclose'));
      tabs.get(id)?.remove();
      tabs.delete(id);
      $('.pane', el).scrollTop = 0;
      if (id === 'postal') {
        stopGame?.();
        stopGame = null;
        $('[data-game]').replaceChildren();
      }
    }
    redraw();
    writeAddress(current || 'top', false);
    (windows.get(current) || tabs.get(id) || $('button.app[data-app="' + id + '"]') || $('#start')).focus({preventScroll:true});
  }
  function desktop(restore = true) {
    if (current) {
      savedStack = stack.slice();
      stack = [];
    } else if (restore) {
      if (!tabs.size) { launch('about'); return; }
      stack = savedStack.length ? savedStack : [...tabs.keys()];
      savedStack = [];
    }
    redraw();
    writeAddress(current || 'top', false);
  }
  function route() {
    all('dialog[open]').forEach(d => d.close());
    const raw = location.hash.slice(1) || 'about';
    const address = window.ZhilinNavigation.resolveHash(aliases[raw] || raw, selectors);
    if (address.replaceHash) writeAddress(address.id, false);
    if (address.id === 'top') { desktop(false); return; }
    launch(address.id, 'route');
    if (address.id === 'research') {
      researchTab(raw === 'guanlan' ? 'compare' : 'tools');
      $('#research .pane').scrollTop = 0;
    }
    if (raw === 'prompts' || raw === 'skills') {
      $('[data-search-input]').value = '';
      $('[data-filter-value="' + (raw === 'prompts' ? 'prompt' : 'skill') + '"]').click();
    }
    if (raw === 'skills-feature') {
      const el = $('#skills-feature');
      const pane = $('#research .pane');
      pane.scrollTop += el.getBoundingClientRect().top - pane.getBoundingClientRect().top - 8;
    }
  }
  const preview = $('#snap-preview');
  function endDrag() {
    preview.hidden = true;
    dragging = null;
  }
  windows.forEach((el,id) => {
    el.tabIndex = -1;
    el.setAttribute('aria-label', el.dataset.title);
    el.insertAdjacentHTML('afterbegin', `<div class="titlebar">${pixel(el.dataset.iconName || id)}
      <b></b><div class="wc"><button class="min" aria-label="最小化">−</button>
      <button class="max" aria-label="最大化">□</button><button class="close" aria-label="关闭">×</button></div></div>`);
    const bar = $('.titlebar', el);
    $('b', bar).textContent = el.dataset.title + (id === 'about' ? '.txt' : '');
    $('.min', bar).onclick = () => minimize(id);
    $('.max', bar).onclick = () => maximize(el);
    $('.close', bar).onclick = () => minimize(id, true);
    el.onpointerdown = () => { if (current !== id) launch(id, 'focus'); };
    el.onfocusin = () => { if (current !== id && !el.hidden) launch(id, 'focus'); };
    bar.oncontextmenu = e => windowMenu(e,el);
    bar.ondblclick = e => { if (!e.target.closest('button')) maximize(el); };
    const grip = document.createElement('span');
    grip.className = 'grip';
    grip.title = '拖动调整窗口大小';
    el.append(grip);
    grip.onpointerdown = e => {
      if (e.button !== 0 || mobile.matches) return;
      dragging = {x:el.offsetWidth-e.clientX, y:el.offsetHeight-e.clientY};
      grip.setPointerCapture(e.pointerId);
      e.preventDefault();
    };
    grip.onpointermove = e => {
      if (!dragging || !grip.hasPointerCapture(e.pointerId)) return;
      el.classList.add('resized');
      el.style.setProperty('--user-w', Math.min(innerWidth-el.offsetLeft-7, Math.max(320, e.clientX+dragging.x))+'px');
      el.style.setProperty('--user-h', Math.min(innerHeight-el.offsetTop-56, Math.max(192, e.clientY+dragging.y))+'px');
    };
    grip.onlostpointercapture = endDrag;
    bar.onpointerdown = e => {
      if (e.button !== 0 || mobile.matches || e.target.closest('button')) return;
      dragging = {x:e.clientX-el.offsetLeft, y:e.clientY-el.offsetTop, startX:e.clientX, startY:e.clientY};
      bar.setPointerCapture(e.pointerId);
    };
    bar.onpointermove = e => {
      if (!dragging || !bar.hasPointerCapture(e.pointerId)) return;
      if (!dragging.moved && Math.hypot(e.clientX-dragging.startX,e.clientY-dragging.startY)<5) return;
      if (el.matches('.maxed,[data-snap]')) {
        const at = dragging.x/el.offsetWidth;
        delete el.dataset.snap;
        el.classList.remove('maxed');
        setMaxLabel(el);
        dragging.x = at*el.offsetWidth;
      }
      dragging.moved = true;
      el.style.left = e.clientX-dragging.x+'px';
      el.style.top = e.clientY-dragging.y+'px';
      clamp(el);
      const edge = e.clientX < 18 ? 'left' : e.clientX > innerWidth - 18 ? 'right' : e.clientY <= 47 ? 'top' : '';
      preview.hidden = !edge;
      preview.dataset.snap = edge;
    };
    bar.onpointerup = e => {
      if (!bar.hasPointerCapture(e.pointerId) || preview.hidden) return;
      if (preview.dataset.snap === 'top') maximize(el);
      else el.dataset.snap = preview.dataset.snap;
      endDrag();
    };
    bar.onlostpointercapture = endDrag;
  });
  const commands = $('#window-menu');
  function windowMenu(e,el) {
    e.preventDefault();
    menuOpen(false);
    commands.hidden = false;
    const visible = !el.hidden;
    for (const b of all('button',commands)) {
      const op = b.dataset.command;
      b.hidden = mobile.matches && ['left','right','maximize'].includes(op);
      b.disabled = (op === 'minimize' && !visible) ||
        (op === 'restore' && visible && !el.matches('[data-snap],.maxed')) ||
        (op === 'maximize' && visible && el.matches('.maxed')) ||
        (visible && op === el.dataset.snap);
      b.onclick = () => {
        commands.hidden = true;
        if (op === 'close' || op === 'minimize') {
          minimize(el.id,op === 'close');
          return;
        }
        launch(el.id);
        if (op === 'restore' && !visible) return;
        el.classList.toggle('maxed',op === 'maximize');
        if (op === 'left'||op === 'right') el.dataset.snap=op;
        else delete el.dataset.snap;
        setMaxLabel(el);
        clamp(el);
      };
    }
    commands.style.top = Math.max(5,Math.min(e.clientY,innerHeight-commands.offsetHeight-7))+'px';
    commands.style.left = Math.max(5,Math.min(e.clientX,innerWidth-commands.offsetWidth-7))+'px';
    $('button:not([hidden]):not(:disabled)',commands).focus({preventScroll:true});
  }
  document.addEventListener('pointerdown',e => {
    if (!commands.contains(e.target)) commands.hidden = true;
    if (!e.target.closest('#start-menu,#start')) menuOpen(false);
  });
  commands.onfocusout = e => { if (e.relatedTarget && !commands.contains(e.relatedTarget)) commands.hidden=true; };
  function menuOpen(on) {
    menu.hidden = !on;
    $('#start').setAttribute('aria-expanded', String(on));
  }
  document.addEventListener('click', e => {
    const app = e.target.closest('[data-app]');
    if (app) launch(app.dataset.app);
    const link = e.target.closest('a[href^="#"]');
    if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey && link.hash) {
      e.preventDefault();
      writeAddress(link.hash.slice(1), true);
      route();
    }
    menuOpen(Boolean(e.target.closest('#start')) && menu.hidden);
  });
  $('#rearrange').onclick = () => {
    if (!tabs.size) launch('about');
    else {
      stack = [...tabs.keys()];
      redraw();
      stack.forEach((id,n) => place(windows.get(id),n));
      writeAddress(current, false);
    }
  };
  all('[data-desktop]').forEach(b => b.onclick = () => desktop());
  $('[data-arrange]').onclick = () => $('#rearrange').click();
  $('#overview').onclick = $('#minimize-all').onclick = () => desktop();
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.key !== 'Escape' || $('dialog[open]') || document.fullscreenElement) return;
    if (!commands.hidden) { commands.hidden=true; return; }
    if (!menu.hidden) { menuOpen(false); $('#start').focus(); }
    else if (current) minimize(current, true);
  });
  window.addEventListener('resize', () => {
    redraw();
    windows.forEach(el => { if (!el.hidden) clamp(el); });
  });
  window.addEventListener('hashchange', route);

  // Keep the two research lists and the local worksheet independent of the quote feed.
  function researchTab(view) {
    all('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    all('[data-tab]').forEach(panel => panel.hidden = panel.dataset.tab !== view);
    showChange();
  }
  all('[data-view]').forEach(button => button.onclick = () => researchTab(button.dataset.view));
  const form = $('.worksheet');
  const fields = all('input,textarea', form);
  const draftKey = 'zy.research';
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey) || '{}');
    for (const field of fields) field.value = saved[field.name] || '';
  } catch { $('[data-save]').textContent = '本机存储不可用，请导出留存'; }
  form.onsubmit = e => e.preventDefault();
  form.oninput = () => {
    try {
      localStorage.setItem(draftKey, JSON.stringify(Object.fromEntries(new FormData(form))));
      $('[data-save]').textContent = '已保存到当前浏览器';
    } catch { $('[data-save]').textContent = '保存失败，请导出留存'; }
  };
  $('[data-export]').onclick = () => {
    const text = fields.map(field => field.labels[0].firstChild.textContent + '\n' + field.value).join('\n\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff', text], {type:'text/plain;charset=utf-8'}));
    link.download = '灵机派研究卡.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  };

  // Link the surprise cards only to entries which are currently published.
  const ideas = [
    ['blue-tuanzi','作品','上周朋友推荐的书叫什么？看看一只蓝鲸怎么帮你接住零碎的对话。'],
    ['storyboard','创作练习','拍一部只有三个镜头的短片。第一幕是一把遗忘在索道上的红伞。'],
    ['character-sheet','创作练习','给屋顶上的白猫设计一份秘密职业。画出哪三个细节能让人猜出来？'],
    ['bookmark-manager','作品','打开最久没读的收藏，把它变成一张今天就能用的阅读卡。'],
    ['article-5','手记','一个新工具只给你一分钟，你希望它先帮你做完什么？'],
    ['ontology-drama','作品','画一段没有穿帮的追逐戏，要记住多少个细节？'],
    ['postal','小游戏','晚霞里有一架纸飞机。给你二十秒，你能接住几颗星星？'],
    ['cinema','灵机影院','等到星河落下，猜猜最后照亮望远镜的是哪一束光？'],
    ['lab','灵机实验室','温度探头迟到四分钟。把时钟拨回去，看看茶杯里的答案。'],
    ['music','灵机随身听','把磁带翻到 B 面，听听那年放学路上的歌。'],
    ['play','游戏厅','今晚想动动脑，还是穿过山谷收集宝石？']
  ].map(([id,kind,text]) => {
    const item = window.LingjiCatalog.items.find(x => x.id === id);
    return {id,kind,text,title: item?.title || windows.get(id)?.dataset.title};
  }).filter(x => x.title);
  let previous;
  function drawIdea() {
    const fresh = ideas.filter(idea => idea !== previous);
    const idea = fresh[Math.floor(Math.random() * fresh.length)];
    previous = idea;
    $('[data-idea] .eyebrow').textContent = idea.kind + ' / ' + String(ideas.indexOf(idea)+1).padStart(2,'0');
    $('[data-idea] blockquote').textContent = idea.text;
    const action = $('#follow-idea');
    action.textContent = idea.title + ' →';
    action.onclick = () => windows.has(idea.id) ? launch(idea.id) : window.LingjiCatalog.openItem(idea.id, action);
  }
  $('[data-shuffle]').onclick = drawIdea;
  route();
  window.LingjiCatalog?.openFromLocation?.();

// Map the cat's painted position through the wallpaper's cover crop.
const cat=$('#rooftop');
function findCat(){
 const desktop=$('.workspace'),box=getComputedStyle(desktop);
 const {width,height}=desktop.getBoundingClientRect();
 const imageHeight=box.backgroundSize.split(' ').slice(1).join(' ');
 const h=box.backgroundSize==='cover'
   ? Math.max(height,width*941/1672)
   : imageHeight.endsWith('%') ? height*parseFloat(imageHeight)/100 : parseFloat(imageHeight);
 const w=h*1672/941;
 const cx=.781*w+(width-w)*parseFloat(box.backgroundPositionX)/100;
 const cy=.694*h+(height-h)*parseFloat(box.backgroundPositionY)/100;
 cat.style.width=h*.135+'px';cat.style.height=h*.19+'px';
 cat.style.left=cx+'px';cat.style.top=cy+'px';
}
let lines=['今天的晚霞，我替你存档了。','喵，你也在等街边的灯亮吗？','伸个懒腰，再写下一行。','屋顶风有点大，纸飞机会飞得很远。'];
let line=0,vanish;
cat.onclick=()=>{
 clearTimeout(vanish);
 $('span',cat).textContent=lines[line++ % lines.length];
 vanish=setTimeout(()=>$('span',cat).textContent='',3600);
};
document.addEventListener('wallchange',findCat);
new ResizeObserver(findCat).observe($('.workspace'));
const wechat = $('#wechat');
all('[data-wechat]').forEach(button => button.onclick = () => wechat.showModal());
wechat.onclick = event => {
  if (event.target !== wechat) return;
  const {left,right,top,bottom} = wechat.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) wechat.close();
};
$('[data-orders]').onclick = () => $('#myPurchases').click();

// Preserve the existing production analytics. Local previews stay local.
if (location.hostname === 'zhilin.club') {
  const script = document.createElement('script');
  script.src = '/analytics.js';
  script.dataset.websiteId = '839f8301-213a-4a93-8036-e65c33cfae67';
  script.dataset.domains = location.hostname;
  document.head.append(script);
}
})();
