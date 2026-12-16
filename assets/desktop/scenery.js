// Low-resolution landscape renderer shared by the desktop and the pixel studio.
(() => {
  const palettes = {
    lake: ['#141644','#4d48ac','#ff9da4','#ffe8a9','#7761af','#504392','#2d326f','#171c46','#0e1436','#6465c0','#222667'],
    ocean: ['#4758cd','#fd858d','#ffe7a9','#fffac8','#e9919c','#c8668d','#764887','#412c67','#261c4b','#fc9988','#614da4'],
    alpine: ['#397ec6','#8de5e7','#fff3c3','#fffde7','#80bfd9','#5092ae','#257384','#134656','#123345','#89d5ca','#1c869b']
  };
  function paint(canvas, theme, seed=123) {
    const ctx=canvas.getContext('2d'), W=480, H=270;
    const [sky,mid,haze,sun,far,hill,near,shadow,ink,water,deep]=palettes[theme];
    const night=theme==='lake', sea=theme==='ocean', alpine=theme==='alpine';
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const rand=n=>Math.floor(random()*n);
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))};
    const disk=(x,y,r,c,aspect=1)=>{
      for(let dy=-r;dy<=r;dy++){
        const dx=Math.floor(Math.sqrt(r*r-dy*dy)*aspect);
        rect(x-dx,y+dy,dx*2+1,1,c);
      }
    };
    const bands=(y1,y2,c1,c2)=>{
      const grad=ctx.createLinearGradient(0,y1,0,y2);
      grad.addColorStop(0,c1);grad.addColorStop(1,c2);
      rect(0,y1,W,y2-y1,grad);
    };
    const horizon=sea?154:164, sx=sea?310:365+rand(28), sy=sea?119:47+rand(26);
    bands(0,98,sky,mid);bands(98,horizon,mid,haze);
    if(night){
      for(let i=0;i<630;i++){
        const x=rand(W),y=rand(112);
        rect(x,y,1,1,i%4?'#e7caff73':'#fff6ee');
        if(i%24===0){rect(x-1,y,3,1,'#fff8daba');rect(x,y-1,1,3,'#fff8daba')}
      }
      for(let i=0;i<3;i++){
        let x=10+rand(450),y=27+rand(54);
        for(let j=0;j<22;j++)rect(x+j,y-j/2,2,1,j<3?'#fffbdd':'#e8e1ff50');
      }
    }
    const r=sea?29:17;
    for(let i=4;i>0;i--)disk(sx,sy,r+i*5,'#fff19c13');
    disk(sx,sy,r,sun);
    if(night)for(let i=0;i<15;i++)disk(sx-8+rand(20),sy-8+rand(18),rand(3),'#f3be7977');
    for(let i=0;i<25;i++){
      const x=rand(W+64)-55, y=sea?21+rand(119):71+rand(52);
      const w=15+rand(58), h=2+rand(7);
      for(let j=0;j<7;j++)disk(x+rand(w),y-rand(4),1+rand(h),night?'#8773d2':sea?'#ffb09a':'#ddf6ec',2.4);
      rect(x-12,y,w+24,3,haze);rect(x+rand(30),y+5,w/2,1,sun);
    }
    function pine(x,y,h,c) {
      rect(x-1,y-h,2,h,c);
      for(let j=3;j<h*.85;j++){
        const n=(j*.22)*(1-.36*((j%8)/8))+rand(2);
        rect(x-n,y-h+j,n*2,1,c);
      }
    }
    for(let k=0;k<3;k++){
      const shift=rand(200),c=[far,hill,near][k];
      let variation=0;
      for(let x=0;x<W;x++){
        variation=.87*variation+random()*2-1;
        const wave=Math.sin((x+shift)*.039)+.55*Math.sin(x*.105+shift)+.4*Math.sin(x*.21);
        const level=sea?144+8*k+wave*4:night?115+17*k+wave*8:97+k*23+wave*(k?9:17);
        const top=Math.min(horizon,Math.floor(level+variation+Math.sin(x*.015)*10));
        rect(x,top,1,horizon-top,c);
        if(alpine&&!k&&top<91)rect(x,top,1,Math.max(1,(91-top)*.42+Math.sin(x*.23)*4+rand(3)),'#fff7da');
        if(k===2&&!sea&&x%2===0)pine(x,top+4,5+rand(12),c);
      }
    }
    bands(horizon,H,water,deep);
    for(let y=horizon;y<H;y++){
      const d=y-horizon;
      ctx.globalAlpha=.42*(1-d/112);
      ctx.drawImage(canvas,0,horizon-1-d,W,1,rand(8)-4,y,W,1);
      ctx.globalAlpha=1;
      for(let j=0;j<12;j++)rect(rand(W),y,1+rand(16),1,j%3?water+'85':haze+'64');
      if(rand(6))rect(sx-3+rand(d*.48+8)-d*.24,y,1+rand(18),1,rand(3)?sun:'#fffbe863');
    }
    if(sea){
      const x=390+rand(13);
      for(let i=0;i<180;i++)rect(W-i,126+i*.28+Math.sin(i*.14)*3+rand(5),1,62-i*.29,shadow);
      for(let j=0;j<68;j++){
        let w=7+Math.floor(j/15);
        rect(x-w,79+j,w*2+1,1,ink);
        rect(x-w+1,79+j,w+6,1,Math.floor(j/14)%2?'#e65861':'#ffedce');
      }
      rect(x-11,73,23,7,ink);rect(x-7,61,15,12,shadow);rect(x-6,62,10,10,sun);rect(x-2,62,1,10,shadow);
      for(let j=0;j<9;j++)rect(x-j,52+j,1+j*2,1,ink);
      rect(x,44,1,11,ink);
      for(let i=0;i<8;i++)rect(x-1,88+8*i,3,4,shadow);
      for(let i=0;i<8;i++){
        let a=260+rand(94),b=62+rand(37);
        rect(a,b,3,1,shadow);rect(a+3,b+1,2,1,shadow);rect(a+5,b-1,3,1,shadow);
      }
    } else {
      for(let i=0;i<148;i++){
        const y=138+Math.floor(i*.35+Math.sin(i*.11)*3);
        rect(W-i,y,1,191-y,shadow);
        if(i%6===0)pine(W-i,y+2,9+rand(39)*(1-i/155),shadow);
      }
      const x=342+rand(25);
      rect(x,151,34,17,ink);rect(x+21,133,4,17,ink);
      for(let i=0;i<16;i++)rect(x+16-i*1.35,136+i,2+i*2.7,1,night?'#321f50':'#af434b');
      for(let i=0;i<3;i++){rect(x+4+i*10,155,6,7,sun);rect(x+6+i*10,155,1,7,shadow)}
      for(let i=0;i<8;i++)disk(x+23-i*2,129-i*3,1+rand(3),'#ffded563',1.5);
      for(let i=0;i<28;i++)rect(x+rand(19),190+rand(24),rand(8),1,sun+'a3');
    }
    for(let x=0;x<W;x++){
      const y=H-51+Math.round(55*Math.sin(Math.PI*x/W)+5*Math.sin(.074*x)+rand(3));
      rect(x,y,1,H-y,ink);
      if(!sea&&x%13===0&&(x<78||x>422))pine(x,y+5,16+rand(91),ink);
      if(x<80||x>399){
        let h=rand(13);
        rect(x,y-h,1,h,ink);
        if(rand(4)===1)rect(x-1,y-h,3,2,rand(2)?sun:'#ff928a');
      }
    }
  }
  window.paintLandscape=paint;
})();
