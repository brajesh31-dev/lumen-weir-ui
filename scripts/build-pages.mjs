import {copyFile,mkdir,rm} from "node:fs/promises";
const files=['index.html','gallery.css','lumen-weir-ui.js','llms.txt','llm.txt','LICENSE','docs/API.md','PHASES.md',...['weir','head','race','divider','primer','float','purge','mesh'].flatMap(m=>[m+'/index.html',m+'/'+m+'.js'])];
await rm('site',{recursive:true,force:true});
for(const p of files){await mkdir('site/'+(p.includes('/')?p.slice(0,p.lastIndexOf('/')):''),{recursive:true});await copyFile(p,'site/'+p)}
