// @ts-nocheck
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";

export type QwenConfig = {
  email?: string;
  formEndpoint?: string;
  heroVideo?: { mp4?: string; webm?: string };
};

/**
 * Initializes the Qwen site interactions. Call once after markup mounts.
 * Returns a cleanup function for React useEffect.
 */
export function initQwenSite(userConfig: QwenConfig = {}): () => void {
/* Reset transient DOM state for React Strict Mode remounts */
document.documentElement.classList.add("js");
document.body.classList.add("is-loading");
document.body.classList.remove("menu-open", "has-cursor");
const existingLoader = document.getElementById("loader");
if (existingLoader) {
  existingLoader.classList.remove("done");
  existingLoader.style.cssText = "";
  existingLoader.style.opacity = "";
  existingLoader.style.visibility = "";
  existingLoader.style.pointerEvents = "";
  existingLoader.style.transform = "";
}

/* ================= CONFIG ================= */
const CONFIG = {
  email: userConfig.email ?? "hello@tecpify.com",
  formEndpoint: userConfig.formEndpoint ?? "",
  heroVideo: {
    mp4: userConfig.heroVideo?.mp4 ?? "",
    webm: userConfig.heroVideo?.webm ?? "",
  },
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = matchMedia('(max-width: 768px)').matches;
const hasGSAP = typeof gsap !== 'undefined';
const hasST = hasGSAP && typeof ScrollTrigger !== 'undefined';
if (hasST) gsap.registerPlugin(ScrollTrigger);
const animate = hasGSAP && !reduced;
const scrollAnim = animate && hasST;
const $ = (s,c)=>(c||document).querySelector(s);
const $$ = (s,c)=>Array.from((c||document).querySelectorAll(s));
const mm = hasGSAP ? gsap.matchMedia() : null;
const cleanups = [];

/* ================= LENIS ================= */
let lenis = null;
if (!reduced && typeof Lenis !== 'undefined' && hasGSAP) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if (hasST) lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
function scrollToEl(el){
  const y = el.getBoundingClientRect().top + window.scrollY - 78;
  if (lenis) lenis.scrollTo(y, { duration: 1.3 });
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

/* ================= HERO FILM ================= */
const film = { scroll: 0, ready: false };
function initHeroFilm(){
  const canvas = $('#filmCanvas'), video = $('#heroVideo'), hero = $('#home');
  const show = el => { if (animate) gsap.to(el, { autoAlpha: 1, duration: 1.6, ease: 'power2.out' }); else el.style.opacity = 1; };

  if (CONFIG.heroVideo.mp4 || CONFIG.heroVideo.webm) {
    video.style.display = 'block';
    if (CONFIG.heroVideo.webm) { const s = document.createElement('source'); s.src = CONFIG.heroVideo.webm; s.type = 'video/webm'; video.appendChild(s); }
    if (CONFIG.heroVideo.mp4) { const s = document.createElement('source'); s.src = CONFIG.heroVideo.mp4; s.type = 'video/mp4'; video.appendChild(s); }
    video.addEventListener('canplay', () => { show(video); video.play().catch(()=>{}); }, { once: true });
    video.addEventListener('error', () => { video.style.display = 'none'; buildProcedural(); }, { once: true });
    video.load();
    return;
  }
  buildProcedural();

  function buildProcedural(){
    if (reduced || typeof THREE === 'undefined') { fallback2D(); return; }
    try { buildThree(); } catch (e) { fallback2D(); }
  }

  function buildThree(){
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.FogExp2(0x050505, 0.048);
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
    camera.position.set(0, .5, 11.5);

    const ec = document.createElement('canvas'); ec.width = 512; ec.height = 256;
    const g = ec.getContext('2d');
    g.fillStyle = '#050505'; g.fillRect(0, 0, 512, 256);
    const bar = (y,h,c,a)=>{ const gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(.5,c); gr.addColorStop(1,'rgba(0,0,0,0)'); g.globalAlpha=a; g.fillStyle=gr; g.fillRect(0,y,512,h); g.globalAlpha=1; };
    bar(28,26,'#E8C477',.95); bar(96,10,'#ffffff',.6); bar(150,42,'#D6A64C',.55); bar(212,16,'#8a6a2f',.6);
    const envTex = new THREE.CanvasTexture(ec);
    envTex.mapping = THREE.EquirectangularReflectionMapping; envTex.encoding = THREE.sRGBEncoding;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromEquirectangular(envTex);
    scene.environment = envRT.texture;
    envTex.dispose(); pmrem.dispose();

    scene.add(new THREE.AmbientLight(0x2a2110, .9));
    const key = new THREE.DirectionalLight(0xE8C477, 2.4); key.position.set(5,7,6); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 1.05); rim.position.set(-7,3,-5); scene.add(rim);
    const fill = new THREE.PointLight(0xD6A64C, 1.4, 40); fill.position.set(-4,-3,5); scene.add(fill);

    const gold = new THREE.MeshStandardMaterial({ color:0xD6A64C, metalness:1, roughness:.26, envMapIntensity:1.5 });
    const champ = new THREE.MeshStandardMaterial({ color:0xE8C477, metalness:1, roughness:.16, envMapIntensity:1.8 });
    const dark = new THREE.MeshStandardMaterial({ color:0x141414, metalness:.95, roughness:.42, envMapIntensity:.9 });
    const edgeMat = new THREE.LineBasicMaterial({ color:0xE8C477, transparent:true, opacity:.32 });

    function barGeo(w,h,d){
      const s = new THREE.Shape(), c = Math.min(w,h)*.32;
      s.moveTo(0,0); s.lineTo(w-c,0); s.lineTo(w,c); s.lineTo(w,h); s.lineTo(c,h); s.lineTo(0,h-c); s.closePath();
      const geo = new THREE.ExtrudeGeometry(s,{ depth:d, bevelEnabled:true, bevelThickness:.05, bevelSize:.05, bevelSegments:2, curveSegments:4 });
      geo.center(); return geo;
    }
    const geos = [];
    const cluster = new THREE.Group();
    [[3.6,.85,.7,0,1.2,0,gold],[2.7,.75,.6,.55,.25,.3,champ],[1.8,.65,.55,-.35,-.7,.6,gold]].forEach(sp=>{
      const geo = barGeo(sp[0],sp[1],sp[2]); geos.push(geo);
      const m = new THREE.Mesh(geo, sp[6]); m.position.set(sp[3],sp[4],sp[5]);
      m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,20), edgeMat));
      cluster.add(m);
    });
    cluster.position.set(isMobile ? 0 : 2.3, 0, 0);
    scene.add(cluster);

    const slabGeo = new THREE.PlaneGeometry(9,5.4); geos.push(slabGeo);
    const slab = new THREE.Mesh(slabGeo, dark);
    slab.position.set(2.2,.2,-2.7); slab.rotation.y = -.28; scene.add(slab);

    const ring = new THREE.Group();
    const rGeo = barGeo(1.1,.16,.16); geos.push(rGeo);
    for (let i=0;i<12;i++){
      const m = new THREE.Mesh(rGeo, i%3 ? dark : gold);
      const a = i/12*Math.PI*2;
      m.position.set(Math.cos(a)*4.2, Math.sin(a)*4.2, 0);
      m.rotation.z = a + Math.PI/2;
      ring.add(m);
    }
    ring.position.set(-3.6,.4,-3.2); scene.add(ring);

    const floaters = [];
    const fGeo = barGeo(.5,.28,.28); geos.push(fGeo);
    for (let i=0;i<6;i++){
      const m = new THREE.Mesh(fGeo, i%2 ? champ : gold);
      m.position.set((Math.random()-.5)*10, (Math.random()-.5)*5, -1 - Math.random()*3);
      m.rotation.set(Math.random(), Math.random(), Math.random());
      m.userData = { y:m.position.y, ph:Math.random()*6.28, sp:.4+Math.random()*.5 };
      floaters.push(m); scene.add(m);
    }

    const dustN = isMobile ? 90 : 220;
    const pos = new Float32Array(dustN*3);
    for (let i=0;i<dustN;i++){ pos[i*3]=(Math.random()-.5)*24; pos[i*3+1]=(Math.random()-.5)*12; pos[i*3+2]=-6+Math.random()*12; }
    const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(pos,3)); geos.push(dustGeo);
    const dustMat = new THREE.PointsMaterial({ color:0xE8C477, size:.035, transparent:true, opacity:.55, blending:THREE.AdditiveBlending, depthWrite:false });
    const dust = new THREE.Points(dustGeo, dustMat); scene.add(dust);

    const gc = document.createElement('canvas'); gc.width = gc.height = 128;
    const gg = gc.getContext('2d');
    const rad = gg.createRadialGradient(64,64,0,64,64,64);
    rad.addColorStop(0,'rgba(232,196,119,.85)'); rad.addColorStop(.4,'rgba(214,166,76,.28)'); rad.addColorStop(1,'rgba(0,0,0,0)');
    gg.fillStyle = rad; gg.fillRect(0,0,128,128);
    const glowTex = new THREE.CanvasTexture(gc);
    const glowMat = new THREE.SpriteMaterial({ map:glowTex, transparent:true, opacity:.5, blending:THREE.AdditiveBlending, depthWrite:false });
    const glow = new THREE.Sprite(glowMat); glow.scale.set(13,13,1); glow.position.set(2.2,.3,-3.6); scene.add(glow);

    function resize(){
      const w = hero.clientWidth, h = hero.clientHeight;
      renderer.setSize(w,h,false);
      camera.aspect = w/h; camera.updateProjectionMatrix();
    }
    resize();
    let raf = null, visible = true, t = 0, last = performance.now();
    function frame(now){
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.05,(now-last)/1000); last = now; t += dt;
      cluster.rotation.y = Math.sin(t*.12)*.2 + film.scroll*.5;
      cluster.rotation.x = Math.sin(t*.09)*.06;
      cluster.children.forEach((m,i)=>{ m.position.y += Math.sin(t*.5+i*2)*.0006; });
      ring.rotation.z += dt*.05;
      floaters.forEach(m=>{ m.position.y = m.userData.y + Math.sin(t*m.userData.sp+m.userData.ph)*.22; m.rotation.y += dt*.15; });
      dust.rotation.y = t*.02;
      camera.position.x = Math.sin(t*.07)*.5;
      camera.position.z = 11.5 - film.scroll*2.4;
      camera.position.y = .5 + film.scroll*.6;
      camera.lookAt(isMobile ? 0 : 1.2, .2, 0);
      renderer.render(scene,camera);
      if (!film.ready){ film.ready = true; show(canvas); }
    }
    function start(){ if (!raf && visible && !document.hidden){ last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop(){ if (raf){ cancelAnimationFrame(raf); raf = null; } }
    if (reduced){ renderer.render(scene,camera); show(canvas); }
    else {
      const io = new IntersectionObserver(en=>{ visible = en[0].isIntersecting; visible ? start() : stop(); });
      io.observe(hero);
      document.addEventListener('visibilitychange', ()=> document.hidden ? stop() : start());
      start();
      cleanups.push(()=>{ stop(); io.disconnect(); });
    }
    let rt; addEventListener('resize', ()=>{ clearTimeout(rt); rt = setTimeout(resize, 180); });
    cleanups.push(()=>{
      stop(); geos.forEach(g=>g.dispose());
      [gold,champ,dark,edgeMat,dustMat,glowMat].forEach(m=>m.dispose());
      glowTex.dispose(); envRT.dispose(); renderer.dispose();
    });
  }

  function fallback2D(){
    const ctx = canvas.getContext('2d');
    let w,h,raf=null,visible=true,t=0;
    const bars = Array.from({length:9},(_,i)=>({ x:Math.random(), y:.15+Math.random()*.7, w:.12+Math.random()*.2, h:.02+Math.random()*.03, ph:i*1.3, sp:.2+Math.random()*.3, a:.25+Math.random()*.4 }));
    const dust = Array.from({length:isMobile?30:60},()=>({ x:Math.random(), y:Math.random(), r:.5+Math.random()*1.4, vy:.0004+Math.random()*.001, a:.15+Math.random()*.4 }));
    function resize(){ const r=hero.getBoundingClientRect(); const dpr=Math.min(devicePixelRatio||1,2); w=r.width; h=r.height; canvas.width=w*dpr; canvas.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
    function chamfer(x,y,bw,bh){ const c=bh*.5; ctx.beginPath(); ctx.moveTo(x+c,y); ctx.lineTo(x+bw,y); ctx.lineTo(x+bw,y+bh-c); ctx.lineTo(x+bw-c,y+bh); ctx.lineTo(x,y+bh); ctx.lineTo(x,y+c); ctx.closePath(); }
    function draw(){
      ctx.clearRect(0,0,w,h);
      const glow = ctx.createRadialGradient(w*.7,h*.42,0,w*.7,h*.42,w*.4);
      glow.addColorStop(0,'rgba(214,166,76,.16)'); glow.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=glow; ctx.fillRect(0,0,w,h);
      bars.forEach(b=>{
        const y=(b.y+Math.sin(t*b.sp+b.ph)*.03)*h, x=(b.x+film.scroll*.04)*w, bw=b.w*w, bh=b.h*h;
        const gr=ctx.createLinearGradient(x,y,x+bw,y+bh);
        gr.addColorStop(0,'#F1D795'); gr.addColorStop(.5,'#D6A64C'); gr.addColorStop(1,'#7a5a22');
        ctx.globalAlpha=b.a; ctx.fillStyle=gr; ctx.shadowColor='rgba(214,166,76,.5)'; ctx.shadowBlur=22;
        chamfer(x,y,bw,bh); ctx.fill(); ctx.shadowBlur=0;
      });
      dust.forEach(p=>{ p.y-=p.vy; if(p.y<0)p.y=1; ctx.globalAlpha=p.a; ctx.fillStyle='#E8C477'; ctx.beginPath(); ctx.arc(p.x*w,p.y*h,p.r,0,6.28); ctx.fill(); });
      ctx.globalAlpha=1;
    }
    function loop(){ raf=requestAnimationFrame(loop); t+=.016; draw(); if(!film.ready){film.ready=true;show(canvas);} }
    resize();
    if (reduced){ draw(); show(canvas); }
    else {
      const io=new IntersectionObserver(en=>{ visible=en[0].isIntersecting; if(visible&&!raf&&!document.hidden)loop(); else if(!visible&&raf){cancelAnimationFrame(raf);raf=null;} });
      io.observe(hero); loop();
      document.addEventListener('visibilitychange',()=>{ if(document.hidden&&raf){cancelAnimationFrame(raf);raf=null;} else if(!document.hidden&&visible&&!raf)loop(); });
      cleanups.push(()=>{ if(raf)cancelAnimationFrame(raf); io.disconnect(); });
    }
    let rt; addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{resize();draw();},180);});
  }
}
initHeroFilm();

