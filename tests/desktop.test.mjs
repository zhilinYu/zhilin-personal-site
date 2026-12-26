import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createPreview} from '../tools/preview.mjs';

const root = new URL('../',import.meta.url);
const page = readFileSync(new URL('index.html',root),'utf8');
const items = JSON.parse(page.match(/<script id="site-data" type="application\/json">(.+?)<\/script>/)[1]);

test('desktop entry points open unique windows in the actual build',()=>{
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,ids.length);
  const windows = new Set([...page.matchAll(/<section class="window[^"]*" id="([^"]+)"/g)].map(m=>m[1]));
  const shortcuts = [...page.matchAll(/class="app" data-app="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(shortcuts,['cinema','lab','research','play','projects','library','articles','spark']);
  for(const [,id] of page.matchAll(/data-app="([^"]+)"/g)) assert.ok(windows.has(id),id);
  for(const [,icon] of page.matchAll(/data-icon="([^"]+)"/g)) assert.ok(ids.includes('px-'+icon),icon);
  assert.match(page,/灵机派 OS/);
  assert.doesNotMatch(page.replace(/https:\/\/zhilin\.club/g,''),/志林|zhilin|163\.com|lingjipai-four|mailto:/i);
  for(const [,ref] of page.matchAll(/(?:src|href)="(assets\/[^?#"]+)/g)) {
    assert.ok(existsSync(new URL(ref,root)),ref);
  }
});

test('published entries and the local worksheet are reachable without exposing unpublished sources',()=>{
  assert.ok(items.length>0);
  for(const item of items){
    assert.equal(item.enabled,true);
    assert.ok(page.includes('data-open="'+item.id+'"'),item.id);
  }
  for(const [,view] of page.matchAll(/data-view="([a-z]+)"/g))assert.ok(page.includes('data-tab="'+view+'"'),view);
  assert.match(page,/class="worksheet"[\s\S]*data-export/);
  assert.match(page,/id="myPurchases"/);
});

test('the standalone preview serves desktop assets and keeps real checkout unavailable',async t=>{
  const server=createPreview();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>server.close());
  const origin='http://127.0.0.1:'+server.address().port;
  assert.deepEqual(await (await fetch(origin+'/api/shop/status')).json(),{available:false});
  for(const [file,mime] of [['desk.webp','image/webp'],['flower.svg','image/svg+xml'],['os.js','text/javascript']]){
    const res=await fetch(origin+'/assets/desktop/'+file,{method:'HEAD'});
    assert.equal(res.status,200);
    assert.equal(res.headers.get('content-type').split(';')[0],mime);
  }
  assert.equal((await fetch(origin+'/lingjipai-os.zip')).status,404);
  assert.equal((await fetch(origin+'/api/shop/orders',{method:'POST'})).status,405);
});


test('the desktop shows Chengdu and keeps the contact QR separate from checkout',()=>{
  assert.match(page,/中国 · 成都/);
  assert.doesNotMatch(page,/山城|重庆/);
  assert.match(page,/class="footnote"[\s\S]*?data-wechat/);
  const contact=page.match(/<dialog id="wechat"[\s\S]*?<\/dialog>/)[0];
  assert.match(contact,/src="assets\/desktop\/wechat.png"/);
  assert.match(contact,/href="assets\/desktop\/wechat.png" download=/);
  assert.doesNotMatch(contact,/checkout|付款/);
  assert.equal(readFileSync(new URL('assets/desktop/wechat.png',root)).subarray(1,4).toString(),'PNG');
});

test('radio plays the full local CC0 collection without an external player',()=>{
  assert.match(page,/class="music" data-app="music"/);
  assert.match(page,/id="music" data-page-anchor/);
  assert.match(page,/<audio id="mixtape" preload="none"><\/audio>/);
  const radio=readFileSync(new URL('assets/desktop/music.js',root),'utf8');
  assert.doesNotMatch(radio,/https?:\/\/|iframe/);
  const tracks=JSON.parse(radio.match(/const retro = (\[[\s\S]*?\]);/)[1]);
  assert.equal(new Set(tracks.map(track=>track[1])).size,tracks.length);
  assert.equal(tracks.length,13);
  const credits=readFileSync(new URL('assets/desktop/mixtape/CREDITS.txt',root),'utf8');
  assert.match(credits,/CC0 1.0/);
  for(const [,slug,seconds] of tracks){
    assert.ok(credits.includes(slug+'.mp3'));
    assert.ok(seconds>120);
    const bytes=readFileSync(new URL('assets/desktop/mixtape/'+slug+'.mp3',root)).length;
    assert.ok(Math.abs(bytes/20000-seconds)<2,slug);
  }
  assert.match(radio,/addEventListener\('desktopclose',stop\)/);
});

test('stock resources have one home and legacy purchase identifiers are preserved',()=>{
  const research=page.split('id="research"')[1].split('</section>')[0];
  const library=page.split('id="library"')[1].split('</section>')[0];
  for (const id of ['quant-risk','trend-leader','hot-money','countertrend','limit-up-pullback','v6-lite','ashare-local']){
    assert.ok(research.includes('data-open="'+id+'"'),id);
    assert.ok(!library.includes('data-open="'+id+'"'),id);
  }
  assert.match(research,/aria-pressed="true" data-view="tools"/);
  assert.match(research,/data-view="compare">观澜/);
  assert.match(research,/id="stock-evidence"/);
  const catalog=JSON.parse(page.match(/<script id="shop-catalog" type="application\/json">(.+?)<\/script>/)[1]);
  for (const sku of ['quant-risk','research-bundle'])assert.equal(catalog.find(x=>x.sku===sku).sellable,false);
  assert.match(readFileSync(new URL('assets/checkout.js',root),'utf8'),/zhilin\.purchases\.v1/);
});
