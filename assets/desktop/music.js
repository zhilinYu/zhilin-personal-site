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
  // Store catalog identifiers only. The platform handles availability, playback and sign-in.
  const oldies = [
    ['有何不可','许嵩',1071359781],
    ['客官不可以','徐良 / 小凌',6798611763],
    ['不分手的恋爱','汪苏泷',6774649956],
    ['素颜','许嵩 / 何曼婷',933793690],
    ['坏女孩','徐良 / 小凌',6774679028],
    ['小星星','汪苏泷',6774683142],
    ['玫瑰花的葬礼','许嵩',933841971],
    ['灰色头像','许嵩',1071376652],
    ['埋葬冬天','汪苏泷 / 阿悄',6774683145],
    ['断桥残雪','许嵩',933841963],
    ['清明雨上','许嵩',1071359775],
    ['犯贱','徐良 / 阿悄',6798611754]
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

  const deck = $('#deck'), player = $('#retro-player'), link = $('#retro a');
  const video = $('#cinema video'), volume = $('#music input'), label = $('.music span');
  let side='a', index=0, classic=-1, repeat=false;
  let context, gain, source, generation=0, playing=false;
  try { volume.value = localStorage.getItem('lingji-volume') ?? 55; } catch {}
  function paint() {
    const track = tunes[index];
    $('#song-name').textContent = track[0];
    $('#style-name').textContent = track[1]+' / '+track[2]+' BPM';
    $('[data-toggle]').textContent = playing ? 'Ⅱ 暂停' : '▶ 播放';
    deck.classList.toggle('running',playing);
    label.textContent = playing ? track[0] : classic>=0 ? '怀旧歌单' : '随身听';
    $('.music').classList.toggle('on',playing || classic>=0);
    $('.music').setAttribute('aria-label','打开灵机随身听'+(playing?'，正在播放'+track[0]:''));
    $('#music-status').textContent = side==='a'?'最小化后继续播放 · 关闭随身听停止播放':'';
    $('#tunes').querySelectorAll('button').forEach((b,i)=>{
      const chosen = i===(side==='a'?index:classic);
      b.setAttribute('aria-pressed',String(chosen));
      b.firstElementChild.textContent = chosen?'♫':String(i+1).padStart(2,'0');
    });
  }
  function stop() {
    generation++;
    if (source) { source.onended=null; source.stop(); source.disconnect(); source=null; }
    if (context) { context.close(); context=null; }
    playing=false;
    if (classic>=0) {
      classic=-1;
      player.textContent='♫　选首歌，回到那年放学后';
      link.hidden=true;
      link.removeAttribute('href');
    }
    paint();
  }
  async function play(i) {
    const run = ++generation;
    index = (i+tunes.length)%tunes.length;
    video.pause();
    if (source) { source.onended=null; source.stop(); source.disconnect(); source=null; }
    try {
      if (!context) {
        context = new AudioContext();
        gain = context.createGain();
        gain.connect(context.destination);
        gain.gain.value=volume.value/100;
      }
      playing=true;
      paint();
      const [buffer] = await Promise.all([arrange(tunes[index]),context.resume()]);
      if (run!==generation) return;
      source=context.createBufferSource();
      source.buffer=buffer;
      source.loop=repeat;
      source.connect(gain);
      source.onended=()=>{ if(run===generation) play(index+1); };
      source.start();
    } catch {
      if (run!==generation) return;
      stop();
      $('#music-status').textContent='浏览器未能播放，请重新点播放或换个浏览器。';
    }
  }
  function toggle() {
    if (!context) return play(index);
    if (playing) context.suspend(); else { video.pause(); context.resume(); }
    playing=!playing;
    paint();
  }
  function listen(i) {
    video.pause();
    classic=i;
    const [title,artist,id]=oldies[i];
    const frame=document.createElement('iframe');
    frame.title=title+' · '+artist+' · Apple Music 官方播放器';
    frame.allow='autoplay; encrypted-media';
    frame.src='https://embed.music.apple.com/cn/song/'+id;
    link.href='https://music.apple.com/cn/song/'+id;
    link.hidden=false;
    player.replaceChildren(frame);
    paint();
    $('#music .pane').scrollTop=0;
  }
  function flip(value) {
    if (side!==value) stop();
    side=value;
    $('#music').querySelectorAll('[data-side]').forEach(button=>{
      button.setAttribute('aria-pressed',String(side===button.dataset.side));
    });
    const local = side==='a';
    deck.hidden=!local;
    $('#retro').hidden=local;
    $('#tunes').replaceChildren(...(local?tunes:oldies).map(([title,by],i)=>{
      const b=document.createElement('button');
      b.innerHTML='<span></span><strong></strong><small></small>';
      b.children[1].textContent=title;
      b.children[2].textContent=by;
      b.onclick=()=>local?(index===i?toggle():play(i)):listen(i);
      return b;
    }));
    paint();
  }
  document.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{if(side!==b.dataset.side)flip(b.dataset.side)});
  $('[data-toggle]').onclick=toggle;
  $('[data-prev]').onclick=()=>play(index-1);
  $('[data-next]').onclick=()=>play(index+1);
  $('[data-repeat]').onclick=e=>{
    repeat=!repeat;
    e.currentTarget.textContent=repeat?'单曲循环':'顺序循环';
    e.currentTarget.setAttribute('aria-pressed',String(repeat));
    if (source) source.loop=repeat;
  };
  volume.oninput=()=>{
    if (context) gain.gain.setTargetAtTime(volume.value/100,context.currentTime,.015);
    try {localStorage.setItem('lingji-volume',volume.value)} catch {}
  };
  $('#music').addEventListener('desktopclose',stop);
  video.addEventListener('play',stop);
  flip('a');
})();
