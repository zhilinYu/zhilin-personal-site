(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const workspace=$('.workspace'), menu=$('#desk-menu'), status=$('#wall-status');
  const get=key=>{try{return JSON.parse(localStorage.getItem('lingji.'+key))}catch{return null}};
  const save=(key,value)=>{
    try{localStorage.setItem('lingji.'+key,JSON.stringify(value));return true}
    catch{return false}
  };
  const within=(v,min,max)=>Math.min(max,Math.max(min,v));
  const blank=target=>target===workspace || target.closest('.desktop,#rooftop');
  const hideMenu=()=>menu.hidden=true;
  function menuAt(x,y){
    if(!$('#start-menu').hidden)$('#start').click();
    menu.hidden=false;
    menu.style.left=within(x,6,innerWidth-menu.offsetWidth-6)+'px';
    menu.style.top=within(y,6,innerHeight-menu.offsetHeight-6)+'px';
    menu.querySelector('[data-desktop]').lastChild.textContent=$('.window.active')?'显示桌面':'恢复窗口';
    menu.querySelector('button').focus({preventScroll:true});
  }
  workspace.addEventListener('contextmenu',e=>{
    if(!blank(e.target))return;
    e.preventDefault();
    menuAt(e.clientX,e.clientY);
  });
  let press;
  workspace.addEventListener('pointerdown',e=>{
    if(!menu.contains(e.target))hideMenu();
    if(e.pointerType==='touch' && e.target===workspace)press=setTimeout(()=>menuAt(e.clientX,e.clientY),540);
  });
  for(const event of ['pointermove','pointerup','pointercancel'])document.addEventListener(event,()=>clearTimeout(press));
  menu.onclick=hideMenu;
  document.addEventListener('keydown',e=>{
    if(menu.hidden)return;
    if(e.key==='Escape'){e.preventDefault();hideMenu();$('#start').focus()}
    if(['ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();
      const items=[...menu.querySelectorAll('button')],i=items.indexOf(document.activeElement);
      items[(i+(e.key==='ArrowUp'?-1:1)+items.length)%items.length].focus();
    }
  },true);
  menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))hideMenu()});

  // Keep manual placement proportional to available space and preserve the mobile grid.
  const icons=[...document.querySelectorAll('.desktop .app')];
  const canMove=()=>innerWidth>720 && innerHeight>530;
  let positions=get('positions') || {};
  const bounds=icon=>[innerWidth-icon.offsetWidth-4,innerHeight-53-icon.offsetHeight];
  function position(icon,left,top){
    icon.style.left=icon.style.top='';
    const base=icon.getBoundingClientRect();
    icon.style.left=Math.round(left-base.left)+'px';
    icon.style.top=Math.round(top-base.top)+'px';
  }
  function layout(){
    const taken=[];
    for(const icon of icons){
      icon.style.left=icon.style.top='';
      if(!canMove())continue;
      const saved=positions[icon.dataset.app];
      const [mx,my]=bounds(icon);
      if(saved)position(icon,within(saved[0]*mx,0,mx),within(saved[1]*my,47,my));
      taken.push(icon);
    }
    // A narrower viewport can push two saved positions on top of one another.
    if(taken.some((item,i)=>taken.slice(0,i).some(other=>overlap(item,other))))
      taken.forEach(el=>el.style.left=el.style.top='');
  }
  function overlap(a,b){
    const x=a.getBoundingClientRect(), y=b.getBoundingClientRect();
    return Math.abs(x.left-y.left)<x.width*.88 && Math.abs(x.top-y.top)<x.height*.89;
  }
  document.querySelectorAll('[data-tidy]').forEach(b=>b.onclick=()=>{positions={};save('positions',positions);layout()});
  icons.forEach(icon=>{
    let drag,ignoreClick=false;
    icon.onpointerdown=e=>{
      ignoreClick=false;
      if(!canMove() || e.button!==0)return;
      const {x,y}=icon.getBoundingClientRect();
      drag={x,y,px:e.clientX,py:e.clientY};
      icon.setPointerCapture(e.pointerId);
    };
    icon.onpointermove=e=>{
      if(!drag || !icon.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-drag.px,dy=e.clientY-drag.py;
      if(!ignoreClick && Math.hypot(dx,dy)<6)return;
      ignoreClick=true;icon.classList.add('moving');
      const [mx,my]=bounds(icon);
      position(icon,within(drag.x+dx,0,mx),within(drag.y+dy,47,my));
    };
    icon.onpointerup=()=>{
      if(!drag||!ignoreClick)return;
      if(icons.some(other=>other!==icon&&overlap(other,icon)))layout();
      else{
        const {x,y}=icon.getBoundingClientRect(),[mx,my]=bounds(icon);
        positions[icon.dataset.app]=[x/mx,y/my];
        save('positions',positions);
      }
    };
    icon.onlostpointercapture=()=>{drag=null;icon.classList.remove('moving');layout()};
    icon.onclick=e=>{if(ignoreClick&&e.detail){e.stopPropagation();ignoreClick=false}};
  });
  addEventListener('resize',()=>{layout();hideMenu()});
  layout();

  const list=$('.wall-list'), file=$('#wall-file');
  const names={desk:'屋顶晚霞',lake:'月下松林',ocean:'海风灯塔',alpine:'雪山清晨',art:'我的像素画',personal:'本机图片'};
  const walls=new Map();
  let selected='desk',personalUrl;
  const art=$('#art canvas'), light=$('#art-light');
  function landscape(theme,seed){
    const c=document.createElement('canvas');
    c.width=480;c.height=270;
    window.paintLandscape(c,theme,seed);
    return c.toDataURL();
  }
  function add(key,url){
    let button=walls.get(key)?.button;
    if(!button){
      button=document.createElement('button');
      button.innerHTML='<img alt=""><b></b>';
      button.querySelector('b').textContent=names[key];
      button.onclick=()=>choose(key);
      button.dataset.wallId=key;
      button.setAttribute('aria-pressed','false');
      list.append(button);
    }
    button.querySelector('img').src=url;
    walls.set(key,{url,button});
  }
  function choose(key,persist=true){
    if(!walls.has(key))return;
    selected=key;
    const isDesk=key==='desk';
    if(isDesk)delete workspace.dataset.wall;
    else workspace.dataset.wall=key;
    workspace.style.backgroundImage=isDesk?'':'url("'+walls.get(key).url+'")';
    $('#rooftop').hidden=!isDesk;
    for(const [id,{button}] of walls)button.setAttribute('aria-pressed',String(id===key));
    document.dispatchEvent(new Event('wallchange'));
    if(persist&&!save('wall',key))status.textContent='浏览器未允许存储，本次设置仅在当前页面有效。';
  }
  add('desk','assets/desktop/desk.webp');
  for(const key of ['lake','ocean','alpine'])add(key,landscape(key));
  let sample=get('art');
  if(!['lake','ocean','alpine'].includes(sample?.theme)||!Number.isInteger(sample.seed)) sample=null;
  if(sample)add('art',landscape(sample.theme,sample.seed));
  const saved=get('wall');
  choose(walls.has(saved)?saved:"desk",false);
  document.querySelectorAll('[data-next-wall]').forEach(b=>b.onclick=()=>{
    const keys=[...walls.keys()];
    choose(keys[(keys.indexOf(selected)+1)%keys.length]);
  });

  // Store only the last chosen file, without uploading it or serializing it into the site.
  function localFile(action,blob){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('lingji-wallpaper',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('images');
      req.onerror=()=>reject(req.error);
      req.onsuccess=()=>{
        const db=req.result;
        const tx=db.transaction('images',action==='get'?'readonly':'readwrite');
        const store=tx.objectStore('images');
        const result=action==='put'?store.put(blob,'personal'):store[action]('personal');
        tx.oncomplete=()=>{db.close();resolve(result.result)};
        tx.onabort=()=>{db.close();reject(tx.error)};
      };
    });
  }
  function showFile(url){
    if(personalUrl)URL.revokeObjectURL(personalUrl);
    personalUrl=url;
    add('personal',url);
    $('[data-forget]').hidden=false;
  }
  localFile('get').then(blob=>{
    if(!blob||personalUrl)return;
    showFile(URL.createObjectURL(blob));
    if(saved==='personal' && get('wall')===saved)choose(saved,false);
  }).catch(()=>{});
  $('[data-pick]').onclick=()=>file.click();
  file.onchange=async()=>{
    const blob=file.files[0];
    if(!blob)return;
    file.value='';
    if(!['image/jpeg','image/webp','image/png'].includes(blob.type)){
      status.textContent='请选择 JPG、PNG 或 WebP 图片。';return;
    }
    const url=URL.createObjectURL(blob),img=new Image();
    img.src=url;
    try{await img.decode()}catch{URL.revokeObjectURL(url);status.textContent='无法读取这张图片，请换一张。';return}
    showFile(url);
    try{
      await localFile('put',blob);
      status.textContent='已保存到此浏览器，可随时移除。';
      choose('personal');
    }catch{status.textContent='存储不可用，图片只在本次访问显示。';choose('personal',false)}
  };
  $('[data-forget]').onclick=async()=>{
    if(selected==='personal')choose('desk');
    walls.get('personal').button.remove();walls.delete('personal');
    URL.revokeObjectURL(personalUrl);personalUrl=null;
    $('[data-forget]').hidden=true;
    try{await localFile('delete');status.textContent='已移除此浏览器保存的壁纸。'}
    catch{status.textContent='无法清除浏览器存储，请从浏览器设置中移除。'}
  };

  let seed=sample?.seed??773;
  light.value=sample?.theme||'lake';
  const render=()=>{
    window.paintLandscape(art,light.value,seed);
    $('#art-status').textContent='风景编号 '+seed+' · 随机改变山形、云层和星光';
  };
  render();
  light.onchange=render;
  $('[data-random-scene]').onclick=()=>{seed=Math.floor(Math.random()*1000000);render()};
  $('[data-as-wall]').onclick=()=>{
    add('art',art.toDataURL());
    choose('art',save('art',{theme:light.value,seed}));
    $('#art-status').textContent='已设为桌面壁纸。在「个性化」里可以切换回原来的风景。';
  };
  $('[data-save-art]').onclick=()=>{
    const link=document.createElement('a');
    link.download=names[light.value]+'-'+seed+'.png';
    link.href=art.toDataURL();link.click();
  };
})();


