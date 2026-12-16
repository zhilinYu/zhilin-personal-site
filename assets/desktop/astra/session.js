// This runs in the game frame, not on the desktop.
(() => {
  let active=true;
  const next=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window);
  const deferred=new Map();
  window.requestAnimationFrame=fn=>{
    const id=next(now=>active ? fn(now) : deferred.set(id,fn));
    return id;
  };
  window.cancelAnimationFrame=id=>{deferred.delete(id);cancel(id)};
  const audio=new Set();
  if(window.AudioContext)window.AudioContext=class extends window.AudioContext{
    constructor(options){
      super(options);
      audio.add(this);
      this.addEventListener('statechange',()=>{if(this.state==='closed')audio.delete(this)});
    }
  };
  addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==location.origin||typeof e.data?.arcadeActive!=='boolean')return;
    if(active===e.data.arcadeActive)return;
    active=e.data.arcadeActive;
    if(active){
      for(const cb of deferred.values())window.requestAnimationFrame(cb);
      deferred.clear();
    }else{
      dispatchEvent(new Event('blur'));
      if(document.pointerLockElement)document.exitPointerLock();
    }
    for(const ctx of audio)(active?ctx.resume():ctx.suspend()).catch(()=>{});
  });

  document.addEventListener('DOMContentLoaded',()=>{
    const entry=document.getElementById('enter');
    if(!entry)return;
    if(!document.createElement('canvas').getContext('webgl2')){
      document.body.textContent='游园需要 WebGL 2。请尝试其他浏览器，或返回游戏厅选择另一款游戏。';
      return;
    }
    const style=document.createElement('style');
    style.textContent=`
      #garden-pad{display:none}
      @media(pointer:coarse),(max-width:600px){
        body:has(#title[hidden]):has(#pause[hidden]) #garden-pad{display:flex;position:fixed;bottom:10px;left:8px;right:8px;gap:5px;z-index:10;justify-content:center}
        #garden-pad button{min-width:0;max-width:62px;flex:1;height:43px;letter-spacing:0;padding:0;font:600 14px system-ui;background:#15182cba;border:1px solid #fff8;border-radius:6px;touch-action:none;color:#fff5ce}
        #garden-pad button:active{background:#82643a}
        #hint{bottom:74px}
      }
    `;
    document.head.append(style);
    const bar=document.createElement('div');bar.id='garden-pad';
    for(const [label,code] of [['↶','ArrowLeft'],['前','KeyW'],['后','KeyS'],['↷','ArrowRight'],['升','Space'],['降','KeyC'],['引路','KeyE']]){
      const btn=document.createElement('button');btn.textContent=label;
      const key=type=>dispatchEvent(new KeyboardEvent(type,{code}));
      btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);key('keydown')};
      btn.onlostpointercapture=()=>key('keyup');
      bar.append(btn);
    }
    document.body.append(bar);
  });
})();
