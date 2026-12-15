const {chromium}=require('playwright');const fs=require('fs');
const F='file:///tmp/logo/node_modules/@fontsource/';
const css=`@font-face{font-family:Fraunces;font-weight:600;src:url(${F}fraunces/files/fraunces-latin-600-normal.woff2)}
@font-face{font-family:Nunito;font-weight:600;src:url(${F}nunito/files/nunito-latin-600-normal.woff2)}
@font-face{font-family:Nunito;font-weight:700;src:url(${F}nunito/files/nunito-latin-700-normal.woff2)}
@font-face{font-family:Nunito;font-weight:800;src:url(${F}nunito/files/nunito-latin-800-normal.woff2)}
html,body{margin:0;padding:0}body{position:relative;overflow:hidden}`;
const NAVY='radial-gradient(ellipse at 50% 45%,#1E2550 0%,#0E1538 55%,#0C102A 100%)';
const brain='file:///tmp/da/cerebro-recorte.png';
async function shot(p,w,h,html,out,transparent){await p.setViewportSize({width:w,height:h});fs.writeFileSync('/tmp/da/_p.html',`<meta charset=utf-8><style>${css}body{width:${w}px;height:${h}px}</style>`+html);await p.goto('file:///tmp/da/_p.html');
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 const r=await p.evaluate(()=>[...document.querySelectorAll('[data-box]')].map(e=>{const b=e.getBoundingClientRect();return [e.dataset.box,Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]}));
 console.log(out,JSON.stringify(r));await p.screenshot({path:out,omitBackground:!!transparent});}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
// Banner YouTube 2560x1440: todo dentro del área segura 1546x423 centrada
await shot(p,2560,1440,`<div style="position:absolute;inset:0;background:${NAVY}"></div>
<div data-box=contenido style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:50px">
<img src="${brain}" style="height:300px">
<div><div style="font:600 106px Fraunces;color:#F7B6CB;line-height:1;letter-spacing:-1px;white-space:nowrap">Dormir Aprendiendo</div>
<div style="font:600 42px Nunito;color:#D9DCF2;margin-top:28px;white-space:nowrap">Documentales tranquilos para dormir</div></div></div>`,'banner-youtube-2560x1440.png');
// Logo horizontal (fondo azul marino, para documentos y otras plataformas)
await shot(p,1760,520,`<div style="position:absolute;inset:0;background:#0C1434"></div>
<div data-box=contenido style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:52px">
<img src="${brain}" style="height:320px">
<div><div style="font:600 104px Fraunces;color:#F7B6CB;line-height:1;letter-spacing:-1px;white-space:nowrap">Dormir Aprendiendo</div>
<div style="font:600 42px Nunito;color:#D9DCF2;margin-top:24px;white-space:nowrap">Documentales tranquilos para dormir</div></div></div>`,'logo-horizontal.png');
// Portada Facebook 1640x624 (lo visible en celular: franja central de ~1110 px)
await shot(p,1640,624,`<div style="position:absolute;inset:0;background:url(file:///tmp/da/fondo-nubes.jpg) center/cover"></div>
<div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 50% 50%,rgba(6,10,30,.82) 0%,rgba(6,10,30,.6) 60%,rgba(6,10,30,.25) 100%)"></div>
<div data-box=contenido style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:40px">
<div style="width:210px;height:210px;border-radius:50%;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.5);flex:none"><img src="file:///mnt/project-files/canal-dormir/logo/definitivo/logo-800.png" style="width:100%;height:100%"></div>
<div><div style="font:600 96px Fraunces;color:#FFE1EC;line-height:1.02;white-space:nowrap;text-shadow:0 4px 24px rgba(0,0,0,.6)">Dormir<br>Aprendiendo</div>
<div style="font:700 38px Nunito;color:#fff;margin-top:20px;white-space:nowrap;text-shadow:0 3px 16px rgba(0,0,0,.7)">Documentales tranquilos para dormir</div></div></div>`,'portada-facebook.png');
await b.close();})();
