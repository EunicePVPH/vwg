// Builds a hosted-preview folder: same game, pictures/audio split across several script files (assets_*.js).
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');const R=p=>path.join(root,p);
const out=process.argv[2];fs.mkdirSync(path.join(out,'src'),{recursive:true});
const tpl=fs.readFileSync(R('src/index.template.html'),'utf8');
const P=JSON.parse(fs.readFileSync(R('tools/bank.json'),'utf8')),pad=n=>String(n).padStart(2,'0');
const files=[];for(const b of P)for(let k=1;k<=4;k++)files.push(`assets/img/p${pad(b.id)}_${k}.svg`);
const chunks=[];const per=40;for(let i=0;i<files.length;i+=per)chunks.push(files.slice(i,i+per));
const names=[];
chunks.forEach((c,i)=>{const o={};c.forEach(f=>o[f]='data:image/svg+xml;base64,'+fs.readFileSync(R(f)).toString('base64'));const n=`assets_img${i+1}.js`;fs.writeFileSync(path.join(out,'src',n),'window.FP_ASSETS=window.FP_ASSETS||{};Object.assign(window.FP_ASSETS,'+JSON.stringify(o)+');');names.push('src/'+n);});
const ao={};fs.readdirSync(R('assets/audio')).forEach(f=>ao['assets/audio/'+f]='data:audio/mpeg;base64,'+fs.readFileSync(R('assets/audio/'+f)).toString('base64'));
fs.writeFileSync(path.join(out,'src','assets_audio.js'),'window.FP_ASSETS=window.FP_ASSETS||{};Object.assign(window.FP_ASSETS,'+JSON.stringify(ao)+');');names.push('src/assets_audio.js');
for(const f of ['style.css','data.js','audio.js','intro.js','game.js'])fs.copyFileSync(R('src/'+f),path.join(out,'src',f));
const JS=[...names,'src/data.js','src/audio.js','src/intro.js','src/game.js'];
fs.writeFileSync(path.join(out,'index.html'),tpl.replace('<!--INLINE_CSS-->',()=>'<link rel="stylesheet" href="src/style.css">').replace('<!--INLINE_JS-->',()=>JS.map(f=>`<script src="${f}"></script>`).join('\n')));
console.log('preview built',fs.readdirSync(path.join(out,'src')).length+1,'files');
