import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import vm from 'node:vm';
import {createPreview} from '../tools/preview.mjs';

const file=path=>new URL('../'+path,import.meta.url);
const read=path=>readFileSync(file(path),'utf8');
const page=read('index.html');
const desktop={window:{}};
for (const name of ['ontology','scenes','backtests']) {
  vm.runInNewContext(read('assets/desktop/'+name+'.js'),desktop);
}

test('homepage exposes the three flagship apps with reviewed public material',()=>{
  assert.ok(page.includes('一些灵感，在这里变成作品。'));
  for(const title of ['灵机影院','灵机实验室','股票研究'])assert.ok(page.includes('data-title="'+title+'"'));
  assert.doesNotMatch(page+JSON.stringify(desktop.window),/苏晚|志林|\/Users\/|localhost:18619/);
  for(const item of ['desk-menu','calendar','wall-file','window-menu','snap-preview'])assert.ok(page.includes('id="'+item+'"'));
});

test('film credits, local posters and MP4 seeking work together',async t=>{
  const server=createPreview();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>server.close());
  for (const id of ['paranaltimelapse','eso1706e','eso1907d']){
    const stem='assets/desktop/films/'+id;
    const url='http://127.0.0.1:'+server.address().port+'/'+stem+'.mp4';
    assert.ok(page.includes('https://www.eso.org/public/videos/'+id+'/'));
    assert.ok(statSync(file(stem+'.jpg')).size>1000);
    const size=statSync(file(stem+'.mp4')).size;
    const head=await fetch(url,{method:'HEAD'});
    assert.equal(head.headers.get('content-type'),'video/mp4');
    assert.equal(head.headers.get('content-length'),String(size));
    const get=range=>fetch(url,{headers:{Range:'bytes='+range}});
    const start=await get('4-7');
    assert.equal(start.status,206);assert.equal(await start.text(),'ftyp');
    const end=await get('-5');
    assert.equal(end.headers.get('content-range'),`bytes ${size-5}-${size-1}/${size}`);
    assert.equal((await end.arrayBuffer()).byteLength,5);
    assert.equal((await get(size+'-')).status,416);
  }
});

test('evidence arriving late cannot affect earlier decisions',()=>{
  const {physical,drama,stocks}=desktop.window.LingjiScenes;
  const {validate,evaluate}=desktop.Ontology;
  for(const model of [physical,drama,stocks])assert.equal(validate(model).length,0);
  const decide=(m,at)=>Array.from(evaluate(m,m.focus,m.role,m.asOf.slice(0,11)+at+':00+08:00'),a=>a.allowed);
  assert.deepEqual(decide(physical,'09:30'),[false]);
  assert.deepEqual(decide(physical,'09:32'),[true]);
  assert.deepEqual(decide(stocks,'14:00'),[false,false]);
  assert.deepEqual(decide(stocks,'15:05'),[false,true]);
  assert.deepEqual(decide(stocks,'15:32'),[true,true]);
  const fixed=structuredClone(drama);
  fixed.facts.find(f=>f.id==='d08').value=true;
  assert.deepEqual(decide(drama,'14:00'),[false,false]);
  assert.deepEqual(decide(fixed,'14:00'),[true,false]);
});

test('historical series use independent starting capital and complete trade dates',()=>{
  for(const days of [100,250]){
    const rows=desktop.window.GuanlanSeries[days];
    assert.equal(rows.length,days+1);
    assert.ok(rows[0].slice(2).every(n=>n===100000));
    assert.ok(rows.every((row,i)=>row.length===8 && (!i||row[0]>rows[i-1][0]) && row.slice(1).every(n=>Number.isFinite(n)&&n>0)));
    assert.equal(rows.at(-1)[0],'2026-12-16');
    assert.equal(rows.at(-1)[3],days===100?100037.62:71977.3);
  }
});

test('embedded games use exactly the four local games and a branded static gallery',()=>{
  const games=JSON.parse(read('assets/ai-games/static-data/games.json'));
  const slugs=games.filter(g=>g.mode==='builtin').map(g=>g.slug).sort();
  assert.deepEqual([...page.matchAll(/data-slug="([^"]+)"/g)].map(m=>m[1]).sort(),slugs);
  assert.equal(slugs.length,4);
  const index=read('assets/ai-games/index.html');
  assert.match(index,/embedded\.js/);
  for(const [,src] of index.matchAll(/src="\.\/(.+?\.js)"/g)){
    assert.doesNotMatch(read('assets/ai-games/'+src),/志林|苏晚/);
  }
});

test('cinema separates Showcase streams from local astronomy clips',()=>{
  assert.match(page,/data-season="astra" aria-pressed="true"/);
  assert.match(page,/data-season="eso"/);
  const source=read('assets/desktop/features.js');
  for(const id of ['two-taps','after-the-rain','the-little-door','strata','vesper-house']){
    assert.ok(source.includes("['"+id+"'"));
    assert.ok(statSync(file('assets/desktop/astra/'+id+'.jpg')).size>1000);
  }
  assert.ok(source.includes('https://cdn.openai.com/devhub/showcase/'));
  assert.ok(source.includes('https://developers.openai.com/showcase/'));
});

test('Astra games have local entrypoints, cover images, authors and licenses',()=>{
  const base='assets/desktop/astra/';
  const games=[...page.matchAll(/data-astra="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(games.sort(),['boba-soda','mothloom','ropebound','snow-rush','youyuan']);
  const compiled=read(base+'arcade.js');
  for(const game of games){
    assert.ok(statSync(file(base+game+'.jpg')).size>1000);
    if(game!=='youyuan')assert.ok(compiled.includes(game));
  }
  for(const html of ['youyuan.html','play.html']){
    const source=read(base+html);
    assert.match(source,/src="session\.js"/);
    for(const [,local] of source.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css))"/g)){
      assert.ok(statSync(file(base+local)).size>0);
    }
  }
  const licenses=read(base+'LICENSES.txt');
  assert.match(licenses,/Copyright \(c\) 2026 JerryLiu369/);
  assert.match(licenses,/Copyright \(c\) 2026 Yihan Zhu/);
});
