// Read-only loopback preview. No CMS proxy, payment provider or npm modules required.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT=fileURLToPath(new URL('../',import.meta.url));
const mime={'.woff2':'font/woff2','.svg':'image/svg+xml','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.yml':'application/yaml; charset=utf-8','.xml':'application/xml; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.zip':'application/zip','.wasm':'application/wasm','.txt':'text/plain; charset=utf-8'};
export function createPreview(root=ROOT,status=()=>({ok:true}),{download=false}={}) {
 return http.createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','no-store');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  let name;try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(404);res.end();return;}
  if(download && name==='/lingjipai-os.zip') {
    const archive=path.join(root,'.local','lingjipai-os.zip');
    if(!fs.existsSync(archive)){res.writeHead(404);res.end();return;}
    res.setHeader('Content-Type','application/zip');
    res.setHeader('Content-Disposition','attachment; filename="lingjipai-os.zip"');
    if(req.method==='HEAD'){res.end();return;}
    fs.createReadStream(archive).on('error',()=>res.destroy()).pipe(res);
    return;
  }
  if(name==='/api/shop/status'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify({available:false}));return;}
  if(name==='/__build/status'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify(status()));return;}
  if(name==='/')name='/index.html';if(name==='/admin/')name='/admin/index.html';if(name==='/resume/')name='/resume/index.html';
  if(!(/^\/(?:index\.html|robots\.txt|sitemap\.xml|llms\.txt|(?:assets|admin|resume)\/[^\0\\]+)$/.test(name))||name.split('/').some(x=>x==='..'||x==='.')||name.split('/').some(x=>x.startsWith('.'))){res.writeHead(404);res.end();return;}
  const target=path.join(root,name);
  try{
   if(!fs.realpathSync(target).startsWith(fs.realpathSync(root)+path.sep)||!fs.statSync(target).isFile())throw Error('path');
   res.setHeader('Content-Type',mime[path.extname(target)]||'application/octet-stream');
   if(target.endsWith('.zip'))res.setHeader('Content-Disposition','attachment');
   let range;
   if(/\.(mp4|mp3)$/i.test(target)){
    const {size}=fs.statSync(target);
    res.setHeader('Content-Type',target.toLowerCase().endsWith('.mp3')?'audio/mpeg':'video/mp4');
    res.setHeader('Accept-Ranges','bytes');
    const bytes=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if(bytes && (bytes[1] || bytes[2])){
     const start=bytes[1] ? Number(bytes[1]) : Math.max(0,size-Number(bytes[2]));
     const end=bytes[1] && bytes[2] ? Math.min(size-1,Number(bytes[2])) : size-1;
     if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});res.end();return;}
     res.statusCode=206;
     res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);
     range={start,end};
    }
    res.setHeader('Content-Length', range ? range.end-range.start+1 : size);
   }
   if(req.method==='HEAD'){res.end();return;}
   const stream=fs.createReadStream(target,range);
   res.on('close',()=>stream.destroy());
   stream.on('error',()=>res.destroy());stream.pipe(res);
  }catch{res.writeHead(404);res.end();}
 });
}

if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const server=createPreview(ROOT,undefined,{download:process.argv.includes('--download')});
  server.listen(8795,'127.0.0.1',()=>console.log('灵机派 OS · http://127.0.0.1:8795/'));
}
