// Frozen release: the four approved SVGs are canonical, standalone vector assets.
// This script prepares HTML examples and checksums without changing artwork.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const dir=__dirname;
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8'));
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const variants=manifest.variants;
for(const item of [...variants.map(v=>v.front),manifest.sharedBack]){
 if(!/^diofteso-shield-(verified|protected|collab|back)\.svg$/.test(item))throw Error('Invalid artwork filename');
 const svg=fs.readFileSync(path.join(dir,item),'utf8');
 if(!svg.includes('viewBox="12 12 216 216"')||/<script\b/.test(svg))throw Error(`Invalid standalone artwork: ${item}`);
}
function button(v){
 return `<button type="button" class="diofteso-shield" data-diofteso-shield aria-label="${esc(v.label)} · DiOfTeSo" aria-pressed="false"><span class="diofteso-shield__turner"><span class="diofteso-shield__face diofteso-shield__back"><img src="${manifest.sharedBack}" width="128" height="128" alt="" draggable="false"></span><span class="diofteso-shield__face diofteso-shield__front"><img src="${v.front}" width="128" height="128" alt="" draggable="false"></span></span></button>`;
}
const wrap=html=>'<link rel="stylesheet" href="shield.css">\n'+html+'\n<script src="shield.js" defer></script>\n';
fs.writeFileSync(path.join(dir,'embed.html'),wrap(variants.map(button).join('\n')));
for(const v of variants)fs.writeFileSync(path.join(dir,`embed-${v.key}.html`),wrap(button(v)));
const cards=variants.map(v=>`<section class="sample"><h2>${esc(v.label)}</h2><div class="stage">${button(v)}</div><div class="downloads"><a href="${v.front}" download>SVG mặt trước</a><a href="diofteso-shield-${v.key}@128.png" download>PNG</a><a href="embed-${v.key}.html">HTML</a></div></section>`).join('');
fs.writeFileSync(path.join(dir,'preview.html'),fs.readFileSync(path.join(dir,'preview-template.html'),'utf8').replace('<!-- BADGE_CARDS -->',cards));
const files=fs.readdirSync(dir).filter(name=>fs.statSync(path.join(dir,name)).isFile()&&name!=='SHA256SUMS').sort();
const sums=files.map(name=>crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,name))).digest('hex')+'  '+name).join('\n')+'\n';
fs.writeFileSync(path.join(dir,'SHA256SUMS'),sums);
console.log(`Prepared ${variants.length} reusable badges, shared back, individual HTML examples and ${files.length} checksums. Artwork unchanged.`);
