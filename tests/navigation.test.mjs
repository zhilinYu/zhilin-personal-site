import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const project = fileURLToPath(new URL('../', import.meta.url));
const sandbox = {module:{exports:{}}};
vm.runInNewContext(fs.readFileSync(path.join(project,'assets/navigation.js'),'utf8'), sandbox);
const {resolveHash} = sandbox.module.exports;
const pageAnchors = ['top','hero','cinema','lab','wallpaper','projects','library','play','research','articles','about','services','music'];
const result = (hash) => JSON.parse(JSON.stringify(resolveHash(hash,pageAnchors)));

test('valid page anchors, including home and the library, remain unchanged',()=>{
  for(const anchor of pageAnchors){
    assert.deepEqual(result(`#${anchor}`),{type:'anchor',id:anchor,hash:`#${anchor}`,replaceHash:false});
  }
});

test('unknown hashes fall back to the resource index',()=>{
  for(const hash of ['#latest','#mac-tools','#unknown-route']){
    assert.deepEqual(result(hash),{type:'fallback',id:'library',hash:'#library',replaceHash:true});
  }
});

test('homepage navigation matches the available creator sections',()=>{
  const template=fs.readFileSync(path.join(project,'templates/index.html'),'utf8');
  const nav=template.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)[0];
  assert.deepEqual([...nav.matchAll(/href="#([^"]+)"/g)].map(match=>match[1]),['top','cinema','lab','projects','library','play','research','articles','about']);
  for(const id of pageAnchors)assert.ok(template.includes(`id="${id}" data-page-anchor`));
  assert.match(template,/id="myPurchases"/);
  assert.doesNotMatch(template,/mailto:|github\.com\/zhilinYu/i);
  assert.match(template,/assets\/games\/2048\.html/);
  assert.match(template,/assets\/games\/tetris\.html/);
});

test('homepage uses the studio name and pixel desktop without exposing a full-resume entry',()=>{
  const template=fs.readFileSync(path.join(project,'templates/index.html'),'utf8');
  assert.match(template,/<h1>灵机派/);
  assert.match(template,/class="workspace"/);
  assert.doesNotMatch(template,/志林|Zhilin Yu|yuzhilinvip/i);
  assert.doesNotMatch(template,/resume\/index\.html|查看完整简历/);
});

test('homepage honors a theme passed back from a game when localStorage is unavailable',()=>{
  const template=fs.readFileSync(path.join(project,'templates/index.html'),'utf8');
  const bootstrap=template.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(bootstrap);
  const document={documentElement:{dataset:{theme:'tech'}}};
  vm.runInNewContext(bootstrap,{document,location:{search:'?theme=paper'},URLSearchParams,localStorage:{getItem(){throw new Error('blocked');}}});
  assert.equal(document.documentElement.dataset.theme,'paper');
});

