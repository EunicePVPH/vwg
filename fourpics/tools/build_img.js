// Builds assets/img/pNN_k.svg from tools/puzzles/pNN.js  (each module exports an array of 4 svg strings, or functions returning svg strings)
const fs=require('fs'),path=require('path');
const L=require('./svglib.js');
const only=process.argv.slice(2).map(Number);
const dir=path.join(__dirname,'puzzles'), out=path.join(__dirname,'..','assets','img');
fs.mkdirSync(out,{recursive:true});
let n=0;
for(const f of fs.readdirSync(dir).sort()){
  const m=f.match(/^p(\d\d)\.js$/); if(!m) continue; const id=+m[1]; if(only.length&&!only.includes(id)) continue;
  delete require.cache[require.resolve(path.join(dir,f))];
  const arr=require(path.join(dir,f)); const pics=typeof arr==='function'?arr(L):arr;
  if(!Array.isArray(pics)||pics.length!==4) throw new Error(f+': must export exactly 4 pictures');
  pics.forEach((p,i)=>{ const svg=typeof p==='function'?p(L):p; fs.writeFileSync(path.join(out,`p${m[1]}_${i+1}.svg`),svg); n++; });
}
console.log('wrote',n,'svgs');
