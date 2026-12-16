(() => {
  'use strict';
  const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
  const skyFilms=[
    ['paranaltimelapse','帕拉纳尔之夜','延时摄影','00:21','银河从望远镜背后落下。留意最后几秒，照亮整座山顶的是刚升起的月亮。'],
    ['eso1706e','飞往七颗行星','艺术想象','00:44','从地球出发，掠过月球，寻找一颗微弱的红星。镜头停下时，试着数一数 TRAPPIST-1 身边的行星。'],
    ['eso1907d','坠入黑洞','科学模拟','00:53','跟着镜头靠近一圈流动的亮光。视线越靠近中心，周围的星光就越扭曲。']
  ];
  const astraFilms=[
    ['two-taps','轻敲两下','农场故事','01:30','两个采摘番茄的机器人，每天用两声轻敲互道早安。直到有一天，只听见了雨声。','Two Taps','Chad Nelson','film-16b75469e414'],
    ['after-the-rain','雨后','东方奇想','01:16','破瓷碗边的一滴雨，顺着裂缝走出一条金线。跟紧那条蓝色锦鲤，看它如何从碗里游进池塘。','After the Rain','Katia Gil Guzman','film-v1'],
    ['the-little-door','小小的门','海底冒险','01:47','一条小黄鱼游出了藏身的珊瑚洞。等鲨鱼出现，最窄的那条路，成了最好的回家路。','The Little Door','Eric Provencher','film-efd66a772a34'],
    ['strata','尺度之间','一镜到底 · 无声','00:12','十二秒，从质子内部一路拉远，穿过晶格、芯片和机柜。你在哪一刻认出了眼前的东西？','Strata','Thomas Ricouard','flight-5f92b497f361'],
    ['vesper-house','暮雨之屋','建筑漫游 · 无声','00:50','从雨中的庭院穿过玻璃，掠过棋盘和灯光，再回到屋外。留意窗上的雨滴和反射。','Vesper House','Thomas Ricouard','film-8add4ed4b96b']
  ];
  const video=$('#cinema video'),projector=$('.projector'),playlist=$('.playlist'),source=$('#film-source');
  let currentFilm=0,films,folder;
  function watch(){
    if(video.error)video.load();
    video.play().catch(e=>{if(e.name!=='AbortError')$('#film-error').hidden=false});
  }
  function selectFilm(index,play){
    currentFilm=index;
    const [id,title,kind,,description,original,creator,asset]=films[index];
    video.pause();
    video.poster=folder+id+'.jpg';
    video.src=asset ? `https://cdn.openai.com/devhub/showcase/${id}/${asset}.webm` : folder+id+'.mp4';
    video.setAttribute('aria-label',title);
    $('#film-name').textContent=title;
    $('#film-description').textContent=kind+' · '+description;
    $('#film-error').hidden=true;
    $('#pond-trip').hidden=id!=='after-the-rain';
    source.hidden=!asset;
    if(asset){
      $('#film-source strong').textContent=original;
      $('#film-source span').textContent=creator+' · OpenAI Showcase · 在线播放';
      $('#film-source a').href='https://developers.openai.com/showcase/'+id;
    }
    projector.hidden=false;
    all('.playlist button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    if(play)watch();
  }
  function season(key){
    const astra=key==='astra';
    films=astra?astraFilms:skyFilms;
    folder=astra?'assets/desktop/astra/':'assets/desktop/films/';
    $('.film-credits').hidden=astra;
    all('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===key)));
    playlist.replaceChildren(...films.map(([id,title,,length],i)=>{
      const b=document.createElement('button');
      b.innerHTML=`<img src="${folder}${id}.jpg" alt=""><span><b>${title}</b><small>${length}</small></span>`;
      b.onclick=()=>selectFilm(i,true);
      return b;
    }));
    selectFilm(0,false);
  }
  all('[data-season]').forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')!=='true')season(b.dataset.season)});
  projector.onclick=watch;
  video.onplay=()=>{projector.hidden=true;$('#film-error').hidden=true};
  video.onerror=()=>{$('#film-error').hidden=false;projector.hidden=false};
  video.onended=()=>projector.hidden=false;
  $('[data-next-film]').onclick=()=>selectFilm((currentFilm+1)%films.length,true);
  $('#cinema').addEventListener('desktopclose',()=>{video.pause();video.load();projector.hidden=false});
  season('astra');

  // Decisions are computed by the original rules, including separate event/arrival times.
  const scenes={
    physical:['茶杯降到 55 °C 了吗？',['09:10','09:25','09:30','09:32'],2],
    drama:['发夹换了边，能送审吗？',['右侧发夹','修回左侧'],0],
    stocks:['两点能用收盘数据吗？',['14:00','15:05','15:32'],0]
  };
  function evaluate(key,step,root){
    const [title,steps]=scenes[key],model=structuredClone(window.LingjiScenes[key]);
    if(key==='drama')model.facts.find(f=>f.id==='d08').value=step===1;
    else model.asOf=model.asOf.slice(0,11)+steps[step]+':00+08:00';
    const state=window.Ontology.snapshot(model);
    const results=window.Ontology.evaluate(model,model.focus);
    let hint,tag;
    if(key==='physical'){
      const temp=state.p1.temp;
      tag=steps[step]+' / '+(temp.status==='observed'?'实测':'估计')+' '+temp.value+' °C';
      hint=step===0?'上一次实测仍高于阈值。':step===3?'09:28 的实测值过了四分钟才到达，现在可以确认达标。':'52 °C 来自预测。最近一次收到的实测值仍是 66 °C，试试拨到 09:32。';
    }else if(key==='stocks'){
      tag=steps[step]+' / 收盘价 '+(state.slice.close?.value??'未知');
      hint=['此时还没有收盘价，资金字段也未核实。','收盘价已到达。13:55 的资金数据尚未补齐。','13:55 的资金数据直到 15:32 才能使用，不能回填到两点。'][step];
    }else{
      tag='镜头 02 / '+steps[step];
      hint=step?'造型已经一致，可以准备送审。新版的审核与授权仍待确认。':'角色卡上是左侧银发夹，镜头二却出现在右侧。试着把发夹移回去。';
    }
    root.querySelector('.eyebrow').textContent=tag;
    root.querySelector('.experiment h3').textContent=title;
    root.querySelector('.experiment p').textContent=hint;
    root.querySelector('.findings').innerHTML=results.map(r=>`<div><h4>${r.name}<span class="${r.allowed?'pass':'wait'}">${r.allowed?'✓ 条件满足':'待核实'}</span></h4>${r.checks.map(c=>`<span class="check ${c.ok?'pass':''}">${c.ok?'✓':'○'} ${c.label}</span>`).join('')}</div>`).join('');
    root.querySelectorAll('.scene-steps button').forEach((b,i)=>b.setAttribute('aria-pressed',String(step===i)));
    drawExample(key,step,root);
  }
  function experiment(key){
    for(const b of all('[data-scene]'))b.setAttribute('aria-pressed',String(b.dataset.scene===key));
    $('#art').hidden=key!=='art';
    $('#evidence').hidden=key==='art';
    if(key==='art')return;
    setupSteps(key,$('#evidence'));
  }
  function setupSteps(key,root){
    const [,steps,initial]=scenes[key];
    root.querySelector('.scene-steps').replaceChildren(...steps.map((label,i)=>{
      const b=document.createElement('button');b.textContent=label;b.onclick=()=>evaluate(key,i,root);return b;
    }));
    evaluate(key,initial,root);
  }
  all('[data-scene]').forEach(b=>b.onclick=()=>experiment(b.dataset.scene));
  const stockEvidence=$('#evidence').cloneNode(true);
  stockEvidence.id='stock-evidence';
  stockEvidence.querySelector('.findings').removeAttribute('id');
  $('#stock-evidence').replaceWith(stockEvidence);
  setupSteps('stocks',stockEvidence);
  experiment('physical');

  function drawExample(key,step,root){
    const ctx=root.querySelector('.experiment canvas').getContext('2d');
    const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
    const dark='#251e45', gold='#ffcf6f', cream='#fff5d5',mint='#68efd1',pink='#fb9291';
    box(0,0,154,96,dark);
    for(let x=8;x<154;x+=12)for(let y=6;y<96;y+=12)box(x,y,1,1,'#534b78');
    if(key==='physical'){
      box(29,77,97,5,'#7262aa');box(40,74,70,4,cream);
      box(93,39,21,25,cream);box(94,44,14,15,dark);
      box(44,34,54,33,cream);box(50,65,42,8,cream);box(48,38,45,5,'#bd6741');
      box(56,52,4,6,dark);box(80,52,4,6,dark);box(67,58,6,3,dark);
      for(let i=0;i<3-step;i++)for(let j=0;j<5;j++)box(54+i*11+(j%3)*2,29-j*4,3,4,'#e7ceff');
      box(86,11,5,31,pink);box(83,10,11,8,step===3?mint:gold);
    }else if(key==='drama'){
      for(const x of [9,86]){
        box(x,13,58,66,'#8069bf');box(x+2,15,54,62,'#e6ceff');
        box(x+9,27,40,43,dark);box(x+14,22,30,11,dark);
        box(x+16,40,26,20,'#ffdcad');box(x+26,59,6,6,'#ffdcad');
        box(x+10,65,38,12,'#247778');box(x+21,44,3,6,dark);box(x+34,44,3,6,dark);
        box(x+28,54,4,2,pink);box(x+(x===86&&!step?4:39),34,15,4,cream);
      }
      box(73,44,8,3,gold);box(77,41,3,9,gold);
    }else{
      for(let i=0;i<12;i++){
        const x=18+i*10, y=Math.floor(52+12*Math.sin(i)-i*1.7);
        const c=i<7+step*2?i%3?mint:pink:'#4f4577';
        box(x,y,6,18,c);box(x+2,y-6,2,29,c);
      }
      box(85+step*20,12,2,70,gold);box(12,81,131,2,'#8b70de');
    }
  }

  // Only mount local games on demand. Minimize pauses animation, close releases WebGL.
  const stage=$('#game-stage'),library=$('#game-library'),slot=$('#cartridge');
  let frame,returnOffset=0;
  function exitGame(){
    frame?.remove();frame=null;
    stage.hidden=true;library.hidden=false;
    $('#play').classList.remove('playing');
    $('#play .pane').scrollTop=returnOffset;
  }
  function openGame(button){
    const curated=button.dataset.astra;
    if(!curated && location.protocol==='file:'){
      $('#file-tip')?.remove();
      const msg=document.createElement('p');
      msg.id='file-tip';msg.textContent='请用「打开灵机派.command」启动本机预览，再打开这款游戏。';
      library.prepend(msg);return;
    }
    returnOffset=$('#play .pane').scrollTop;
    const slug=button.dataset.slug;
    frame=document.createElement('iframe');
    frame.title=button.querySelector('b').textContent;
    frame.allowFullscreen=true;
    $('#playing-title').textContent=curated==='youyuan' && !matchMedia('(pointer:coarse)').matches && $('#play').clientWidth>640
      ? 'WASD 移动 · E 引路 · Esc 暂停' : frame.title;
    if(curated)frame.src='assets/desktop/astra/'+(curated==='youyuan'?'youyuan.html':'play.html?title='+curated);
    else frame.src='assets/ai-games/index.html?embed=1&game='+slug;
    frame.onload=()=>{if(frame && $('#play').classList.contains('active'))frame.focus();sync()};
    stage.hidden=false;library.hidden=true;
    $('#play').classList.add('playing');
    slot.replaceChildren(frame);
    $('#play .pane').scrollTop=0;
  }
  function sync(){
    if(document.hidden || !$('#cinema').classList.contains('active'))video.pause();
    if(frame)frame.contentWindow?.postMessage({arcadeActive:!document.hidden && $('#play').classList.contains('active')},location.protocol==='file:'?'*':location.origin);
  }
  document.addEventListener('desktopchange',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('message',e=>{
    if(frame && e.source===frame.contentWindow && e.origin===location.origin && e.data==='leave-arcade')exitGame();
  });
  $('#play').addEventListener('desktopclose',exitGame);
  $('[data-exit-game]').onclick=exitGame;
  $('[data-enlarge]').onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await stage.requestFullscreen();
    }catch{ $('#play .max').click() }
    frame?.focus();
  };
  document.addEventListener('fullscreenchange',()=>{$('[data-enlarge]').textContent=document.fullscreenElement===stage?'退出全屏':'全屏 ↗'});
  $('#pond-trip').onclick=()=>{
    $('.desktop [data-app="play"]').click();
    // Keep an existing game intact when returning to the arcade.
    if(!frame)$('[data-astra="youyuan"]').click();
  };
  all('[data-astra]').forEach(b=>b.onclick=()=>openGame(b));
  all('[data-slug]').forEach((b,i)=>{
    b.onclick=()=>openGame(b);
    drawCart(b.querySelector('canvas'),i);
  });
  function drawCart(canvas,id){
    const ctx=canvas.getContext('2d');
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x|0,y|0,w|0,h|0)};
    const grad=ctx.createLinearGradient(0,0,0,78);
    grad.addColorStop(0,['#2178d7','#331868','#dd734b','#292558'][id]);
    grad.addColorStop(1,['#91f8ed','#ff6780','#ffdda2','#7952a0'][id]);
    rect(0,0,136,78,grad);
    const yellow='#ffdf78',black='#271e4b',mint='#5ef7cf',white='#fff7ef';
    for(let i=0;i<22;i++)rect(i*51%136,i*27%45,2,1,white);
    if(id===0){
      for(const [x,y] of [[-7,27],[88,20],[105,54],[5,58]]){
        rect(x,y,30,5,white);rect(x+6,y-4,15,4,white);
        rect(x,y+11,27,6,'#45c999');rect(x+5,y+17,17,6,'#9671a3');rect(x+10,y+23,7,6,'#7369a7');
      }
      for(let i=0;i<25;i++)rect(62+16*Math.cos(i*.26),29+16*Math.sin(i*.26),4,4,yellow);
      rect(30,48,74,5,black);rect(34,46,65,4,white);rect(59,38,15,20,black);rect(62,39,9,15,'#ff6759');rect(65,32,4,14,white);
    }else if(id===1){
      for(let y=-22;y<=22;y++){let r=Math.sqrt(484-y*y);if(y<0||y%4)rect(68-r,y+32,r*2,1,y<3?yellow:'#ff6985')}
      for(let x=0;x<136;x+=6){let h=(x*7%22)+Math.abs(x-68)*.26;rect(x,55-h,6,h+3,black)}
      rect(0,50,136,28,'#422963');
      for(let i=0;i<28;i++){rect(52-i*1.5,50+i,5,1,mint);rect(79+i*1.5,50+i,5,1,mint)}
      rect(52,56,32,12,black);rect(57,51,22,5,black);rect(59,52,18,4,'#b4a0ff');rect(54,58,28,7,'#fa418a');rect(55,59,7,3,yellow);rect(74,59,7,3,yellow);
    }else if(id===2){
      rect(0,67,136,12,'#de6969');
      for(let i=0;i<7;i++)for(let j=0;j<5;j++){
        let x=39+j*12,y=58-i*9;
        if(i>3+j%3){x+=j<2?-i*5:i*4;y+=i*2+j*3}
        rect(x,y,12,9,black);rect(x+1,y+1,10,6,[yellow,'#fb7363','#8065b5'][j%3]);rect(x+1,y+1,10,2,white);
      }
    }else{
      for(const [x,c] of [[27,'#f88585'],[87,mint]]){
        rect(x+6,14,14,24,white);rect(x+3,13,20,5,yellow);rect(x,35,26,26,white);rect(x-4,40,34,16,white);
        rect(x+1,41,24,15,c);rect(x+5,44,4,6,white);rect(x+9,26,4,5,c);
      }
      rect(60,37,16,4,yellow);rect(66,31,4,16,yellow);
    }
  }
})();