/* ================= TYPOGRAPHY SPLIT ================= */
function splitWords(el){
  if (el.dataset.splitDone) return $$('.twi', el);
  el.dataset.splitDone = '1';
  const walk = (node, gold) => {
    const out = document.createDocumentFragment();
    Array.from(node.childNodes).forEach(child=>{
      if (child.nodeType === 3) {
        child.textContent.split(/(\s+)/).forEach(part=>{
          if (!part) return;
          if (/^\s+$/.test(part)) { out.appendChild(document.createTextNode(' ')); return; }
          const w=document.createElement('span'); w.className='tw';
          const wi=document.createElement('span'); wi.className='twi'+(gold?' gold-text':'');
          wi.textContent=part; w.appendChild(wi); out.appendChild(w);
        });
      } else if (child.nodeType === 1) out.appendChild(walk(child, gold || child.classList.contains('gold-text')));
    });
    return out;
  };
  const frag = walk(el,false); el.textContent=''; el.appendChild(frag);
  return $$('.twi', el);
}
$$('[data-split]').forEach(el=>{
  const words = splitWords(el);
  if (scrollAnim) {
    gsap.set(words,{ yPercent:115, rotationX:-45 });
    ScrollTrigger.create({ trigger:el, start:'top 88%', once:true,
      onEnter:()=>gsap.to(words,{ yPercent:0, rotationX:0, duration:1, stagger:.055, ease:'power4.out' }) });
  }
});