test('homepage theme changes replace a stale game query and survive refresh',()=>{
  const template=fs.readFileSync(path.join(project,'templates/index.html'),'utf8');
  const bootstrap=template.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  const skin=fs.readFileSync(path.join(project,'assets/skin.js'),'utf8');
  let currentUrl=new URL('https://zhilin.club/index.html?source=game&theme=paper#library');
  const stored=new Map([['zhilin-site-theme','paper']]);

  function loadHome(){
    const select={value:'tech',listeners:{},addEventListener(type,callback){(this.listeners[type] ||= []).push(callback);}};
    const root={dataset:{theme:'tech'}};
    const meta={content:''};
    const document={
      documentElement:root,
      getElementById(id){return id==='site-data'?{textContent:'[]'}:null;},
      querySelector(selector){return selector==='meta[name="theme-color"]'?meta:null;},
      querySelectorAll(selector){return selector==='[data-page-anchor]'?[{id:'top'},{id:'hero'},{id:'library'}]:selector==='[data-theme-select]'?[select]:[];},
      addEventListener(){}
    };
    const location={get href(){return currentUrl.href;},get pathname(){return currentUrl.pathname;},get search(){return currentUrl.search;},get hash(){return currentUrl.hash;}};
    const history={replaceState(_state,_title,url){currentUrl=new URL(url,currentUrl);}};
    const window={ZhilinNavigation:{resolveHash(hash,anchors){const id=String(hash||'').replace(/^#/,'');return anchors.includes(id)?{type:'anchor',id,hash:`#${id}`,replaceHash:false}:{type:'fallback',id:'library',hash:'#library',replaceHash:!!id};}}};
    const context={document,window,location,history,URL,URLSearchParams,localStorage:{getItem:key=>stored.get(key)||null,setItem:(key,value)=>stored.set(key,value)},matchMedia:()=>({matches:true}),addEventListener(){}};
    vm.runInNewContext(bootstrap,context);
    vm.runInNewContext(skin,context);
    return {root,select};
  }

  const home=loadHome();
  assert.equal(home.root.dataset.theme,'paper');
  home.select.value='fresh';
  home.select.listeners.change[0]();
  assert.equal(home.root.dataset.theme,'fresh');
  assert.equal(currentUrl.searchParams.get('theme'),'fresh');
  assert.equal(currentUrl.searchParams.get('source'),'game');
  assert.equal(currentUrl.hash,'#library');
  assert.equal(loadHome().root.dataset.theme,'fresh');
});

test('standalone games remain reachable and keep their return-home and theme handoff',()=>{
  for(const filename of ['2048.html','tetris.html']){
    const page=fs.readFileSync(path.join(project,'assets/games',filename),'utf8');
    assert.match(page,/<a href="\.\.\/\.\.\/index\.html" data-theme-handoff>← 返回首页<\/a>/);
  }
  const template=fs.readFileSync(path.join(project,'templates/index.html'),'utf8');
  assert.match(template,/assets\/games\/2048\.html/);
  assert.match(template,/assets\/games\/tetris\.html/);
  const theme=fs.readFileSync(path.join(project,'assets/games/theme.js'),'utf8');
  assert.match(theme,/zhilin-site-theme/);
  assert.match(theme,/data-theme-handoff/);
  assert.match(theme,/searchParams\.set\("theme", value\)/);
});

test('resource shortcuts clear search and select the requested category',()=>{
  const listeners = {};
  const cards = ['prompt','skill','prompt'].map(group=>({dataset:{group,search:''},hidden:false}));
  const filters = ['all','prompt','skill'].map(value=>({dataset:{filterValue:value},setAttribute(name,val){this[name]=val;},addEventListener(){}}));
  const links = ['prompt','skill'].map(value=>({dataset:{filterLink:value},addEventListener(_type,fn){this.click=fn;}}));
  const search = {value:'old search',addEventListener(){}};
  const result = {textContent:''};
  const location = {href:'https://zhilin.club/',pathname:'/',search:'',hash:''};
  const document={
    documentElement:{dataset:{theme:'tech'}},
    getElementById(id){return ({'site-data':{textContent:'[]'},'result-line':result})[id]||null;},
    querySelector(selector){return selector==='[data-search-input]'?search:null;},
    querySelectorAll(selector){return ({'[data-page-anchor]':[{id:'library'}],'[data-resource-card]':cards,'[data-filter-value]':filters,'[data-filter-link]':links})[selector]||[];},
    addEventListener(){}
  };
  const context={document,window:{ZhilinNavigation:{resolveHash}},location,history:{replaceState(){}},URL,URLSearchParams,localStorage:{getItem(){return null;}},matchMedia:()=>({matches:true}),addEventListener(type,fn){(listeners[type] ||= []).push(fn);}};
  vm.runInNewContext(fs.readFileSync(path.join(project,'assets/skin.js'),'utf8'),context);
  links[0].click();
  assert.equal(search.value,'');
  assert.deepEqual(cards.map(card=>card.hidden),[false,true,false]);
  assert.equal(filters[1]['aria-pressed'],'true');assert.equal(result.textContent,'显示 2 项');
  links[1].click();
  assert.deepEqual(cards.map(card=>card.hidden),[true,false,true]);
  assert.equal(filters[2]['aria-pressed'],'true');assert.equal(result.textContent,'显示 1 项');
});

test('resource topic and search filters combine, while navigation clears the previous topic',()=>{
  const cards=[
    {dataset:{group:'prompt',topic:'stock',search:'趋势龙头'},hidden:false},
    {dataset:{group:'prompt',topic:'creation',search:'漫剧分镜'},hidden:false},
    {dataset:{group:'skill',topic:'stock',search:'A 股投研'},hidden:false},
  ];
  const makeButton=(key,value)=>({dataset:{[key]:value},setAttribute(name,val){this[name]=val;},addEventListener(_type,fn){this.click=fn;}});
  const filters=['all','prompt','skill'].map(value=>makeButton('filterValue',value));
  const topics=['all','stock','creation'].map(value=>makeButton('topicValue',value));
  const link=makeButton('filterLink','skill');
  const search={value:'',addEventListener(_type,fn){this.input=fn;}};
  const result={textContent:''};
  const document={documentElement:{dataset:{theme:'graphite'}},getElementById(id){return ({'site-data':{textContent:'[]'},'result-line':result})[id]||null;},querySelector(selector){return selector==='[data-search-input]'?search:null;},querySelectorAll(selector){return ({'[data-page-anchor]':[{id:'library'}],'[data-resource-card]':cards,'[data-filter-value]':filters,'[data-topic-value]':topics,'[data-filter-link]':[link]})[selector]||[];},addEventListener(){}};
  const location={href:'https://zhilin.club/',pathname:'/',search:'',hash:''};
  vm.runInNewContext(fs.readFileSync(path.join(project,'assets/skin.js'),'utf8'),{document,window:{ZhilinNavigation:{resolveHash}},location,history:{replaceState(){}},URL,URLSearchParams,localStorage:{getItem(){return null;}},matchMedia:()=>({matches:true}),addEventListener(){}});
  filters[1].click(); topics[1].click();
  assert.deepEqual(cards.map(card=>card.hidden),[false,true,true]);
  search.value='不存在';search.input();assert.equal(result.textContent,'显示 0 项');
  search.value='趋势';search.input();assert.equal(result.textContent,'显示 1 项');
  link.click();assert.equal(search.value,'');assert.equal(topics[0]['aria-pressed'],'true');
  assert.deepEqual(cards.map(card=>card.hidden),[true,true,false]);
});

test('new visitors start in paper while a saved choice is preserved',()=>{
  const template=fs.readFileSync(path.join(project,'templates/index.html'),'utf8');
  assert.match(template,/<html lang="zh-CN" data-theme="paper">/);
  const bootstrap=template.match(/<script>([\s\S]*?)<\/script>/)[1];
  for(const [saved,expected] of [[null,'paper'],['graphite','graphite']]){
    const document={documentElement:{dataset:{theme:'paper'}}};
    vm.runInNewContext(bootstrap,{document,location:{search:''},URLSearchParams,localStorage:{getItem(){return saved;}}});
    assert.equal(document.documentElement.dataset.theme,expected);
  }
});
