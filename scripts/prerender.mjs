import {readFile,writeFile,rm} from 'node:fs/promises';
import {render} from '../.prerender/entry-server.js';
for(const [path,lang] of [['dist/index.html','pt'],['dist/en/index.html','en']]){
 const html=await readFile(path,'utf8');
 const marker='<div id="root"></div>';
 if(!html.includes(marker))throw new Error('Missing root: '+path);
 const content=render(lang);
 if(!content.includes('<h1>')||!content.includes('id="solucoes"')||!content.includes('id="contato"'))throw new Error('Incomplete render: '+path);
 await writeFile(path,html.replace(marker,()=>'<div id="root">'+content+'</div>'));
}
await rm('.prerender',{recursive:true,force:true});