/* ================= LOADER ================= */
const loader = $('#loader'), tagEl = $('#loaderTag');
'INNOVATE. AUTOMATE. GROW.'.split('').forEach(ch=>{ const s=document.createElement('span'); s.textContent=ch===' '?'\u00A0':ch; tagEl.appendChild(s); });
let loaderDone=false, heroPlayed=false, filmTl=null;
function killLoader(){
  if (loaderDone) return;
  loaderDone=true;
  loader.classList.add('done');
  document.body.classList.remove('is-loading');
  if (lenis) lenis.start();
  heroIntro();
  if (hasST) ScrollTrigger.refresh();
}
$('#loaderSkip').addEventListener('click',()=>{ if(filmTl)filmTl.progress(1); killLoader(); });
setTimeout(killLoader, 5200);
if (animate) {
  gsap.set('.loader-logo',{ clipPath:'inset(0 0 100% 0)', autoAlpha:0 });
  gsap.set('.loader-word .lwi',{ yPercent:110 });
  gsap.set('.loader-tag span',{ autoAlpha:0, y:10 });
  gsap.set('.ls-draw',{ strokeDasharray:1, strokeDashoffset:1 });
  gsap.set('.loader-skip',{ autoAlpha:0 });
  filmTl = gsap.timeline({ defaults:{ ease:'power3.out' } });
  filmTl.to('.loader-skip',{ autoAlpha:1, duration:.4 },.2)
    .to('.ls-draw',{ strokeDashoffset:0, duration:1, stagger:.15, ease:'power2.inOut' },.15)
    .fromTo('#loaderSweep',{ x:-260 },{ x:260, duration:.75, ease:'power2.inOut' },.9)
    .to('.loader-symbol',{ autoAlpha:.22, scale:.92, duration:.55 },1.35)
    .to('.loader-logo',{ autoAlpha:1, clipPath:'inset(0 0 0% 0)', duration:.8, ease:'power3.inOut' },1.4)
    .to('.loader-word .lwi',{ yPercent:0, duration:.65, stagger:.1 },1.45)
    .fromTo('#loaderSweep',{ x:-260 },{ x:260, duration:.65, ease:'power2.inOut' },1.6)
    .to('.loader-tag span',{ autoAlpha:1, y:0, duration:.35, stagger:.02 },1.9)
    .to('.loader-stage,.loader-tag,.loader-skip',{ autoAlpha:0, y:-20, duration:.4, ease:'power2.in' },2.55)
    .add(()=>{ loader.style.transition='none'; gsap.to(loader,{ yPercent:-100, duration:.8, ease:'power4.inOut', onComplete:killLoader }); },2.8);
} else {
  addEventListener('load',()=>setTimeout(killLoader,120));
  setTimeout(killLoader,800);
}

