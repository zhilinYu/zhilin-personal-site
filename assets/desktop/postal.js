window.startPostalGame = function(host) {
  host.innerHTML='<div class="score"><span>星星 <b>0</b></span><time>20.0 s</time></div><canvas class="postal" width="800" height="500" aria-label="星空邮差游戏区"></canvas><p class="game-help">左右拖动或按方向键控制纸飞机，在 20 秒内尽量多接星星。</p><button class="action">开始投递</button>';
  const c=host.querySelector('canvas'), ctx=c.getContext('2d'), start=host.querySelector('button'), score=host.querySelector('b'), clock=host.querySelector('time');
  const sky=ctx.createLinearGradient(0,0,0,500);sky.addColorStop(0,'#102065');sky.addColorStop(.7,'#674abe');sky.addColorStop(1,'#f29396');
  const dots=Array.from({length:100},()=>[Math.random()*800,Math.random()*420,Math.random()*2+.6]);
  let frame,prev,x=400,target=x,keys=new Set(),points=0,left=20,running=false,stars=[],next=0,life=true;
  function star(x,y,r){
    ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,s=i%2?r*.48:r;ctx.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s)}ctx.closePath();
    ctx.fillStyle='#ffdc65';ctx.fill();ctx.strokeStyle='#fff4b6';ctx.lineWidth=3;ctx.stroke();
  }
  function draw(){
    ctx.fillStyle=sky;ctx.fillRect(0,0,800,500);ctx.fillStyle='#fff9';
    for(const [u,v,r] of dots)ctx.fillRect(u,v,r,r);
    ctx.fillStyle='#1a206c66';ctx.beginPath();ctx.moveTo(0,500);
    for(let i=0;i<=800;i+=16)ctx.lineTo(i,459+19*Math.sin(i*.02)+10*Math.cos(i*.041));
    ctx.lineTo(800,500);ctx.fill();
    for(const s of stars)star(s.x,s.y,18);
    ctx.save();ctx.translate(x,425);ctx.rotate((target-x)*.001);
    ctx.fillStyle='#fff6dc';ctx.beginPath();ctx.moveTo(-46,16);ctx.lineTo(0,-38);ctx.lineTo(46,16);ctx.lineTo(0,4);ctx.fill();
    ctx.fillStyle='#ff9938';ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(13,11);ctx.lineTo(-4,22);ctx.fill();ctx.restore();
    if(!running){star(400,129,42);ctx.fillStyle='white';ctx.font='bold 38px sans-serif';ctx.textAlign='center';ctx.fillText(left>0?'接住落下的星星':'收集了 '+points+' 颗星星',400,260)}
  }
  function loop(now){
    if(!life||!running)return;
    const dt=Math.min(.05,(now-prev)/1000);prev=now;
    if(!host.getClientRects().length||document.hidden){frame=requestAnimationFrame(loop);return}
    left=Math.max(0,left-dt);clock.textContent=left.toFixed(1)+' s';
    if(keys.size)target=Math.min(755,Math.max(45,target+dt*645*(keys.has('ArrowRight')-keys.has('ArrowLeft'))));
    x+=(target-x)*(1-Math.exp(-19*dt));next-=dt;
    if(next<=0){stars.push({x:50+Math.random()*700,y:-20,v:160+Math.random()*60+(20-left)*5});next=.55+left*.012}
    stars=stars.filter(s=>{s.y+=dt*s.v;if(s.y>386&&s.y<452&&Math.abs(s.x-x)<58){score.textContent=++points;return false}return s.y<526});
    if(left<=0){running=false;stars=[];start.textContent='再来一次'}
    draw();if(running)frame=requestAnimationFrame(loop)
  }
  function toggle(){
    if(running){running=false;cancelAnimationFrame(frame);start.textContent='继续投递';return}
    if(left<=0){left=20;next=0;score.textContent=points=0;target=x=400}
    prev=performance.now();running=true;start.textContent='暂停游戏';frame=requestAnimationFrame(loop)
  }
  function move(e){const b=c.getBoundingClientRect();target=Math.max(45,Math.min(755,800*(e.clientX-b.left)/b.width))}
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);move(e)};c.onpointermove=move;
  function key(e){if(running&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();keys.add(e.key)}}
  const release=e=>keys.delete(e.key),clear=()=>keys.clear();
  window.addEventListener('keydown',key);window.addEventListener('keyup',release);window.addEventListener('blur',clear);
  start.onclick=toggle;draw();
  const destroy=()=>{life=false;cancelAnimationFrame(frame);window.removeEventListener('keydown',key);window.removeEventListener('keyup',release);window.removeEventListener('blur',clear)};
  destroy.pause=()=>{clear();if(running)toggle()};
  return destroy;
}
