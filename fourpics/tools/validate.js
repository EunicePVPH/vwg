const fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
const root=path.join(__dirname,'..');const bank=JSON.parse(fs.readFileSync(path.join(root,'tools/bank.json'),'utf8'));
const pad=n=>String(n).padStart(2,'0');let bad=0;const fail=m=>{console.log('FAIL',m);bad++;};
const ids=new Set(bank.map(b=>b.id));
if(bank.length!==55)fail('count '+bank.length); if(ids.size!==55)fail('ids not unique');
bank.forEach((b,i)=>{ if(b.id!==i+1)fail('order '+b.id); if(!b.answer||!b.answer.trim())fail('empty answer '+b.id); if(b.answer.length!==b.letters)fail('letters '+b.id+' '+b.answer+' '+b.letters);
 const hashes=new Set(); b.clues.forEach((c,k)=>{ const f=path.join(root,`assets/img/p${pad(b.id)}_${k+1}.svg`); if(!fs.existsSync(f)){fail('missing '+f);return;} const s=fs.readFileSync(f,'utf8');
  try{cp.execFileSync('xmllint',['--noout',f],{stdio:'pipe'});}catch(e){fail('xml '+f+' '+e.stderr);} 
  if(/https?:\/\//.test(s.replace('http://www.w3.org/2000/svg','')))fail('remote ref '+f); if(/<image|href="(?!#)|<script|<foreignObject/i.test(s))fail('forbidden element '+f);
  const txt=[...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m=>m[1]); const ans=b.answer.toLowerCase(); if(txt.some(t=>t.toLowerCase()===ans))fail('answer drawn in '+f);
  if(txt.length) console.log('  text in',path.basename(f),JSON.stringify(txt));
  if(s.length>60000)fail('big '+f); hashes.add(crypto.createHash('md5').update(s).digest('hex')); });
 if(hashes.size!==4)fail('duplicate pictures in puzzle '+b.id); });
const answerCount=bank.map(b=>b.answer.length).join(',');console.log('answers/letters ok; counts:',answerCount);
console.log(bad?('FAILED '+bad):'ALL VALIDATION CHECKS PASSED (55 puzzles, 220 pictures)');process.exit(bad?1:0);