/* ================= HERO INTRO + SCROLL ================= */
if (animate) {
  gsap.set('.hero-title .w',{ yPercent:120, rotationX:-50 });
  gsap.set(['.hero-kicker','.hero-sub','.hero-ctas','.hero-scroll','.hero-badge'],{ autoAlpha:0, y:26 });
  gsap.set('.hero-underline',{ scaleX:0 });
}
function heroIntro(){
  if (!animate || heroPlayed) return;
  heroPlayed=true;
  const tl=gsap.timeline({ defaults:{ ease:'power3.out' } });
  tl.to('.hero-kicker',{ autoAlpha:1, y:0, duration:.7 })
    .to('.hero-title .w',{ yPercent:0, rotationX:0, duration:1.1, stagger:.08, ease:'power4.out' },'-=.4')
    .to('.hero-underline',{ scaleX:1, duration:.8, ease:'power2.inOut' },'-=.65')
    .to('.hero-sub',{ autoAlpha:1, y:0, duration:.8 },'-=.55')
    .to('.hero-ctas',{ autoAlpha:1, y:0, duration:.8 },'-=.5')
    .to(['.hero-scroll','.hero-badge'],{ autoAlpha:1, y:0, duration:.7, stagger:.1 },'-=.4')
    .add(()=>$$('.hero-title .gold-text').forEach(w=>w.classList.add('sheen')),'-=.3');
}
if (scrollAnim) {
  ScrollTrigger.create({
    trigger:'.hero', start:'top top', end:'bottom top', scrub:1,
    onUpdate:self=>{ film.scroll = self.progress; }
  });
  gsap.to('.hero-content',{ yPercent:-12, autoAlpha:.05, ease:'none',
    scrollTrigger:{ trigger:'.hero', start:'top top', end:'72% top', scrub:1 } });
  gsap.to('.hero-shade',{ opacity:1.15, ease:'none',
    scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1 } });
}

/* ================= PROGRESS / CURSOR / NAV ================= */
const progressBar = $('#progressBar');
if (hasST) ScrollTrigger.create({ start:0, end:'max', onUpdate:s=>progressBar.style.transform='scaleX('+s.progress+')' });
else { const u=()=>{const m=document.documentElement.scrollHeight-innerHeight;progressBar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';}; addEventListener('scroll',u,{passive:true}); u(); }

if (animate && finePointer) {
  const cursor=$('#cursor'),dot=$('#cursorDot'),ring=$('#cursorRing');
  document.body.classList.add('has-cursor');
  let tx=innerWidth/2,ty=innerHeight/2,dx=tx,dy=ty,rx=tx,ry=ty,scale=1,target=1,seen=false;
  const move=e=>{tx=e.clientX;ty=e.clientY;if(!seen){seen=true;gsap.to(cursor,{autoAlpha:1,duration:.3});}};
  const over=e=>{const v=e.target.closest('[data-cursor="view"]');const i=e.target.closest('a,button,select,input,textarea,.faq-q');cursor.classList.toggle('is-view',!!v);target=v?2.2:i?1.5:1;};
  addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerover',over,{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>gsap.to(cursor,{autoAlpha:0,duration:.25}));
  document.documentElement.addEventListener('pointerenter',()=>{if(seen)gsap.to(cursor,{autoAlpha:1,duration:.25});});
  const tick=()=>{dx+=(tx-dx)*.55;dy+=(ty-dy)*.55;rx+=(tx-rx)*.17;ry+=(ty-ry)*.17;scale+=(target-scale)*.18;dot.style.transform='translate('+dx+'px,'+dy+'px)';ring.style.transform='translate('+rx+'px,'+ry+'px) scale('+scale.toFixed(3)+')';};
  gsap.ticker.add(tick);
  cleanups.push(()=>{gsap.ticker.remove(tick);removeEventListener('pointermove',move);document.removeEventListener('pointerover',over);document.body.classList.remove('has-cursor');});
}

const nav=$('#nav');
const onScroll=()=>nav.classList.toggle('scrolled',scrollY>40);
addEventListener('scroll',onScroll,{passive:true}); onScroll();
const navLinks=$$('.nav-link');
const activeObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id));}),{rootMargin:'-40% 0px -55% 0px'});
navLinks.forEach(a=>{const s=$(a.getAttribute('href'));if(s)activeObs.observe(s);});
const toggle=$('#navToggle'),menu=$('#mobileMenu');
let menuOpen=false;
function setMenu(open){
  menuOpen=open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  menu.classList.toggle('open',open);
  menu.setAttribute('aria-hidden',String(!open));
  document.body.classList.toggle('menu-open',open);
  if(lenis)open?lenis.stop():lenis.start();
  if(open){$$('.m-link',menu).forEach((l,i)=>l.style.transitionDelay=(0.08+i*.06)+'s');setTimeout(()=>{const f=$('.m-link',menu);if(f)f.focus();},350);}
  else{$$('.m-link',menu).forEach(l=>l.style.transitionDelay='0s');toggle.focus();}
}
toggle.addEventListener('click',()=>setMenu(!menuOpen));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menuOpen)setMenu(false);
  if(e.key==='Tab'&&menuOpen){const items=$$('a,button',menu),f=items[0],l=items[items.length-1];
    if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus();}
    else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus();}}
});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const href=a.getAttribute('href'); e.preventDefault();
  if(href==='#')return;
  const target=$(href); if(!target)return;
  if(menuOpen)setMenu(false);
  if(a.dataset.service){const s=$('#f-service');if(s)s.value=a.dataset.service;}
  if(a.dataset.package){const d=$('#f-details');if(d&&!d.value)d.value="Hi Tecpify, I'm interested in the "+a.dataset.package+" package. Here's a bit about my project: ";}
  scrollToEl(target);
}));

/* ================= SECTION LINES + AMBIENT + REVEALS ================= */
if (scrollAnim) {
  $$('.section,.stats,.cta-section').forEach(sec=>{
    const line=document.createElement('div'); line.className='sec-line'; line.setAttribute('aria-hidden','true'); line.innerHTML='<i></i><b></b>'; sec.prepend(line);
    gsap.fromTo($('i',line),{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:sec,start:'top 92%',end:'top 45%',scrub:1}});
    gsap.fromTo($('b',line),{rotate:45,scale:0},{rotate:225,scale:1,ease:'none',scrollTrigger:{trigger:sec,start:'top 80%',end:'top 40%',scrub:1}});
  });
  const a1=$('.ambient .a1'),a2=$('.ambient .a2');
  $$('main > section').forEach((sec,i)=>ScrollTrigger.create({trigger:sec,start:'top 60%',end:'bottom 60%',
    onEnter:()=>shift(i),onEnterBack:()=>shift(i)}));
  function shift(i){const e=i%2===0;
    gsap.to(a1,{xPercent:e?-16:8,yPercent:e?10:-5,opacity:e?.45:.25,duration:1.4,ease:'power2.out',overwrite:'auto'});
    gsap.to(a2,{xPercent:e?12:-7,yPercent:e?-8:7,opacity:e?.25:.45,duration:1.4,ease:'power2.out',overwrite:'auto'});}
  $$('[data-reveal]').forEach(el=>gsap.from(el,{y:44,autoAlpha:0,duration:1.05,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  $$('[data-reveal-group]').forEach(g=>gsap.from(g.children,{y:50,autoAlpha:0,duration:1,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:g,start:'top 85%',once:true}}));
  gsap.from('.footer-line i',{scaleX:0,duration:1.6,ease:'power2.inOut',scrollTrigger:{trigger:'.footer',start:'top 90%',once:true}});
  gsap.to('.logo-watermark',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:1.4}});
  $$('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);
    ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>{const o={v:0};gsap.to(o,{v:end,duration:2.2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)});}});});
}

