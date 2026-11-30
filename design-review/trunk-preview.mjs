import fs from "node:fs";
import path from "node:path";
const dir=path.resolve(process.argv[2]||"review-output");
const out=path.resolve(process.argv[3]||"trunk-preview");
fs.mkdirSync(out,{recursive:true});
const assets=path.join(dir,"assets");
const mime=f=>f.endsWith(".woff2")?"font/woff2":f.endsWith(".svg")?"image/svg+xml":f.endsWith(".jpg")?"image/jpeg":"application/octet-stream";
const uri=f=>"data:"+mime(f)+";base64,"+fs.readFileSync(f).toString("base64");
let css=["common.css","b.css","b-trunk.css"].map(n=>fs.readFileSync(path.join(assets,n),"utf8")).join("\n");
css=css.replace(/url\(["']?([^)"']+\.woff2)["']?\)/g,(_,f)=>'url("'+uri(path.join(assets,f))+'")');
const js=fs.readFileSync(path.join(assets,"interactions.js"),"utf8");
for(const [name,lang] of [["index","JA"],["en","EN"]]){
 let html=fs.readFileSync(path.join(dir,"b",name+".html"),"utf8");
 html=html.replace('<link rel="stylesheet" href="../assets/common.css"><link rel="stylesheet" href="../assets/b.css">','<style>'+css+'</style>');
 html=html.replace('<script defer src="../assets/interactions.js"></script>','<script>'+js+'</script>');
 html=html.replace(/src="(\.\.\/assets\/[^"]+)"/g,(_,f)=>'src="'+uri(path.resolve(dir,"b",f))+'"');
 html=html.replace(/href="(index|en)\.html"/g,(_,f)=>'href="MIURAYA_B_TRUNK_'+(f==="index"?"JA":"EN")+'.html"');
 if((html.match(/<section\b/g)||[]).length!==16 || html.includes('src="../assets/') || !html.includes('font-family:"Zen Kaku Gothic New"')) throw Error("Preview invariant failed");
 fs.writeFileSync(path.join(out,"MIURAYA_B_TRUNK_"+lang+".html"),html);
 console.log("PASS",lang,"16 sections, local photos, inline fonts");
}
