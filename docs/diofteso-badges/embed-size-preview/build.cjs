const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const {renderDesign}=require('../exploration-50/renderer.cjs');
const base=require('../exploration-50/families/emblems.cjs').find(s=>s.id===19);
const dir=__dirname;
async function main(){
 const source=fs.readFileSync(path.join(dir,'../exploration-50/svg/19-glass-gallery-named.svg'),'utf8');
 // Trim the transparent viewBox padding for a fair comparison of visible heights.
 const compact=source.replace('width="240" height="240" viewBox="0 0 240 240"','width="216" height="216" viewBox="12 12 216 216"');
 fs.mkdirSync(path.join(dir,'assets'),{recursive:true});
 fs.writeFileSync(path.join(dir,'assets/shield.svg'),compact);
 const compactView=svg=>svg.replace('width="240" height="240" viewBox="0 0 240 240"','width="216" height="216" viewBox="12 12 216 216"');
 const palette={approvedPalette:true,unifiedMetal:true,paperSpread:false,paperOpacity:.45};
 const theta=Math.atan(74/108),upperPlane=[Math.cos(theta),Math.sin(theta),-Math.cos(theta),Math.sin(theta)];
 const centered={...base,...palette,id:191,slug:'anchor-centered',name:'Anchor centered',draw(ctx){
  return base.draw({...ctx,named:false,A:()=>ctx.A(120,112,1.05),line(d,opts){return d==='M116 171L124 179M124 171L116 179'?'':ctx.line(d,opts);}});
 }};
 const projected={...base,...palette,id:192,slug:'anchor-upper-plane',name:'Anchor on upper plane',draw(ctx){
  return base.draw({...ctx,
   A:(x,y,scale,opts={})=>ctx.A(x,y,.34,{...opts,matrix:upperPlane}),
   L:(key,x,y,opts={})=>ctx.L(key,x,y,{...opts,color:'url(#logo-face-metal)'}),
   stack:(keys,x,y,opts={})=>ctx.stack(keys,x,y,{...opts,color:'url(#logo-face-metal)'})
  });
 }};
 const anchorOnly=renderDesign(centered,false),perspective=renderDesign(projected,true);
 fs.writeFileSync(path.join(dir,'assets/shield-anchor-only.svg'),compactView(anchorOnly));
 fs.writeFileSync(path.join(dir,'assets/shield-perspective.svg'),compactView(perspective));
 fs.writeFileSync(path.join(dir,'variant-details.json'),JSON.stringify({centered:{anchor:[120,112],scale:1.05},perspective:{matrix:upperPlane},palette:'v1.0.0 approved gradients'},null,2));
 fs.copyFileSync(path.join(dir,'../v1.1.0/diofteso-protected.svg'),path.join(dir,'assets/badge.svg'));
 const staticShield=compact.replace(/<animate(?:Transform)?\b[^>]*\/>/g,'');
 const badge=fs.readFileSync(path.join(dir,'assets/badge.svg'),'utf8').replace(/<animate(?:Transform)?\b[^>]*\/>/g,'');
 const art128=await sharp(Buffer.from(staticShield)).resize({height:128}).png().toBuffer();
 const only128=await sharp(Buffer.from(compactView(renderDesign(centered,false,{animated:false})))).resize({height:128}).png().toBuffer();
 const plane128=await sharp(Buffer.from(compactView(renderDesign(projected,true,{animated:false})))).resize({height:128}).png().toBuffer();
 const old45=await sharp(Buffer.from(badge)).resize({height:45}).png().toBuffer();
 await sharp({create:{width:790,height:190,channels:4,background:'#ffffff'}}).composite([{input:old45,left:20,top:73},{input:art128,left:250,top:31},{input:only128,left:430,top:31},{input:plane128,left:610,top:31}]).png().toFile(path.join(dir,'actual-size-128.png'));
 await sharp(Buffer.from(compactView(renderDesign(centered,false,{animated:false}))),{density:216}).png().toFile(path.join(dir,'anchor-only-large.png'));
 await sharp(Buffer.from(compactView(renderDesign(projected,true,{animated:false}))),{density:216}).png().toFile(path.join(dir,'perspective-large.png'));
 fs.writeFileSync(path.join(dir,'embed.html'),'<img src="assets/shield-anchor-only.svg" width="128" height="128" alt="DiOfTeSo" style="display:block;height:128px;width:128px;flex:none" />\n');
 console.log('Built 128px previews: current, centered-anchor trial and projected-upper-logo trial; new trials use approved badge gradients.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