/* ================= ABOUT ================= */
const pillars=$$('.pillar');
if (scrollAnim) {
  gsap.from(pillars,{y:36,autoAlpha:0,stagger:.2,duration:.9,ease:'power3.out',
    scrollTrigger:{trigger:'.pillars',start:'top 85%',once:true,onEnter:()=>pillars.forEach((p,i)=>setTimeout(()=>p.classList.add('is-lit'),300+i*280))}});
  gsap.from('.pillars-line i',{scaleY:0,duration:1.5,ease:'power2.inOut',scrollTrigger:{trigger:'.pillars',start:'top 85%',once:true}});
  gsap.from('.about-visual',{y:50,autoAlpha:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'#about',start:'top 78%',once:true}});
  gsap.to('.about-visual',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:1.2}});
} else pillars.forEach(p=>p.classList.add('is-lit'));

/* ================= SERVICES ================= */
const svcSec = $('#services'), svcCards = $$('.svc-card');
const setSvcActive = i => svcCards.forEach((c,j)=>c.classList.toggle('is-active', j===i));
const svcStacked = () => svcSec.classList.contains('svc-stack') || svcSec.classList.contains('svc-lite');

/* premium image lifecycle: reveal on load, graceful fallback to line art */
$$('.svc-img').forEach(img=>{
  const stage = img.closest('.svc-visual');
  if (!stage) return;
  const ready = ()=>{ if (img.naturalWidth > 0) stage.classList.add('img-ready'); };
  img.loading = 'eager';
  if (img.complete) ready();
  else {
    img.addEventListener('load', ready, { once:true });
    img.addEventListener('error', ()=>{
      if (!img.dataset.fb) {
        img.dataset.fb = '1';
        img.src = img.src.replace(/\.jpg$/i, '.png');
      }
    }, { once:true });
  }
  // Cached/lazy edge cases
  requestAnimationFrame(()=>{
    if (img.complete) ready();
    else img.decode?.().then(ready).catch(()=>{});
  });
});

const svcIO = new IntersectionObserver(es=>es.forEach(en=>en.target.classList.toggle('svc-live', en.isIntersecting)), { rootMargin:'90px' });
svcCards.forEach(c=>svcIO.observe(c));
cleanups.push(()=>svcIO.disconnect());

if (scrollAnim) {
  gsap.fromTo('.services-rule i',{scaleX:0},{scaleX:1,ease:'none',
    scrollTrigger:{trigger:'#services',start:'top 70%',end:'top 20%',scrub:1}});

  const svcVariants = [
    { x:32, y:0, scale:1, rotate:0 },
    { x:0, y:0, scale:.90, rotate:0 },
    { x:0, y:26, scale:1, rotate:0 },
    { x:-30, y:0, scale:1, rotate:-2 },
    { x:0, y:0, scale:.93, rotate:0 },
    { x:24, y:0, scale:.94, rotate:3 }
  ];
  svcCards.forEach((card,i)=>{
    const shell = $('.svc-shell',card), vis = $('.svc-visual',card);
    const draws = $$('.svc-draw',card);
    draws.forEach(p=>{ try{ const L=p.getTotalLength(); p.style.strokeDasharray=L; p.style.strokeDashoffset=L; }catch(err){} });
    ScrollTrigger.create({
      trigger:card, start:'top 88%', once:true,
      onEnter:()=>{
        if (!svcStacked()) card.classList.add('is-active');
        const v = svcVariants[i % svcVariants.length];
        gsap.timeline({ defaults:{ ease:'power3.out' } })
          .from(shell,{ y:46, autoAlpha:0, duration:.85, clearProps:'transform' })
          .from($$('.svc-head, .svc-info h3, .svc-desc, .svc-feats, .svc-cta',card),
                { y:16, autoAlpha:0, duration:.6, stagger:.07 },'-=.52')
          .from(vis,{ x:v.x, y:v.y, scale:v.scale, rotate:v.rotate, autoAlpha:0, duration:.9, clearProps:'transform' },'-=.62');
        if (!vis.classList.contains('img-ready')) {
          draws.forEach((p,k)=>gsap.to(p,{ strokeDashoffset:0, duration:1.05, delay:.35+k*.12, ease:'power2.inOut',
            onComplete:()=>{ p.style.strokeDasharray='none'; } }));
        }
      }
    });
  });

  if (mm) {
    mm.add('(min-width: 1024px)', ()=>{
      svcSec.classList.add('svc-stack');
      setSvcActive(0);
      svcCards.forEach((card,i)=>{
        if (i === svcCards.length-1) return;
        const next = svcCards[i+1];
        const cfg = { trigger:next, start:'top bottom-=60', end:'top top+=130', scrub:.6, invalidateOnRefresh:true };
        gsap.to(card,{ scale:.955, y:-12, ease:'none', scrollTrigger:Object.assign({},cfg) });
        gsap.to($('.svc-dim',card),{ opacity:.5, ease:'none', scrollTrigger:Object.assign({},cfg) });
        ScrollTrigger.create({ trigger:next, start:'top 62%',
          onEnter:()=>setSvcActive(i+1), onLeaveBack:()=>setSvcActive(i) });
      });
      return ()=>{
        svcSec.classList.remove('svc-stack');
        svcCards.forEach(c=>{ gsap.set(c,{clearProps:'transform'}); gsap.set($('.svc-dim',c),{clearProps:'opacity'}); });
      };
    });
    mm.add('(min-width: 768px) and (max-width: 1023px)', ()=>{
      svcSec.classList.add('svc-lite');
      setSvcActive(0);
      svcCards.forEach((card,i)=>{
        if (i === svcCards.length-1) return;
        const next = svcCards[i+1];
        const cfg = { trigger:next, start:'top bottom-=40', end:'top top+=110', scrub:.6, invalidateOnRefresh:true };
        gsap.to(card,{ scale:.985, y:-6, ease:'none', scrollTrigger:Object.assign({},cfg) });
        gsap.to($('.svc-dim',card),{ opacity:.3, ease:'none', scrollTrigger:Object.assign({},cfg) });
        ScrollTrigger.create({ trigger:next, start:'top 64%',
          onEnter:()=>setSvcActive(i+1), onLeaveBack:()=>setSvcActive(i) });
      });
      return ()=>{
        svcSec.classList.remove('svc-lite');
        svcCards.forEach(c=>{ gsap.set(c,{clearProps:'transform'}); gsap.set($('.svc-dim',c),{clearProps:'opacity'}); });
      };
    });
    mm.add('(max-width: 767px)', ()=>{
      svcCards.forEach(c=>gsap.set(c,{clearProps:'transform'}));
      return ()=>{};
    });
  }
} else {
  svcCards.forEach(c=>c.classList.add('is-active'));
}

