// Render SVGs to PNG and optionally a contact sheet.  usage: node render.js sheet <out.png> <svg files...>   |  node render.js png <svgfile> <outpng>
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{
 const [mode,...rest]=process.argv.slice(2);
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1800,height:1200}});
 if(mode==='png'){ const [svg,out]=rest; await p.setViewportSize({width:900,height:600}); await p.setContent(`<body style="margin:0"><img src="data:image/svg+xml;base64,${fs.readFileSync(svg).toString('base64')}" width=900 height=600></body>`); await p.screenshot({path:out}); }
 else { const [out,...files]=rest; const cols=4, cw=440, ch=293; const rows=Math.ceil(files.length/cols);
   await p.setViewportSize({width:cols*(cw+10)+10,height:rows*(ch+34)+10});
   const cells=files.map(f=>`<div style="width:${cw}px;font:14px Arial;color:#fff"><img src="data:image/svg+xml;base64,${fs.readFileSync(f).toString('base64')}" width=${cw} height=${ch} style="display:block;border-radius:6px">${path.basename(f)}</div>`).join('');
   await p.setContent(`<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:10px;padding:10px">${cells}</body>`); await p.waitForTimeout(300); await p.screenshot({path:out,fullPage:true}); }
 await b.close();
})();
