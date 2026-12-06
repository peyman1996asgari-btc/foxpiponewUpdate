/* FOXPIPO — page switching (show), side drawer, drawer menu actions
   file: js/core/router.js */
const VIEWS=['calc','settings','broker','journal','about','edu','lchart','sess','collab','strat'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(b)show(b.dataset.nav==='home'?'calc':b.dataset.nav)});
function show(v){VIEWS.forEach(x=>$('view-'+x).hidden=(x!==v));if(v==='journal')renderJournal();if(DEVV[v])renderDev(v);if(FP.hooks.show)FP.hooks.show(v);closeMenu();window.scrollTo(0,0)}
function openMenu(){$('drawer').hidden=false;$('overlay').hidden=false;requestAnimationFrame(()=>{$('drawer').classList.add('open');$('overlay').classList.add('show')})}
function closeMenu(){$('drawer').classList.remove('open');$('overlay').classList.remove('show');setTimeout(()=>{$('drawer').hidden=true;$('overlay').hidden=true},250)}
$('menuBtn').onclick=openMenu;$('overlay').onclick=closeMenu;$('drawerClose').onclick=closeMenu;
$('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.act;
  if(a==='home'||a==='calc')show('calc');
  else if(a==='journal')show('journal');
  else if(a==='settings')show('settings');
  else if(a==='broker')show('broker');
  else if(a==='live'){show('calc');const c=$('c_s_live');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(a==='about')show('about');
  else if(a==='test'){$('tr').textContent=tests();$('tr').hidden=false}
});

FP.mod('js/core/router.js');