/* ================= PROCESS ================= */
const steps = $$('.p-step');
function revealProcessFallback(){
  steps.forEach(s=>{
    s.classList.add('active');
    const node = $('.p-node',s);
    if (node){ node.style.opacity=''; node.style.visibility=''; node.style.transform=''; }
    $$('.p-icon,h3,p',s).forEach(el=>{ el.style.opacity=''; el.style.visibility=''; el.style.transform=''; });
  });
}
if (scrollAnim && mm) {
  const buildProcess = vertical => {
    gsap.fromTo('.process-line i',
      vertical ? { scaleY:0 } : { scaleX:0 },
      Object.assign(vertical ? { scaleY:1 } : { scaleX:1 }, {
        ease:'none',
        scrollTrigger:{ trigger:'.process-steps', start:'top 84%', end:'bottom 62%', scrub:.8, invalidateOnRefresh:true }
      })
    );
    steps.forEach(s=>{
      const node = $('.p-node',s);
      const copy = $$('.p-icon,h3,p',s);
      if (node) gsap.fromTo(node,
        { scale:.45, autoAlpha:0, rotation:45 },
        { scale:1, autoAlpha:1, rotation:45, duration:.7, ease:'back.out(2)',
          scrollTrigger:{ trigger:s, start:'top 94%', once:true } });
      if (copy.length) gsap.fromTo(copy,
        { y:22, autoAlpha:0 },
        { y:0, autoAlpha:1, duration:.7, stagger:.08, delay:.1, ease:'power3.out',
          scrollTrigger:{ trigger:s, start:'top 94%', once:true },
          onComplete:()=>{ const ic=$('.p-icon',s); if(ic) ic.style.opacity=''; } });
      ScrollTrigger.create({ trigger:s, start:'top 80%',
        onEnter:()=>s.classList.add('active'),
        onLeaveBack:()=>s.classList.remove('active') });
    });
    const guard = setTimeout(()=>{
      steps.forEach(s=>{
        const r = s.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0){
          const h = $('h3',s);
          if (h && parseFloat(getComputedStyle(h).opacity) < .05){
            gsap.set([$('.p-node',s),...$$('.p-icon,h3,p',s)],{autoAlpha:1,y:0,scale:1,rotation:(el)=>el&&el.classList&&el.classList.contains('p-node')?45:0});
            s.classList.add('active');
          }
        }
      });
    }, 2600);
    return ()=>clearTimeout(guard);
  };
  mm.add('(min-width: 900px)', ()=>buildProcess(false));
  mm.add('(max-width: 899px)', ()=>buildProcess(true));
} else {
  revealProcessFallback();
}

/* ================= WORK ================= */
if (scrollAnim) {
  $$('.work-card').forEach(card=>{
    const media=$('.work-media',card);
    gsap.fromTo(media,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.15,ease:'power3.inOut',scrollTrigger:{trigger:card,start:'top 85%',once:true}});
    gsap.from($('.work-info',card),{y:40,autoAlpha:0,duration:.9,delay:.25,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 82%',once:true}});
    const mediaVisual = $('img,svg',media);
    if (mediaVisual) gsap.fromTo(mediaVisual,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:1.2}});
  });
}

/* ================= PRICING / WHY ================= */
if (scrollAnim) {
  ScrollTrigger.batch('.price-card',{start:'top 88%',once:true,onEnter:b=>{
    gsap.from(b,{y:70,autoAlpha:0,rotationX:8,transformPerspective:1100,transformOrigin:'50% 100%',duration:1.05,stagger:.12,ease:'power3.out',clearProps:'transform'});
    b.forEach((card,i)=>{
      const val=$('.price-val',card);
      gsap.from($('.price',card),{yPercent:60,autoAlpha:0,duration:.8,delay:.3+i*.08,ease:'power3.out'});
      if(val){const end=parseFloat(val.dataset.value),o={v:0};gsap.to(o,{v:end,duration:1.6,delay:.35+i*.08,ease:'power2.out',onUpdate:()=>val.textContent=Math.round(o.v)});}
      gsap.from($$('.price-features li',card),{autoAlpha:0,x:-16,stagger:.06,duration:.5,delay:.45+i*.08,ease:'power2.out'});
    });
  }});
  ScrollTrigger.batch('.why-card',{start:'top 88%',once:true,onEnter:b=>{
    gsap.from(b,{y:60,autoAlpha:0,rotationY:5,transformPerspective:1000,duration:1,stagger:.14,ease:'power3.out',clearProps:'transform'});
    b.forEach((card,i)=>{
      gsap.from($('.why-icon',card),{scale:.4,rotation:-12,autoAlpha:0,duration:.9,delay:.2+i*.1,ease:'back.out(1.9)'});
      gsap.fromTo($('.sweep',card),{xPercent:-160},{xPercent:560,duration:1.3,delay:.5+i*.14,ease:'power2.inOut'});
      gsap.from($$('h3,p,.why-num',card),{y:18,autoAlpha:0,stagger:.07,duration:.6,delay:.3+i*.1,ease:'power2.out'});
    });
  }});
}
$$('.price-card').forEach(el=>el.addEventListener('pointermove',e=>{
  const r=el.getBoundingClientRect();
  el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
  el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
},{passive:true}));
if (animate && finePointer) $$('.magnetic').forEach(btn=>{
  const s=btn.closest('.price-card')?.14:.24;
  const xTo=gsap.quickTo(btn,'x',{duration:.4,ease:'power3'}),yTo=gsap.quickTo(btn,'y',{duration:.4,ease:'power3'});
  btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*s);yTo((e.clientY-r.top-r.height/2)*(s+.1));});
  btn.addEventListener('pointerleave',()=>{xTo(0);yTo(0);});
});

