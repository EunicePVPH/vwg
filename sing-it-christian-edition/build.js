// Builds index.html (+ standalone with embedded audio) from src/. Run: node build.js
const fs=require('fs'),path=require('path');
const R=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const js=['01-data','02-audio','03-figure','04-scene','05-game','06-intro','07-ui','08-main'].map(n=>R('src/js/'+n+'.js')).join('\n');
const head=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>SING IT! Christian Edition</title>
<meta name="claude:search" content="SING IT! Christian Edition: a 16:9 offline interactive game-show presentation for the Sound of Salvation Christmas thanksgiving. Four groups think of Christian songs that contain a word on the screen. A narrated, animated rules intro with background music, then one big word at a time, with a rotate-players screen between rounds. Scores are kept on paper.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<style>${R('src/css.css')}</style></head><body>
${R('src/body.html')}
`;
function page(embed){
  return head+(embed?`<script>window.EMBED_AUDIO=${JSON.stringify(embed)};</script>\n`:'')+`<script>\n${js}\n</script></body></html>\n`;
}
fs.writeFileSync(path.join(__dirname,'index.html'),page(null));
const emb={};
for(let i=1;i<=14;i++){const id='n'+String(i).padStart(2,'0');emb[id]='data:audio/mpeg;base64,'+fs.readFileSync(path.join(__dirname,'audio',id+'.mp3')).toString('base64');}
if(fs.existsSync(path.join(__dirname,'audio','intro-music.mp3')))emb.music='data:audio/mpeg;base64,'+fs.readFileSync(path.join(__dirname,'audio','intro-music.mp3')).toString('base64');
fs.writeFileSync(path.join(__dirname,'sing-it-christian-edition-standalone.html'),page(emb));
console.log('built',fs.statSync(path.join(__dirname,'index.html')).size,'bytes (index), standalone',fs.statSync(path.join(__dirname,'sing-it-christian-edition-standalone.html')).size);
