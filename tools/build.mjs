import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import MarkdownIt from 'markdown-it';
import {SHOP_CATALOG,displayPrice,paymentSku} from './shop-catalog.mjs';
import {versionStaticAssets} from './asset-versions.mjs';
import {buildJsonLd,buildLlmsTxt,buildNoScriptContent,buildRobotsTxt,buildSitemapXml,buildStudyOffers} from './seo.mjs';

export const ROOT=fileURLToPath(new URL('../',import.meta.url));
const collections={articles:['article'],prompts:['open-prompt','paid-prompt','link-prompt'],skills:['skill','local-skill']};
const textFields=['title','desc','tag','body','prompt','source','license','price','version','image','url','licenseUrl','attachment','date','sku'];
const publicServices=new Set(['investment-agent-remote','one-on-one','workflow-building']);
const md=new MarkdownIt({html:false,linkify:false,breaks:true});
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readJSON=p=>JSON.parse(fs.readFileSync(p,'utf8'));
function asset(root,value,label,extensions,limit) {
  if(!value)return;
  if(/%(?:2f|5c)/i.test(value))throw Error(`${label}路径无效`);
  let relative;try{relative=decodeURIComponent(value).replace(/^\//,'');}catch{throw Error(`${label}路径无效`);}
  if(!/^assets\/[a-zA-Z0-9_./ \-\u0080-\uffff]+$/.test(relative)||relative.split('/').some(x=>['.','..',''].includes(x)))throw Error(`${label}路径无效`);
  const target=path.join(root,relative),base=fs.realpathSync(path.join(root,'assets'));
  if(!fs.existsSync(target)||fs.lstatSync(target).isSymbolicLink()||!fs.realpathSync(target).startsWith(base+path.sep)||!fs.statSync(target).isFile())throw Error(`${label}不存在或路径越界`);
  if(!extensions.includes(path.extname(target).toLowerCase()))throw Error(`${label}类型无效`);
  if(fs.statSync(target).size>limit)throw Error(`${label}超过 ${limit/(1024*1024)} MiB`);
  if(label==='附件'&&fs.readFileSync(target).subarray(0,2).toString()!=='PK')throw Error('附件必须是 ZIP');
}
function https(value,label) {
  if(!value)return;
  let url;try{url=new URL(value);}catch{throw Error(`${label}必须使用 HTTPS`);}
  if(url.protocol!=='https:'||url.username||url.password)throw Error(`${label}必须使用 HTTPS，且不能包含登录信息`);
}
export function validateItem(root,item,kind) {
  if(!item||typeof item!=='object'||Array.isArray(item))throw Error('内容必须是对象');
  if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(item.id||''))throw Error('ID 仅允许小写字母、数字和短横线');
  if(!collections[kind].includes(item.type))throw Error(`${item.id} 内容类型与目录不符`);
  if(item.id==='ashare-local'&&(kind!=='skills'||item.type!=='local-skill'||item.sku!=='ashare-five-strategies'))throw Error('五策略 Skill 必须保持既有类型与支付 SKU');
  if(typeof item.title!=='string'||!item.title.trim())throw Error(`${item.id} 缺少标题`);
  for(const key of textFields)if(item[key]!=null&&(typeof item[key]!=='string'||item[key].length>100000))throw Error(`${item.id} 的 ${key} 无效`);
  if(typeof item.enabled!=='boolean')throw Error(`${item.id} 缺少可见状态`);
  if(item.order!=null&&(!Number.isInteger(item.order)||Math.abs(item.order)>100000))throw Error(`${item.id} 排序无效`);
  if(item.tags!=null&&(!Array.isArray(item.tags)||item.tags.some(x=>typeof x!=='string'||x.length>80)))throw Error(`${item.id} 标签无效`);
  if(kind==='prompts'&&!['stock','community'].includes(item.group))throw Error(`${item.id} 分类无效`);
  if(kind==='skills'&&!['own','local','external'].includes(item.group))throw Error(`${item.id} 分类无效`);
  if((item.type==='paid-prompt'||(item.type==='local-skill'&&item.sku))&&(item.prompt?.trim()||item.attachment))throw Error('付费内容不能包含公开全文或附件');
  paymentSku(item);
  const freeQuantPrompt=item.id==='quant-risk'&&kind==='prompts'&&item.type==='open-prompt';
  if(item.attachment&&kind!=='skills'&&!freeQuantPrompt)throw Error('附件只能用于公开 Skills 或已核验的量化风控免费下载');
  if(freeQuantPrompt&&(item.price||item.sku))throw Error('公开量化风控提示词不能保留价格或支付 SKU');
  if(item.attachment&&!item.attachment.replace(/^\//,'').startsWith('assets/uploads/'))throw Error('附件只能放在公开上传目录');
  https(item.url,'来源链接');https(item.licenseUrl,'许可链接');
  asset(root,item.image,'图片',['.png','.jpg','.jpeg','.webp','.gif'],2*1024*1024);
  asset(root,item.attachment,'附件',['.zip'],10*1024*1024);
  const tokens=md.parse(item.body||'',{});
  for(const token of tokens)for(const child of token.children||[]) {
    if(child.type==='image')asset(root,child.attrGet('src'),'图片',['.png','.jpg','.jpeg','.webp','.gif'],2*1024*1024);
    if(child.type==='link_open')https(child.attrGet('href'),'正文链接');
  }
  return item;
}
export function loadCatalog(root=ROOT) {
  const items=[];const ids=new Set();const skus=new Set();
  for(const kind of Object.keys(collections)) {
    const dir=path.join(root,'content',kind);
    for(const filename of fs.readdirSync(dir).filter(x=>x.endsWith('.json')).sort()) {
      const target=path.join(dir,filename);if(fs.lstatSync(target).isSymbolicLink())throw Error('内容文件不能是符号链接');
      const item=validateItem(root,readJSON(target),kind);
      const sku=paymentSku(item);
      if(sku&&skus.has(sku))throw Error(`重复支付商品：${sku}`);if(sku)skus.add(sku);
      if(ids.has(item.id))throw Error(`重复 ID：${item.id}`);ids.add(item.id);items.push(item);
    }
  }
  for(const item of readJSON(path.join(root,'templates/fixed-catalog.json'))) {
    if(ids.has(item.id))throw Error(`重复 ID：${item.id}`);ids.add(item.id);items.push({...item,enabled:true,order:100000});
  }
  return items.sort((a,b)=>(a.order??0)-(b.order??0)||a.id.localeCompare(b.id));
}
function category(item) {
  if(collections.prompts.includes(item.type))return 'prompt';
  if(collections.skills.includes(item.type))return 'skill';
  if(item.type==='product')return 'project';
  if(item.type==='service')return 'service';
  return 'resource';
}
const topics = {
  risk: ['risk', '风险与抗跌'],
  trend: ['trend', '趋势与龙头'],
  shortTerm: ['short-term', '短线与情绪'],
  stock: ['stock', '综合投研'],
  creation: ['creation', '漫剧与生图'],
  development: ['development', '开发与测试'],
  knowledge: ['knowledge', '写作与知识'],
  efficiency: ['efficiency', '效率工具'],
  prompt: ['prompt-methods', '提示词方法'],
  other: ['other', '其他'],
};
const topicsById = {
  'ashare-local':'stock', 'storyboard':'creation', 'character-sheet':'creation', 'gpt-image-library':'creation', 'nano-banana-library':'creation',
  'ontology-drama':'creation', 'comic-production':'creation', 'drama-skills':'creation',
  'codex-workflow-handoffs':'development', 'openai-structured-outputs':'development', 'anthropic-webapp-testing':'development',
  'frontend-design':'development', 'static-check':'development', 'doc-site':'development', 'superpowers':'development',
  'fabric-create-quiz':'knowledge', 'fabric-extract-wisdom':'knowledge', 'anthropic-doc-coauthoring':'knowledge',
  'anthropic-internal-comms':'knowledge', 'anthropic-knowledge-synthesis':'knowledge', 'notion-knowledge-capture':'knowledge',
  'bookmark-manager':'efficiency', 'disk-cleanup':'efficiency',
  'anthropic-prompt-tutorial':'prompt', 'prompt-engineering-guide':'prompt', 'promptfoo-simple-test':'prompt',
  'prompts-chat-library':'prompt', 'anthropic-skill-creator':'prompt',
};
const investmentTopicById = {
  'quant-risk':'risk', 'countertrend':'risk', 'trend-leader':'trend',
  'hot-money':'shortTerm', 'limit-up-pullback':'shortTerm',
};
function isStockResource(item) {
  return item.group==='stock'||topicsById[item.id]==='stock'||(item.tags||[]).some(tag=>['stock','股票研究','投研与选股','综合投研','risk','风险与抗跌','trend','趋势与龙头','short-term','短线与情绪'].includes(tag));
}
function topic(item) {
  if(isStockResource(item)) {
    const explicit=(item.tags||[]).map(tag=>[topics.risk,topics.trend,topics.shortTerm,topics.stock].find(([value,label])=>tag===value||tag===label)).find(Boolean);
    return explicit||topics[investmentTopicById[item.id]||'stock'];
  }
  return (item.tags||[]).map(tag=>Object.values(topics).find(([value,label])=>tag===value||tag===label)).find(Boolean)||topics[topicsById[item.id]||'other'];
}
function categoryLabel(item) {
  if(item.id==='quant-risk'&&item.type==='open-prompt'&&item.attachment)return '免费提示词';
  const typeLabels={'open-prompt':'开源提示词','paid-prompt':'付费提示词','link-prompt':'提示词资源',skill:'Skill','local-skill':'本地 Skill',product:'项目',service:'服务'};
  return typeLabels[item.type]||item.tag||'资源';
}
const arrow = '<svg class="icon" aria-hidden="true"><use href="#diagonal"/></svg>';
// Give each general topic one slot before showing the rest in CMS order.
function libraryOrder(resources) {
  const first=new Map(), rest=[];
  for(const item of resources) {
    const [key]=topic(item);
    if(first.has(key))rest.push(item);
    else first.set(key,item);
  }
  return [...first.values(),...rest];
}
function card(item) {
  const [key,label]=topic(item);
  const searchable=[item.title,item.desc,item.tag,item.group,item.source,item.license,...(item.tags||[]),label,isStockResource(item)?'股票研究':''].filter(Boolean).join(' ').toLocaleLowerCase('zh-CN');
  return `<article class="resource-card" data-resource-card data-group="${category(item)}" data-topic="${key}" data-search="${escape(searchable)}">
    <button type="button" data-open="${escape(item.id)}">
      <span class="resource-meta"><svg class="icon" aria-hidden="true"><use href="#${category(item)}"/></svg>${escape(categoryLabel(item))}<span>${escape(item.price||label)}</span></span>
      <h3>${escape(item.title)}</h3><p>${escape(item.desc)}</p>
      <span class="byline">${escape(item.source||item.tag||'灵机派整理')}${arrow}</span>
    </button>
  </article>`;
}
function works(items) {
  const projects=[
    ['blue-tuanzi','whale','AI 助手'],
    ['ontology-drama','drama','开源 Skill'],
    ['pixel-hop','pixel','开源游戏'],
    ['bookmark-manager','bookmarks','开源 Skill']
  ];
  const game={title:'像素跳跃',desc:'收集宝石，跃过山谷，体验两关像素平台冒险。'};
  return projects.map(([id,cover,label])=>{
    const item=id==='pixel-hop'?game:items.find(entry=>entry.id===id);
    if(!item)return '';
    const start=item===game?'<a href="assets/games/pixel-hop/index.html">':`<button type="button" data-open="${id}">`;
    return `<article class="work">${start}
      <span class="cover"><img loading="lazy" src="assets/visuals/work-${cover}.webp" alt="" width="764" height="508"></span>
      <span class="work-title"><strong>${escape(item.title)}</strong><span>${label}</span>${arrow}</span>
      <span class="work-desc">${escape(item.desc)}</span>
    ${item===game?'</a>':'</button>'}</article>`;
  }).join('');
}
function notes(items) {
  return items.sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(item=>
    `<button class="note-row" type="button" data-open="${item.id}"><span>${escape(item.date?.replaceAll('-','.')||'随笔')}</span>
      <strong>${escape(item.title)}</strong>${arrow}</button>`).join('');
}
function researchRows(items) {
  return items.map(item=>`<button type="button" class="research-row" data-topic="${escape(topic(item)[0])}" title="${escape(topic(item)[1])}" data-open="${item.id}">
    <small>${item.attachment?escape(categoryLabel(item)):category(item)==='skill'?'Skill':'提示词'}</small><strong>${escape(item.title.replace(/^A 股研究提示词｜/,''))}</strong>
    <span>${escape(item.price||(item.attachment?'免费下载':item.prompt?'免费复制':'查看'))}</span>${arrow}</button>`).join('');
}
function services(items) {
  return [...publicServices].map(id=>{
    const item=items.find(entry=>entry.id===id);
    return item?`<button type="button" data-open="${id}"><strong>${escape(item.title)}</strong><small>${escape(item.tag)}</small>${arrow}</button>`:'';
  }).join('');
}
function resourceFilters(items) {
  const definitions=[['all','全部'],['prompt','提示词'],['skill','Skills']];
  return definitions.map(([value,label])=>{
    const count=value==='all'?items.length:items.filter(item=>category(item)===value).length;
    return `<button class="filter-button" type="button" data-filter-value="${value}" aria-pressed="${value==='all'}">${label}<span class="filter-count">${count}</span></button>`;
  }).join('');
}
function topicFilters(items) {
  const entries=[...new Map(items.map(topic))];
  return [['all','全部主题'],...entries].map(([value,label])=>`<button class="filter-button topic-button" type="button" data-topic-value="${value}" aria-pressed="${value==='all'}">${label}</button>`).join('');
}
// 股票研究区行情卡片与滚动条的自选列表，后台“站点设置 → 实时行情”可编辑。
export function loadMarket(root=ROOT) {
  const target=path.join(root,'content/settings/market.json');
  if(!fs.existsSync(target))return {enabled:false,quotes:[]};
  if(fs.lstatSync(target).isSymbolicLink())throw Error('内容文件不能是符号链接');
  const config=readJSON(target);
  if(!config||typeof config!=='object'||typeof config.enabled!=='boolean'||!Array.isArray(config.quotes))throw Error('行情设置格式无效');
  if(config.quotes.length>30)throw Error('行情最多 30 只');
  const codes=new Set();
  const quotes=config.quotes.map(quote=>{
    if(!quote||typeof quote!=='object'||!/^(?:sh|sz|bj)\d{6}$/.test(quote.code||''))throw Error(`行情代码无效：${quote?.code??''}，需形如 sh600519`);
    if(codes.has(quote.code))throw Error(`行情代码重复：${quote.code}`);codes.add(quote.code);
    if(typeof quote.name!=='string'||!quote.name.trim()||quote.name.length>12)throw Error(`${quote.code} 名称需为 1–12 个字`);
    return {code:quote.code,name:quote.name.trim(),card:quote.card!==false,ticker:quote.ticker!==false};
  });
  if(quotes.filter(x=>x.card).length>8)throw Error('行情卡片最多显示 8 只');
  return {enabled:config.enabled,quotes};
}
function atomicWrite(target,data) {
  fs.mkdirSync(path.dirname(target),{recursive:true});const tmp=target+'.tmp';fs.writeFileSync(tmp,data);fs.renameSync(tmp,target);
}
// Keep author records in the CMS. Publish the studio identity and local section links.
function publicCopy(original) {
  const item = {...original};
  if (item.source === '志林整理') item.source = '灵机派整理';
  if (item.source === 'zhilinYu') {
    item.source = '灵机派';
    item.tag = '灵机派 · 开源 Skill';
    for (const key of ['url', 'licenseUrl']) {
      if (item[key]?.startsWith('https://github.com/zhilinYu/')) delete item[key];
    }
  }
  if (item.body) item.body = item.body
    .replaceAll('https://zhilin.club/#contact', '#services')
    .replace(/https:\/\/zhilin\.club\/#(articles|services|prompts|skills|library)\b/g, '#$1')
    .replace('这项工具已在我的本地技能目录中使用；公开分发版本可联系我了解。','目前仅在工作室内部使用。');
  if (item.id === 'blue-tuanzi') item.detail = item.detail?.replace('\n\n可联系我了解产品与体验方式。', '');
  return item;
}

export function buildSite(root=ROOT) {
  const publicRaw=loadCatalog(root).filter(item=>{
    if(!item.enabled)return false;
    if(item.id==='quant-risk')return item.type==='open-prompt'&&item.attachment;
    if(item.type==='service')return publicServices.has(item.id);
    if(item.type==='product')return item.id==='blue-tuanzi';
    return Object.values(collections).some(types=>types.includes(item.type));
  }).map(publicCopy);
  const items=publicRaw.map(x=>{
    const sku=paymentSku(x);
    return {...x,...(sku?{sku,price:displayPrice(SHOP_CATALOG[sku].amount)}:{}),bodyHtml:md.render(x.body??x.detail??'')};
  });
  const shop=Object.entries(SHOP_CATALOG).map(([sku,entry])=>({sku,...entry,sellable:items.some(x=>x.sku===sku),title:items.find(x=>x.sku===sku)?.title||entry.name}));
  const allResources=items.filter(x=>collections.prompts.includes(x.type)||collections.skills.includes(x.type));
  const resources=libraryOrder(allResources.filter(x=>!isStockResource(x)));
  const articles=items.filter(x=>x.type==='article');
  const general=articles.filter(x=>!isStockResource(x));
  const research=allResources.filter(isStockResource);
  const promptCount=resources.filter(x=>category(x)==='prompt').length,skillCount=resources.length-promptCount;
  const latestDate=items.filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x.date||'')).map(x=>x.date).sort().at(-1)||'';
  const sections={
    UPDATE_DATE:escape(latestDate.replaceAll('-','.')),
    RESOURCE_COUNT:String(resources.length),
    PROMPT_COUNT:String(promptCount),
    SKILL_COUNT:String(skillCount),
    RESOURCE_FILTERS:resourceFilters(resources),
    TOPIC_FILTERS:topicFilters(resources),
    RESOURCE_CARDS:resources.map(card).join(''),
    WORKS:works(items),
    ARTICLES:notes(general),
    RESEARCH_NOTES:notes(articles.filter(isStockResource)),
    RESEARCH_PROMPTS:researchRows(research.filter(x=>category(x)==='prompt')),
    RESEARCH_SKILLS:researchRows(research.filter(x=>category(x)==='skill')),
    SERVICES:services(items.filter(x=>x.type==='service')),
    STUDY_OFFERS:buildStudyOffers(items),
    JSON_LD:JSON.stringify(buildJsonLd(items)).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026'),
    NOJS:buildNoScriptContent(items),
    MARKET:JSON.stringify(loadMarket(root)).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026'),
    DATA:JSON.stringify(items).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')
  };
  let output=fs.readFileSync(path.join(root,'templates/index.html'),'utf8');
  for(const [key,value] of Object.entries(sections)) {
    const marker=`<!-- CMS:${key} -->`;if(!output.includes(marker)&&['DATA','PROMPT_COUNT','SKILL_COUNT','RESOURCE_CARDS','RESOURCE_FILTERS'].includes(key))throw Error(`模板缺少 ${key}`);output=output.split(marker).join(value);
  }
  output=output.replace('<!-- CMS:SHOP -->',()=>JSON.stringify(shop).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029'));
  output=versionStaticAssets(output,root,'index.html');
  atomicWrite(path.join(root,'index.html'),output);
  atomicWrite(path.join(root,'robots.txt'),buildRobotsTxt());
  atomicWrite(path.join(root,'sitemap.xml'),buildSitemapXml());
  atomicWrite(path.join(root,'llms.txt'),buildLlmsTxt(items));
  atomicWrite(path.join(root,'资源/内容与来源.json'),JSON.stringify({checked_at:new Date().toISOString().slice(0,10),items:publicRaw},null,2)+'\n');
  return {items,output};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try{const root=process.argv.includes('--root')?path.resolve(process.argv[process.argv.indexOf('--root')+1]):ROOT;const {items}=buildSite(root);console.log(`已生成 ${items.length} 条公开内容。`);}
  catch(e){console.error(`生成失败：${e.message}`);process.exitCode=1;}
}