/* ================= TESTIMONIALS ================= */
(function(){
  const track=$('#tTrack'); if(!track)return;
  const slides=$$('.t-slide',track),total=slides.length,dots=$('#tDots'),count=$('#tCount'),bar=$('#tBar'),quote=$('#tQuote'),slider=$('#tSlider');
  let idx=0,busy=false,pt=null,ft=null;
  for(let i=0;i<total;i++){const d=document.createElement('button');d.className='t-dot';d.setAttribute('aria-label','Go to testimonial '+(i+1));d.addEventListener('click',()=>go(i,i>idx?1:-1));dots.appendChild(d);}
  const sync=()=>{count.textContent='0'+(idx+1)+' / 0'+total;$$('button',dots).forEach((d,j)=>d.setAttribute('aria-current',String(j===idx)));};
  function progress(){
    if(pt)pt.kill(); if(ft)clearInterval(ft);
    if(reduced){bar.style.transform='scaleX(0)';return;}
    if(animate)pt=gsap.fromTo(bar,{scaleX:0},{scaleX:1,duration:6.5,ease:'none',onComplete:()=>go(idx+1,1)});
    else ft=setInterval(()=>go(idx+1,1),6500);
  }
  function go(n,dir){
    if(busy)return;
    const next=(n+total)%total;
    if(next===idx){progress();return;}
    const out=slides[idx],inc=slides[next]; idx=next; sync();
    if(!animate){out.classList.remove('active');inc.classList.add('active');progress();return;}
    busy=true; inc.classList.add('active');
    gsap.set(inc,{autoAlpha:0,x:dir*70,rotationY:dir*-7,transformPerspective:1200});
    gsap.timeline({onComplete:()=>{out.classList.remove('active');gsap.set(out,{clearProps:'all'});busy=false;}})
      .to(out,{autoAlpha:0,x:dir*-70,rotationY:dir*7,duration:.5,ease:'power2.in'},0)
      .to(inc,{autoAlpha:1,x:0,rotationY:0,duration:.75,ease:'power3.out'},.18)
      .fromTo(quote,{scale:.55,autoAlpha:0,rotation:-10},{scale:1,autoAlpha:.15,rotation:0,duration:.7,ease:'power3.out'},.2)
      .fromTo($('blockquote',inc),{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:'power2.out'},.3)
      .fromTo($$('figcaption span',inc),{y:12,autoAlpha:0},{y:0,autoAlpha:1,stagger:.08,duration:.5},.42);
    progress();
  }
  $('#tPrev').addEventListener('click',()=>go(idx-1,-1));
  $('#tNext').addEventListener('click',()=>go(idx+1,1));
  slider.addEventListener('pointerenter',()=>{if(pt)pt.pause();if(ft)clearInterval(ft);});
  slider.addEventListener('pointerleave',()=>{if(pt)pt.resume();else progress();});
  slider.addEventListener('focusin',()=>{if(pt)pt.pause();});
  slider.addEventListener('focusout',()=>{if(pt)pt.resume();});
  slider.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(idx-1,-1);if(e.key==='ArrowRight')go(idx+1,1);});
  sync(); progress();
})();

/* ================= FAQ ================= */
$$('.faq-item').forEach(item=>{
  const q=$('.faq-q',item);
  q.addEventListener('click',()=>{
    const open=item.classList.contains('open');
    $$('.faq-item.open').forEach(o=>{o.classList.remove('open');$('.faq-q',o).setAttribute('aria-expanded','false');});
    if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true');
      if(animate){gsap.from($('.faq-a-inner p',item),{y:12,autoAlpha:0,duration:.55,delay:.12,ease:'power2.out'});
        gsap.fromTo(item,{boxShadow:'0 0 0 rgba(214,166,76,0)'},{boxShadow:'0 0 40px rgba(214,166,76,.13)',duration:.6,yoyo:true,repeat:1,ease:'power2.out'});}}
  });
});

/* ================= MODAL ================= */
const PROJECTS={
  aurum:{cat:'Web Development',title:'Aurum Commerce',service:'web-development',desc:'A premium e-commerce concept focused on conversion: refined product browsing, a frictionless checkout flow, and a performance-first build targeting sub-second loads.',scope:['E-commerce UX','Custom Storefront','Performance Optimization','On-Page SEO']},
  vertex:{cat:'Branding & Creative',title:'Vertex Brand System',service:'other',desc:'A complete identity concept built on geometric precision — a chamfered symbol language, metallic palette, typography system, and modular brand guidelines.',scope:['Identity Concept','Design System','Typography','Brand Guidelines']},
  pulse:{cat:'Video Production',title:'Pulse Launch Film',service:'video',desc:'A cinematic launch-film concept combining paced editorial cuts, motion graphics, color grading, and sound design — delivered in formats for every platform.',scope:['Video Editing','Motion Graphics','Color Grading','Sound Design']},
  northbeam:{cat:'Digital Marketing',title:'Northbeam Social Campaign',service:'social',desc:'A social growth campaign concept pairing a structured content calendar with creative post design and short-form video, measured through monthly performance reporting.',scope:['Content Strategy','Creative Design','Short-Form Video','Analytics & Reporting']}
};
const modal=$('#projectModal');
let modalService='other',closing=false;
function openProject(key){
  const p=PROJECTS[key],card=$('.work-card[data-project="'+key+'"]'); if(!p||!card)return;
  $('#modalMedia').innerHTML=$('.work-media',card).innerHTML;
  $('#modalCat').textContent=p.cat; $('#modalTitle').textContent=p.title; $('#modalDesc').textContent=p.desc;
  const sc=$('#modalScope'); sc.innerHTML=''; p.scope.forEach(s=>{const sp=document.createElement('span');sp.textContent=s;sc.appendChild(sp);});
  modalService=p.service;
  if(typeof modal.showModal==='function')modal.showModal();else modal.setAttribute('open','');
  if(lenis)lenis.stop(); document.body.classList.add('menu-open');
  if(animate){gsap.fromTo(modal,{autoAlpha:0,scale:.93,y:30},{autoAlpha:1,scale:1,y:0,duration:.6,ease:'power3.out',clearProps:'transform'});
    gsap.from($$('.modal-scope span',modal),{autoAlpha:0,y:12,stagger:.06,duration:.5,delay:.25});}
}
function closeProject(){
  if(closing)return;
  const done=()=>{if(typeof modal.close==='function')modal.close();else modal.removeAttribute('open');closing=false;};
  if(animate){closing=true;gsap.to(modal,{autoAlpha:0,scale:.95,y:18,duration:.32,ease:'power2.in',onComplete:()=>{gsap.set(modal,{clearProps:'all'});done();}});}
  else done();
}
modal.addEventListener('close',()=>{document.body.classList.remove('menu-open');if(lenis&&!menuOpen)lenis.start();});
$('#modalClose').addEventListener('click',closeProject);
modal.addEventListener('click',e=>{if(e.target===modal)closeProject();});
modal.addEventListener('cancel',e=>{e.preventDefault();closeProject();});
$('#modalCta').addEventListener('click',()=>{closeProject();const s=$('#f-service');if(s)s.value=modalService;setTimeout(()=>scrollToEl($('#contact')),340);});
$$('.work-link').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project)));
$$('.work-media').forEach(m=>m.addEventListener('click',()=>openProject(m.closest('.work-card').dataset.project)));