(() => {
  const panel=document.getElementById('calendar');
  const toggle=document.getElementById('clock-button');
  const zone='Asia/Shanghai';
  const longDate=new Intl.DateTimeFormat('zh-CN',{timeZone:zone,month:'long',day:'numeric',weekday:'long'});
  const dateKey=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
  let month,day;
  function render(){
    const year=month.getFullYear(),number=month.getMonth();
    const [y,m,d]=day.split('-').map(Number);
    panel.querySelector('strong').textContent=year+' 年 '+(number+1)+' 月';
    panel.querySelector('time').textContent=longDate.format(new Date())+' · 北京时间';
    const grid=panel.querySelector('#month-days');
    grid.replaceChildren();
    for(const name of '一二三四五六日'){
      const label=document.createElement('b');label.textContent=name;grid.append(label);
    }
    const start=(month.getDay()+6)%7;
    const count=new Date(year,number+1,0).getDate();
    for(let i=1;i<=count;i++){
      const label=document.createElement('span');
      if(i===1)label.style.gridColumnStart=start+1;
      if(year===y&&number===m-1&&i===d)label.setAttribute('aria-current','date');
      label.textContent=i;
      grid.append(label);
    }
  }
  function reset(){
    day=dateKey.format(new Date());
    const [y,m]=day.split('-').map(Number);
    month=new Date(y,m-1,1);
    render();
  }
  function open(on){
    if(on)reset();
    panel.hidden=!on;
    toggle.setAttribute('aria-expanded',String(on));
    toggle.setAttribute('aria-label',on?'关闭日历':'打开日历');
  }
  toggle.onclick=()=>open(panel.hidden);
  panel.querySelector('#today').onclick=reset;
  panel.querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{
    month.setMonth(month.getMonth()+Number(b.dataset.month));render();
  });
  setInterval(()=>{if(!panel.hidden && day!==dateKey.format(new Date()))reset()},15000);
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!e.target.closest('#clock-button,#calendar'))open(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!panel.hidden){open(false);toggle.focus();e.preventDefault()}
  },true);
})();
