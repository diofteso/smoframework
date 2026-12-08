(()=>{
 if(window.DiOfTeSoShields)return;
 const bound=new WeakSet();
 function init(root=document){
  root.querySelectorAll('[data-diofteso-shield]').forEach(button=>{
   if(bound.has(button))return;bound.add(button);
   button.addEventListener('click',()=>{
    const flipped=button.dataset.flipped!=='true';
    button.dataset.flipped=String(flipped);button.setAttribute('aria-pressed',String(flipped));
   });
  });
 }
 window.DiOfTeSoShields={init};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>init(),{once:true});else init();
})();