/* ================= CTA ================= */
if (scrollAnim) {
  $$('.cta-geo .draw').forEach(p=>gsap.fromTo(p,{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.cta-section',start:'top 80%',end:'center center',scrub:1}}));
  gsap.fromTo('.cta-geo',{yPercent:8,scale:.94},{yPercent:-8,scale:1.04,ease:'none',scrollTrigger:{trigger:'.cta-section',start:'top bottom',end:'bottom top',scrub:1.2}});
  gsap.fromTo('.cta-glow',{scale:.8,opacity:.6},{scale:1.15,opacity:1,ease:'none',scrollTrigger:{trigger:'.cta-section',start:'top 80%',end:'center center',scrub:1}});
  gsap.fromTo('.cta-bridge i',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:'.cta-bridge',start:'top 95%',end:'top 55%',scrub:1}});
  gsap.fromTo('.cta-bridge b',{rotate:45,scale:0},{rotate:225,scale:1,ease:'none',scrollTrigger:{trigger:'.cta-bridge',start:'top 90%',end:'top 50%',scrub:1}});
}
function ctaParticles(){
  const canvas=$('#ctaCanvas'); if(!canvas||reduced)return;
  const ctx=canvas.getContext('2d'); let w,h,ps=[],raf=null,vis=false,t=0;
  const N=isMobile?14:28;
  function resize(){const r=canvas.parentElement.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);}
  function spawn(){ps=[];for(let i=0;i<N;i++)ps.push({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.4,vy:-(.05+Math.random()*.22),a:.1+Math.random()*.4,ph:Math.random()*6.28,sp:.004+Math.random()*.01});}
  function tick(){t++;ctx.clearRect(0,0,w,h);ps.forEach(p=>{p.y+=p.vy;if(p.y<-6){p.y=h+6;p.x=Math.random()*w;}ctx.globalAlpha=p.a*(.55+.45*Math.sin(t*p.sp+p.ph));ctx.fillStyle='#E8C477';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill();});ctx.globalAlpha=1;raf=requestAnimationFrame(tick);}
  resize();spawn();
  const io=new IntersectionObserver(en=>{vis=en[0].isIntersecting;if(vis&&!raf&&!document.hidden)raf=requestAnimationFrame(tick);else if(!vis&&raf){cancelAnimationFrame(raf);raf=null;}});
  io.observe(canvas);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=null;}else if(!document.hidden&&vis&&!raf)raf=requestAnimationFrame(tick);});
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{resize();spawn();},200);});
  cleanups.push(()=>{if(raf)cancelAnimationFrame(raf);io.disconnect();});
}
ctaParticles();

/* ================= CONTACT ================= */
if (scrollAnim) gsap.from($$('#contactForm .field,#contactForm .form-submit'),{y:30,autoAlpha:0,stagger:.09,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'#contactForm',start:'top 82%',once:true}});
(function(){
  const form=$('#contactForm'),status=$('#formStatus'),btn=$('#formSubmit'); if(!form)return;
  const fields={
    name:{el:$('#f-name'),test:v=>v.trim().length>=2},
    email:{el:$('#f-email'),test:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())},
    service:{el:$('#f-service'),test:v=>v!==''},
    details:{el:$('#f-details'),test:v=>v.trim().length>=10}
  };
  Object.values(fields).forEach(f=>['input','change'].forEach(ev=>f.el.addEventListener(ev,()=>f.el.closest('.field').classList.remove('invalid'))));
  function setStatus(type,msg){status.className='form-status show '+type;status.textContent=msg;if(animate)gsap.from(status,{y:12,autoAlpha:0,duration:.5,ease:'power2.out'});}
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(form.querySelector('[name="_gotcha"]').value)return;
    let bad=null;
    Object.values(fields).forEach(f=>{const ok=f.test(f.el.value);f.el.closest('.field').classList.toggle('invalid',!ok);if(!ok&&!bad)bad=f.el;});
    if(bad){bad.focus();setStatus('err','Please complete the highlighted fields before sending.');return;}
    const data={name:fields.name.el.value.trim(),email:fields.email.el.value.trim(),company:$('#f-company').value.trim(),
      service:fields.service.el.options[fields.service.el.selectedIndex].text,budget:$('#f-budget').value||'Not specified',details:fields.details.el.value.trim()};
    btn.disabled=true;btn.style.opacity='.6';
    if(CONFIG.formEndpoint){
      setStatus('ok','Sending your inquiry…');
      try{
        const res=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
        if(!res.ok)throw new Error();
        setStatus('ok','Thank you, '+data.name+'. Your inquiry has been sent — we\u2019ll get back to you within 24\u201348 hours.');
        form.reset();
      }catch(err){setStatus('err','Something went wrong sending your inquiry. Please email us directly at '+CONFIG.email+'.');}
    } else {
      const subject=encodeURIComponent('Project Inquiry — '+data.service+(data.company?' — '+data.company:''));
      const body=encodeURIComponent('Name: '+data.name+'\nEmail: '+data.email+'\nCompany: '+(data.company||'—')+'\nService: '+data.service+'\nBudget: '+data.budget+'\n\nProject Details:\n'+data.details);
      window.location.href='mailto:'+CONFIG.email+'?subject='+subject+'&body='+body;
      setStatus('warn','No form backend is connected on this preview yet, so your email app has been opened with the inquiry pre-filled. You can also reach us directly at '+CONFIG.email+'.');
    }
    btn.disabled=false;btn.style.opacity='';
  });
})();

/* ================= REFRESH + CLEANUP ================= */
if (hasST) {
  addEventListener('load',()=>ScrollTrigger.refresh());
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ScrollTrigger.refresh());
}
  return () => {
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore */
      }
    });
    if (mm) mm.revert();
    if (hasST) ScrollTrigger.getAll().forEach((st) => st.kill());
    if (lenis) lenis.destroy();
    document.body.classList.remove("is-loading", "menu-open", "has-cursor");
  };
}
