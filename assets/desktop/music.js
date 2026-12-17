(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const tunes = [
    // Eight half-bar roots and two short phrases, arranged into four variations below.
    ['成都晚风', '8-BIT', 120, 'square', [45,40,47,40,42,45,40,44],
      [69,73,76,81,0,80,76,73,71,76,78,80,0,78,76,0,69,73,76,78,0,76,73,71,68,71,73,76,0,73,71,0]],
    ['玉林路口', 'CITY POP', 96, 'triangle', [41,41,43,43,40,40,45,45],
      [0,72,76,0,77,0,76,72,74,0,71,0,67,69,71,0,0,71,74,76,0,74,71,67,69,0,72,0,0,69,0,67]],
    ['猫咪打盹', 'LULLABY', 74, 'sine', [38,45,47,42,43,38,40,45],
      [78,0,0,76,74,0,69,0,71,0,74,0,73,0,0,0,71,0,0,74,78,0,81,0,79,0,76,0,73,0,69,0]],
    ['街机满分', 'ARCADE', 142, 'square', [40,40,36,36,43,43,38,38],
      [64,71,76,0,79,76,71,74,72,0,79,72,76,0,72,0,67,74,79,83,0,79,76,74,69,0,74,78,81,78,74,0]],
    ['锦江夜航', 'LO-FI', 84, 'triangle', [38,38,43,43,36,36,45,45],
      [65,0,69,72,0,76,0,72,71,0,67,0,62,65,0,0,64,0,67,71,0,72,0,67,0,69,72,0,76,0,64,0]],
    ['云端来信', 'DREAM', 108, 'sine', [46,46,48,48,45,45,41,41],
      [77,0,74,72,0,70,0,65,67,72,76,0,79,0,76,0,81,0,79,0,76,72,69,0,65,0,72,0,77,0,0,0]]
  ];
  // Original names, source and CC0 dedication are listed in mixtape/CREDITS.txt.
  const retro = [
    ["那年一起跳舞", "we-used-to-dance", 214],
    ["霓虹夜色", "night-life", 224],
    ["白日梦", "day-dreams", 198],
    ["倒带键", "retro-soundtrack", 158],
    ["青春剧场", "drama", 211],
    ["午夜俱乐部", "mutant-club", 131],
    ["超速五十", "50-over-the-speed-limit", 131],
    ["旧合成器", "retro-synths", 223],
    ["机器也有心事", "machines-with-feelings", 198],
    ["城北焰火", "fires-uptown", 191],
    ["网络焦虑", "cyber-anxiety", 170],
    ["迷失丛林", "lost-in-the-jungle", 162],
    ["致超级电脑先生", "dear-mr-super-computer", 140]
  ];
  // Render only the selected piece. An audio buffer keeps time even in background tabs.
  async function arrange([,style,bpm,voice,bass,melody]) {
    const step = 30 / bpm;
    const rate = 24000;
    const mix = new OfflineAudioContext(1,Math.round(rate * 256 * step),rate);
    const soft = voice === 'sine';
    function note(midi,time,volume,wave,length,drum=false) {
      const osc = mix.createOscillator();
      const env = mix.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(440 * 2 ** ((midi-69)/12),time);
      if (drum) osc.frequency.exponentialRampToValueAtTime(43,time+.1);
      env.gain.setValueAtTime(0,time);
      env.gain.linearRampToValueAtTime(volume,time+(drum ? .005 : .016));
      env.gain.exponentialRampToValueAtTime(.0001,time+length);
      osc.connect(env).connect(mix.destination);
      osc.start(time);
      osc.stop(time+length);
    }
    for (let i=0; i<256; i++) {
      const bar = Math.floor(i/32), pos = i%32, root = bass[Math.floor(pos/4)];
      const t = i*step + (style==='LO-FI' && i%2 ? .038 : 0);
      const m = melody[pos];
      const fade = Math.min(1,(256-i)/11);
      const lead = fade * (voice==='square' ? .078 : .22);
      if (m && (bar!==4 || i%2===0)) {
        note(m,t,lead,voice,step*(soft?5:2.6));
        if ([2,5,6].includes(bar)) note(m+12,t+step*.75,lead*.29,'sine',step*3);
      }
      if (i%4===0) note(root,t,.27*fade,'triangle',step*5);
      if (bar>0 && bar!==7) {
        const fifth = [12,19,24,19][i%4];
        if (bar!==4 || i%2) note(root+fifth,t,.095*fade,'sine',step*2.4);
        if (!soft && i%4===0) note(50,t,.26*fade,'sine',.19,true);
        if (!soft && i%4===2) note(96,t,.039*fade,'triangle',.055,true);
      }
    }
    return mix.startRendering();
  }

  const deck = $('#deck'), audio = $('#mixtape'), video = $('#cinema video');
  const volume = $('#music [aria-label="音量"]'), seek = $('#tape-seek');
  const label = $('.music span'), status = $('#music-status');
  const clock = seconds => Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
  const positions = {a:0,b:0};
  const length = retro.reduce((total,track)=>total+track[2],0);
  $('#tape-total').textContent=retro.length+' 首 · '+clock(length);
  let side='b', index=0, repeat=false, playing=false;
  let context, gain, source, generation=0;
  const playlist = () => side==='b' ? retro : tunes;
  try {
    const saved=localStorage.getItem('lingji-volume');
    if (saved!==null) volume.value=saved;
  } catch {}
  audio.volume=volume.value/100;
  function progress() {
    if (side!=='b') return;
    const duration = Number.isFinite(audio.duration) && audio.hasAttribute('src') ? audio.duration : retro[index][2];
    seek.max=duration;
    seek.value=audio.currentTime;
    seek.disabled=!audio.readyState;
    seek.setAttribute('aria-valuetext',clock(audio.currentTime)+' / '+clock(Math.round(duration)));
    $('#elapsed').textContent=clock(audio.currentTime);
    $('#duration').textContent=clock(Math.round(duration));
  }
  function paint() {
    const track=playlist()[index];
    $('#song-name').textContent=track[0];
    $('#style-name').textContent=side==='b'?'HOLIZNA / '+String(index+1).padStart(2,'0'):track[1]+' / '+track[2]+' BPM';
    $('[data-toggle]').textContent=playing?'Ⅱ 暂停':'▶ 播放';
    deck.classList.toggle('running',playing);
    label.textContent=playing?track[0]:'随身听';
    $('.music').classList.toggle('on',playing);
    $('.music').setAttribute('aria-label','打开灵机随身听'+(playing?'，正在播放'+track[0]:''));
    status.textContent='';
    $('#tunes').querySelectorAll('button').forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===index));
      b.firstElementChild.textContent=i===index?'♫':String(i+1).padStart(2,'0');
    });
    progress();
  }
  function revealTrack() {
    const list=$('#tunes'), row=list.children[index];
    if (!list.clientHeight || !row) return;
    const distance=row.getBoundingClientRect().top-list.getBoundingClientRect().top;
    if (distance<0 || distance+row.offsetHeight>list.clientHeight)
      list.scrollTop+=distance;
  }
  function stop() {
    generation++;
    if (source) { source.onended=null; source.stop(); source.disconnect(); source=null; }
    if (context) { context.close(); context=null; }
    if (audio.hasAttribute('src')) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    playing=false;
    paint();
  }
  function failed(run) {
    if (run!==generation) return;
    stop();
    status.textContent='这首歌暂时无法播放，请重试或切换下一首。';
  }
  async function play(i) {
    const run=++generation;
    const tracks=playlist();
    index=positions[side]=(i+tracks.length)%tracks.length;
    revealTrack();
    video.pause();
    playing=true;
    try {
      if (side==='b') {
        audio.src='assets/desktop/mixtape/'+tracks[index][1]+'.mp3';
        audio.loop=repeat;
        paint();
        await audio.play();
        return;
      }
      if (source) { source.onended=null; source.stop(); source.disconnect(); source=null; }
      if (!context) {
        context=new AudioContext();
        gain=context.createGain();
        gain.connect(context.destination);
        gain.gain.value=volume.value/100;
      }
      paint();
      const [buffer]=await Promise.all([arrange(tracks[index]),context.resume()]);
      if (run!==generation) return;
      source=context.createBufferSource();
      source.buffer=buffer;
      source.loop=repeat;
      source.connect(gain);
      source.onended=()=>{ if(run===generation) play(index+1); };
      source.start();
    } catch (error) {
      if (error.name!=='AbortError') failed(run);
    }
  }
  function toggle() {
    if (side==='b') {
      if (!audio.hasAttribute('src')) return play(index);
      if (!audio.paused) audio.pause();
      else {
        video.pause();
        const run=generation;
        audio.play().catch(error=>{if(error.name!=='AbortError') failed(run)});
      }
      return;
    }
    if (!context) return play(index);
    if (playing) context.suspend(); else {video.pause();context.resume();}
    playing=!playing;
    paint();
  }
  function flip(value) {
    if (side!==value) stop();
    side=value;
    index=positions[side];
    const songs=side==='b';
    document.querySelectorAll('[data-side]').forEach(b=>b.setAttribute('aria-pressed',String(side===b.dataset.side)));
    deck.dataset.tape=side;
    $('.sticker span').textContent=songs?'Ｂ':'Ａ';
    $('#tape-timeline').hidden=$('#tape-credit').hidden=!songs;
    $('#tunes').replaceChildren(...playlist().map(([title,style,duration],i)=>{
      const b=document.createElement('button');
      b.innerHTML='<span></span><strong></strong><small></small>';
      b.children[1].textContent=title;
      b.children[2].textContent=songs?clock(duration):style;
      b.onclick=()=>index===i?toggle():play(i);
      return b;
    }));
    $('#tunes').scrollTop=0;
    revealTrack();
    paint();
  }
  for(const event of ['play','pause','playing']) audio.addEventListener(event,()=>{
    if (side==='b' && audio.hasAttribute('src')) { playing=!audio.paused; paint(); }
  });
  audio.onended=()=>{if(side==='b' && audio.ended) play(index+1)};
  audio.onerror=()=>{if(side==='b' && audio.error && audio.hasAttribute('src')) failed(generation)};
  audio.onloadedmetadata=audio.ontimeupdate=progress;
  seek.oninput=()=>{if(audio.readyState) audio.currentTime=Number(seek.value)};
  document.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{if(side!==b.dataset.side)flip(b.dataset.side)});
  $('[data-toggle]').onclick=toggle;
  $('[data-prev]').onclick=()=>play(index-1);
  $('[data-next]').onclick=()=>play(index+1);
  $('[data-repeat]').onclick=e=>{
    repeat=!repeat;
    e.currentTarget.textContent=repeat?'单曲循环':'顺序循环';
    e.currentTarget.setAttribute('aria-pressed',String(repeat));
    audio.loop=repeat;
    if (source) source.loop=repeat;
  };
  volume.oninput=()=>{
    audio.volume=volume.value/100;
    if (context) gain.gain.setTargetAtTime(audio.volume,context.currentTime,.015);
    try {localStorage.setItem('lingji-volume',volume.value)} catch {}
  };
  $('#music').addEventListener('desktopclose',stop);
  video.addEventListener('play',stop);
  flip('b');
})();
