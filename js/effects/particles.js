/* FOXPIPO v0.17.1 — 3D particle network (canvas 2D, no libraries)
   file: js/effects/particles.js   (styles: css/aurora.css, switches: config/app.config.js -> flags.aurora / flags.particles)
   Nodes live in 3D, slowly rotate, are drawn with perspective (size + glow by depth) and linked when close.
   Pointer / touch gives a gentle parallax. Paused when the tab is hidden; off with reduced motion; fewer nodes on weak devices. */
function initParticles(){
  const root=document.documentElement,F=FP.config.app.flags;
  if(!F.aurora)return;
  const host=$('aurora');if(!host)return;
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const weak=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=2;
  root.classList.add('fx-on');if(weak)root.classList.add('fx-low');
  if(!F.particles||reduce)return;
  const cv=document.createElement('canvas');host.appendChild(cv);const g=cv.getContext('2d');if(!g)return;
  const N=weak?40:64,LINK=weak?105:125,dpr=Math.min(window.devicePixelRatio||1,weak?1:1.5);
  let W=0,H=0,px=0,py=0,tx=0,ty=0,ang=0,run=true,last=0;
  const P=[];for(let i=0;i<N;i++)P.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*2-1,s:.5+Math.random()*1.3,k:Math.random()<.18?1:0});
  const col=n=>getComputedStyle(root).getPropertyValue(n).trim()||'#2F8CFF';
  let c1=col('--pri'),c2=col('--comp');
  function size(){const r=host.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
  function frame(t){
    if(!run){return}
    const dt=Math.min(.05,(t-last)/1000||.016);last=t;ang+=dt*.12;px+=(tx-px)*.05;py+=(ty-py)*.05;
    g.clearRect(0,0,W,H);
    const ca=Math.cos(ang),sa=Math.sin(ang),S=Math.min(W,H*1.2)*.5,pts=[];
    for(const p of P){
      let x=p.x*ca-p.z*sa,z=p.x*sa+p.z*ca,y=p.y+Math.sin(t/2600+p.s*5)*.04;
      x+=px*.18*(1+z);y+=py*.12*(1+z);
      const f=1/(1.9-z*.8);pts.push({X:W/2+x*S*1.25*f,Y:H*.42+y*S*.62*f,f,z,k:p.k,s:p.s})}
    g.lineWidth=1;
    for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
      const a=pts[i],b=pts[j],dx=a.X-b.X,dy=a.Y-b.Y,d=Math.hypot(dx,dy);
      if(d<LINK){g.globalAlpha=Math.min(.9,(1-d/LINK)*.9*Math.min(a.f,b.f)*1.5);g.strokeStyle=(a.k|b.k)?c2:c1;g.beginPath();g.moveTo(a.X,a.Y);g.lineTo(b.X,b.Y);g.stroke()}}
    for(const p of pts){const r=(1.2+p.s)*p.f*1.7;g.globalAlpha=Math.min(1,.5+p.f*.5);g.fillStyle=p.k?c2:c1;g.shadowBlur=p.k?10:6;g.shadowColor=p.k?c2:c1;g.beginPath();g.arc(p.X,p.Y,r,0,6.2832);g.fill()}
    g.shadowBlur=0;g.globalAlpha=1;
    requestAnimationFrame(frame);
  }
  size();window.addEventListener('resize',size);
  window.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
  document.addEventListener('visibilitychange',()=>{const v=!document.hidden;if(v&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!v)run=false});
  new MutationObserver(()=>{c1=col('--pri');c2=col('--comp')}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  requestAnimationFrame(frame);
}

FP.mod('js/effects/particles.js');
