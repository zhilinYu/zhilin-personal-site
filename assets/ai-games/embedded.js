(() => {
  const route=new URLSearchParams(location.search),slug=route.get('game');
  if(parent===window||route.get('embed')!=='1')return;
  const sky=slug==='sky-drift-3d',road=slug==='cyber-highway-3d';
  document.documentElement.classList.add('embedded');
  if(sky||road)document.documentElement.classList.add('driving');
  // Stop the Three.js loops when the parent desktop covers the game.
  let active=true;
  const raf=window.requestAnimationFrame.bind(window),pending=new Map();
  window.requestAnimationFrame=fn=>{
    const id=raf(t=>active?fn(t):pending.set(id,fn));
    return id;
  };
  const cancel=window.cancelAnimationFrame.bind(window);
  window.cancelAnimationFrame=id=>{pending.delete(id);cancel(id)};
  const release=()=>['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','a','d','w','s',' ','Shift'].forEach(key=>{
    dispatchEvent(new KeyboardEvent('keyup',{key,code:key===' '?'Space':key}));
  });
  addEventListener('blur',release);
  addEventListener('message',e=>{
    if(e.origin!==location.origin || e.source!==parent || typeof e.data?.arcadeActive!=='boolean')return;
    active=e.data.arcadeActive;
    if(active){
      for(const fn of pending.values())window.requestAnimationFrame(fn);
      pending.clear();
    }else release();
  });
  addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!document.fullscreenElement && !parent.document.fullscreenElement)parent.postMessage('leave-arcade',location.origin);
  });
  if(!sky&&!road)return;
  addEventListener('DOMContentLoaded',()=>{
    const pad=document.createElement('div');pad.id='touch-pad';
    const controls=[['←','ArrowLeft'],['→','ArrowRight'],['加速',' ']];
    if(sky)controls.splice(2,0,['↑','ArrowUp'],['↓','ArrowDown']);
    for(const [label,key] of controls){
      const b=document.createElement('button');b.textContent=label;
      const send=type=>dispatchEvent(new KeyboardEvent(type,{key,code:key===' '?'Space':key}));
      b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);send('keydown')};
      b.onlostpointercapture=()=>send('keyup');
      pad.append(b);
    }
    document.body.append(pad);
  });
})();
