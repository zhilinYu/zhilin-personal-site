// Read only the static distribution. No server, DB, user scores or credentials are imported.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const src=path.resolve(root,'../ai_games/dist/static');
const dest=path.resolve(root,'assets/ai-games');
const read=file=>fs.readFileSync(path.join(src,file),'utf8');
const save=(file,content)=>fs.writeFileSync(path.join(dest,file),content);
const html=read('index.html').replace(/<link rel="preconnect"[\s\S]*?<\/?[^>]*rel="stylesheet"\s*\/>/,'')
  .replace('<head>','<head>\n    <script src="./embedded.js"></script>\n    <link rel="stylesheet" href="./embedded.css">');
const games=JSON.parse(read('static-data/games.json'));
const builtins=games.filter(g=>g.mode==='builtin').map(g=>g.slug);
for(const slug of ['sky-drift-3d','cyber-highway-3d','voxel-smash-3d','synthesis-lab']){
  if(!builtins.includes(slug))throw Error('静态画廊缺少 '+slug);
}
for(const folder of ['covers','static-data','assets'])fs.mkdirSync(path.join(dest,folder),{recursive:true});
for(const [,file] of html.matchAll(/\.\/(assets\/[\w.-]+\.(?:css|js))"/g)){
  const data=read(file).replaceAll('返回志林主页','返回灵机派桌面');
  if(/志林|zhilin/i.test(data))throw Error('请检查画廊品牌');
  save(file,data);
}
for(const file of ['games','briefings','news']){
  const content=read('static-data/'+file+'.json');
  if(/志林|zhilin|苏晚|\/Users\//i.test(content))throw Error('公开画廊内容需要复核');
  save('static-data/'+file+'.json',content);
}
save('static-data/scores.json','{}');
for(const game of games){
  if(!/^\.\/covers\/[\w.-]+\.(webp|jpg|png)$/.test(game.coverImage))continue;
  fs.copyFileSync(path.join(src,game.coverImage),path.join(dest,game.coverImage));
}
save('index.html',html.replace(/^ +$/gm,''));
console.log('游戏画廊已同步，内置游戏 '+builtins.length+' 款。');
