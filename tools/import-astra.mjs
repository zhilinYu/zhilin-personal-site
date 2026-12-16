// Import only the reviewed, MIT-licensed browser games. Never run a vendor install or build script.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=path.resolve(root,'assets/desktop/astra');
const [arcade,garden]=process.argv.slice(2);
if (!arcade || !garden) throw Error('用法: node tools/import-astra.mjs <43gg> <youyuan>');
const modules=path.resolve(root,'../ai_games/node_modules');
const build=createRequire(import.meta.url)(path.join(modules,'esbuild')).buildSync;
const read=(folder,name)=>fs.readFileSync(path.join(folder,name),'utf8');
const save=(name,text)=>fs.writeFileSync(path.join(out,name),text);
const games=['snow-rush','boba-soda','ropebound','mothloom'];
const registry=read(arcade,'src/apps/registry.ts');
for (const id of games) {
  const entry=registry.split("id: '"+id+"'")[1]?.split('loader:')[0];
  if (!entry?.includes("model: 'GPT-6.3-Astra'")) throw Error('请复核游戏模型 '+id);
}
if(!read(garden,'README.md').includes('Created by **GPT-6.3 Astra**')) throw Error('请复核游园的模型');
if(![arcade,garden].every(dir=>read(dir,'LICENSE').includes('MIT License')))throw Error('请复核上游许可');
fs.mkdirSync(out,{recursive:true});
const parts=games.map((id,i)=>`import Game${i} from './${id}/index.tsx';`);
const options=games.map((id,i)=>`['${id}',Game${i}]`);
build({
  stdin:{resolveDir:path.resolve(arcade,'src/apps'),loader:'tsx',contents:`
    import {createRoot} from 'react-dom/client';
    ${parts.join('\n')}
    const games=new Map([${options}]);
    const Game=games.get(new URLSearchParams(location.search).get('title'));
    if (Game) createRoot(document.getElementById('root')).render(<Game />);
    else document.getElementById('root').textContent='未找到该游戏。';
  `},
  bundle:true,platform:'browser',jsx:'automatic',target:'es2022',charset:'utf8',
  nodePaths:[modules],outfile:path.join(out,'arcade.js'),minify:true,
  define:{'process.env.NODE_ENV':'"production"'},legalComments:'inline'
});
save('youyuan.html',read(garden,'index.html').replace('</head>','<script src="session.js"></script></head>'));
fs.copyFileSync(path.join(garden,'assets/garden.jpg'),path.join(out,'youyuan.jpg'));
const licenses=[
  ['43gg · https://github.com/JerryLiu369/43gg/tree/406622b260ce69264f83ac3d2302d08bbace2dee',arcade],
  ['游园 · https://github.com/Justaboringname/youyuan/tree/001e835ca439c91bfad6b9935409494ac196d292',garden],
  ...['react','react-dom','scheduler','lucide-react','three'].map(id=>[id,path.join(modules,id)])
];
save('LICENSES.txt',licenses.map(([name,folder])=>name+'\n\n'+read(folder,'LICENSE')).join('\n\n'));
