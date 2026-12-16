(() => {
  'use strict';
  const $=s=>document.querySelector(s);
  const strategy=$('#strategy'), slider=$('#day'),chart=$('#curves');
  const names=['调整后','原方法','沪深 300'];
  const periods=[...document.querySelectorAll('[data-period]')];
  const amount=n=>n.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  let days=100,rows,series;
  function drawdown(values){
    let high=values[0],loss=0;
    for(const v of values){high=Math.max(high,v);loss=Math.max(loss,1-v/high)}
    return (100*loss).toFixed(2)+'%';
  }
  function readDay(){
    const day=Number(slider.value);
    $('.series-values').innerHTML=series.map((line,i)=>`<div class="line-${i}"><small>${names[i]}</small><b>${amount(line[day])}</b></div>`).join('');
    $('#curves .pointer').setAttribute('transform','translate('+day*660/days+',0)');
    $('.readout output').textContent=rows[day][0]+' · '+(day?'第 '+day+' 日':'起点');
    slider.setAttribute('aria-valuetext',rows[day][0]+' 调整后 '+amount(series[0][day])+' 元');
  }
  function plot(){
    rows=window.GuanlanSeries[days];
    const index=strategy.selectedIndex*2+2;
    series=[rows.map(row=>row[index+1]),rows.map(row=>row[index]),rows.map(row=>100000*row[1]/rows[0][1])];
    const low=Math.min(...series.flat()), high=Math.max(...series.flat());
    const y=v=>5+(high-v)/(high-low)*144;
    const base=y(100000);
    const lines=series.map((line,i)=>{
      const points=line.map((v,j)=>(j*660/days).toFixed(2)+','+y(v).toFixed(2)).join(' ');
      return `<polyline class="line-${i}" points="${points}" vector-effect="non-scaling-stroke"/>`;
    });
    chart.innerHTML=`<path d="M0 ${base}H660" stroke="currentColor" opacity=".4" stroke-dasharray="4 4"/>${lines.reverse().join('')}<path class="pointer" d="M0 0V154" stroke="currentColor" stroke-width="3" opacity=".6"/>`;
    slider.max=days;slider.value=days;readDay();
    $('#period').textContent=rows[0][0]+' 至 '+rows.at(-1)[0]+' 收盘 · 各 10 万元起算';
    const change=series[0].at(-1)-100000;
    $('#comparison').textContent='调整后期末'+(change<0?'亏损':'盈利')+' '+amount(Math.abs(change))+' 元，最大回撤 '+drawdown(series[0])+'。原方法最大回撤 '+drawdown(series[1])+'。';
    periods.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.period===days)));
  }
  strategy.onchange=plot;
  periods.forEach(b=>b.onclick=()=>{days=+b.dataset.period;plot()});
  slider.oninput=readDay;
  function seek(e){
    const box=chart.getBoundingClientRect();
    slider.value=Math.round((e.clientX-box.left)*days/box.width);readDay();
  }
  chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);seek(e)};
  chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))seek(e)};
  $('[data-end]').onclick=()=>{slider.value=days;readDay()};
  plot();

  // Only the requested code goes to the quote provider. Favorites stay on this device.
  const form=$('.watch form'),field=$('.watch input'),result=$('#lookup'),favorites=$('#favorites');
  const valid=code=>/^[036]\d{5}$/.test(code);
  const listKey='lingji.watch';
  let saved=[], request;
  try{
    const raw=JSON.parse(localStorage.getItem(listKey));
    if(Array.isArray(raw))saved=raw.filter(x=>x&&valid(x.code)&&typeof x.name==='string');
  }catch{}
  function button(text,click){
    const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=click;return b;
  }
  function render(){
    favorites.replaceChildren('本机自选');
    if(!saved.length)favorites.append(' · 查询后可以添加');
    saved.forEach(({code,name})=>{
      const item=document.createElement('span');
      const remove=button('×',()=>{saved=saved.filter(x=>x.code!==code);store()});
      remove.setAttribute('aria-label','移除'+name);
      item.append(button(name+' '+code,()=>{field.value=code;lookup(code)}),remove);
      favorites.append(item);
    });
  }
  function store(){
    render();
    result.querySelector('button')?.remove();
    try{localStorage.setItem(listKey,JSON.stringify(saved))}
    catch{result.append(' 浏览器未允许保存，仅本次有效。')}
  }
  async function lookup(code){
    if(!valid(code))return;
    request?.abort();
    const controller=request=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),9000);
    const {endpoint,parseQuotes,formatPrice,formatPercent}=window.LingjiQuotes;
    result.textContent='查询中…';
    try{
      const symbol=(code[0]==='6'?'sh':'sz')+code;
      const response=await fetch(endpoint+symbol,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      if(!response.ok)throw Error('offline');
      const data=new TextDecoder('gb18030').decode(await response.arrayBuffer());
      if(controller!==request)return;
      const quote=parseQuotes(data)[symbol], fields=data.split('~');
      if(!quote?.stamp||fields[2]!==code||!fields[1]||!Number(fields[4]))throw Error('missing');
      const date=quote.stamp.replace(/^(....)(..)(..)(..)(..)(..)$/,'$1-$2-$3 $4:$5');
      const name=fields[1];
      result.textContent=`${name} · ${formatPrice(quote.price)}  ${formatPercent(quote.percent)} · ${date} `;
      if(!saved.some(x=>x.code===code))result.append(button('＋ 自选',()=>{saved.push({code,name});store()}));
    }catch{
      if(controller===request)result.textContent='未取得有效行情，请检查代码或稍后重试。';
    }finally{clearTimeout(timeout)}
  }
  form.onsubmit=e=>{e.preventDefault();lookup(field.value)};
  render();
})();
