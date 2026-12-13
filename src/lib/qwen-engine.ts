// @ts-nocheck
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { applyTheme, getStoredTheme, resolveTheme, toggleTheme } from "@/lib/theme";

export type QwenConfig = {
  email?: string;
  formEndpoint?: string;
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
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroVideo = document.querySelector(".hero-video");
if (heroVideo instanceof HTMLVideoElement && reduced) {
  heroVideo.pause();
  heroVideo.removeAttribute("autoplay");
}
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
const timeouts = [];
const trackTimeout = (fn, ms) => {
  const id = setTimeout(fn, ms);
  timeouts.push(id);
  return id;
};

/**
 * Hide → show when visible. Uses IntersectionObserver (not ScrollTrigger) so
 * Lenis / layout shifts can't leave content stuck at opacity:0.
 */
function revealOnScroll(targets, { y = 40, duration = 1, stagger = 0, ease = "power3.out", delay = 0, trigger, onEnter } = {}) {
  const els = gsap.utils.toArray(targets).filter(Boolean);
  if (!els.length) return;
  if (!animate) {
    onEnter?.();
    return;
  }
  gsap.set(els, { y, autoAlpha: 0 });
  const rootEl = (typeof trigger === "string" ? $(trigger) : trigger) || els[0];
  let done = false;
  const play = () => {
    if (done) return;
    done = true;
    io.disconnect();
    gsap.to(els, {
      y: 0,
      autoAlpha: 1,
      duration,
      stagger,
      delay,
      ease,
      overwrite: "auto",
      clearProps: "transform",
    });
    onEnter?.();
  };
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) play();
    },
    { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
  );
  io.observe(rootEl);
  cleanups.push(() => io.disconnect());
  // Safety: if already on screen (or IO missed), force show shortly
  trackTimeout(() => {
    const r = rootEl.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) play();
  }, 2500);
}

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
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-h-scrolled').trim();
  const navOffset = (parseFloat(raw) || 104) + 8;
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
  if (lenis) lenis.scrollTo(y, { duration: 1.25 });
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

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
  if (animate) {
    gsap.set(words,{ yPercent:115, rotationX:-45 });
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      splitIO.disconnect();
      gsap.to(words,{ yPercent:0, rotationX:0, duration:1, stagger:.055, ease:'power4.out' });
    };
    const splitIO = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) play(); },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" }
    );
    splitIO.observe(el);
    cleanups.push(() => splitIO.disconnect());
    trackTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) play();
    }, 2500);
  }
});

/* ================= LOADER ================= */
const loader = $('#loader'), tagEl = $('#loaderTag');
'INNOVATE. AUTOMATE. GROW.'.split('').forEach(ch=>{ const s=document.createElement('span'); s.textContent=ch===' '?'\u00A0':ch; tagEl.appendChild(s); });
let loaderDone=false, heroPlayed=false, filmTl=null;
function forceVisibleContent(all = false){
  if (!hasGSAP) return;
  const vh = window.innerHeight * 1.05;
  const stuck = $$('[data-reveal], .pillar, .svc-shell, .svc-visual, .work-info, #services .section-sub, #about .kicker, #about .lead, .svc-head, .svc-info h3, .svc-desc, .svc-feats, .svc-cta, [data-split] .twi, .cta-kicker, .cta-title, .cta-copy, .cta-buttons, #contactForm .field, #contactForm .form-submit');
  stuck.forEach((el)=>{
    if (!all && el.getBoundingClientRect().top > vh) return;
    const op = parseFloat(getComputedStyle(el).opacity);
    const vis = getComputedStyle(el).visibility;
    if (op < 0.05 || vis === 'hidden') {
      gsap.set(el, { autoAlpha: 1, y: 0, x: 0, scale: 1, rotate: 0, yPercent: 0, rotationX: 0, clearProps: 'transform' });
    }
  });
  $$('.svc-card').forEach((c)=>{
    if (all || c.getBoundingClientRect().top <= vh) c.classList.add('is-active');
  });
}
function killLoader(){
  if (loaderDone) return;
  loaderDone=true;
  loader.classList.add('done');
  document.body.classList.remove('is-loading');
  if (lenis) lenis.start();
  heroIntro();
  if (hasST) ScrollTrigger.refresh();
  // Safety nets: in-view first, then everything so nothing stays blank
  trackTimeout(() => forceVisibleContent(false), 1600);
  trackTimeout(() => forceVisibleContent(true), 4000);
}
$('#loaderSkip').addEventListener('click',()=>{ if(filmTl)filmTl.progress(1); killLoader(); });
trackTimeout(killLoader, 5200);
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
  addEventListener('load',()=>trackTimeout(killLoader,120));
  trackTimeout(killLoader,800);
}

/* ================= HERO INTRO + SCROLL ================= */
if (animate) {
  gsap.set('.hero-title .w',{ yPercent:120, rotationX:-50 });
  gsap.set(['.hero-kicker','.hero-sub','.hero-ctas'],{ autoAlpha:0, y:26 });
}
function heroIntro(){
  if (!animate || heroPlayed) return;
  heroPlayed=true;
  const tl=gsap.timeline({ defaults:{ ease:'power3.out' } });
  tl.to('.hero-kicker',{ autoAlpha:1, y:0, duration:.7 })
    .to('.hero-title .w',{ yPercent:0, rotationX:0, duration:1.1, stagger:.08, ease:'power4.out' },'-=.4')
    .to('.hero-sub',{ autoAlpha:1, y:0, duration:.8 },'-=.55')
    .to('.hero-ctas',{ autoAlpha:1, y:0, duration:.8 },'-=.5')
    .add(()=>$$('.hero-title .gold-text').forEach(w=>w.classList.add('sheen')),'-=.3');
}

/* ================= PROGRESS / SCROLL STAGE FOUNDATION / NAV ================= */
const progressBar = $('#progressBar');
const navLinks = $$('.nav-link');
const chapterDots = $$('[data-chapter-dot]');
const STORY_CHAPTERS = ['home', 'about', 'services', 'work', 'contact'];
let activeChapter = '';

function setActiveChapter(id) {
  if (!id || id === activeChapter) return;
  activeChapter = id;
  document.body.dataset.chapter = id;
  chapterDots.forEach((dot) => dot.classList.toggle('is-on', dot.getAttribute('data-chapter-dot') === id));
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
}

function setStageProgress(id, progress) {
  const p = Math.max(0, Math.min(1, progress));
  document.documentElement.style.setProperty('--stage-' + id, p.toFixed(4));
  if (id === activeChapter) {
    document.documentElement.style.setProperty('--stage-progress', p.toFixed(4));
  }
}

if (hasST) ScrollTrigger.create({ start:0, end:'max', onUpdate:s=>progressBar.style.transform='scaleX('+s.progress+')' });
else { const u=()=>{const m=document.documentElement.scrollHeight-innerHeight;progressBar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';}; addEventListener('scroll',u,{passive:true}); u(); }

/**
 * Scroll stage tracking — chapters stay free-scrolling (no pin runway).
 * Active chapter + progress update for nav dots only.
 */
if (scrollAnim && hasST) {
  const triggers = [];
  const watchStage = (el, id) => {
    if (!el) return;
    triggers.push(
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => setActiveChapter(id),
        onEnterBack: () => setActiveChapter(id),
        onToggle: (self) => el.classList.toggle('is-stage-active', self.isActive),
        onUpdate: (self) => setStageProgress(id, self.progress),
      })
    );
  };

  watchStage($('#home'), 'home');
  watchStage($('#about'), 'about');
  watchStage($('#services'), 'services');
  watchStage($('#work'), 'work');
  watchStage($('#contact'), 'contact');

  setActiveChapter('home');
  setStageProgress('home', 0);

  cleanups.push(() => {
    triggers.forEach((t) => t.kill());
    STORY_CHAPTERS.forEach((id) => {
      document.documentElement.style.removeProperty('--stage-' + id);
      const el = $('#' + id);
      if (el) el.classList.remove('is-stage-active');
    });
    document.documentElement.style.removeProperty('--stage-progress');
  });
} else {
  setActiveChapter('home');
}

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

/* ================= THEME TOGGLE ================= */
applyTheme(resolveTheme(getStoredTheme()));
const onThemeToggle = () => {
  toggleTheme();
  if (hasST) requestAnimationFrame(() => ScrollTrigger.refresh());
};
$$('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', onThemeToggle);
  cleanups.push(() => btn.removeEventListener('click', onThemeToggle));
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
  $$('.section:not(#about),.cta-section').forEach(sec=>{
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
  $$('[data-reveal]').forEach((el) => revealOnScroll(el, { y: 44, duration: 1.05, start: "top 90%" }));
  $$('[data-reveal-group]').forEach((g) => revealOnScroll(g.children, { y: 50, duration: 1, stagger: 0.12, trigger: g, start: "top 88%" }));
  gsap.fromTo(".footer-line i", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "power2.inOut", scrollTrigger: { trigger: ".footer", start: "top 90%", once: true } });
  $$('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);
    ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>{const o={v:0};gsap.to(o,{v:end,duration:2.2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)});}});});
}

/* ================= ABOUT ================= */
const pillars=$$('.pillar');
const pillarsRoot = $('.pillars');
const pillarsLineFill = $('.pillars-line i');
function lightPillarsUpTo(count){
  pillars.forEach((p,i)=>p.classList.toggle('is-lit', i < count));
}
function syncPillarsFromProgress(progress){
  if (!pillars.length) return;
  const last = Math.max(pillars.length - 1, 1);
  let count = 1;
  for (let i = 1; i < pillars.length; i++) {
    if (progress + 0.001 >= i / last) count = i + 1;
  }
  lightPillarsUpTo(count);
}
if (scrollAnim && pillarsRoot && pillarsLineFill && pillars.length) {
  revealOnScroll(pillars, {
    y: 36,
    duration: 0.9,
    stagger: 0.2,
    trigger: ".pillars",
    start: "top 88%",
  });
  lightPillarsUpTo(0);
  gsap.set(pillarsLineFill, { scaleY: 0, transformOrigin: "top" });
  gsap.fromTo(pillarsLineFill,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: pillarsRoot,
        start: "top 72%",
        end: "bottom 38%",
        scrub: 0.55,
        invalidateOnRefresh: true,
        onUpdate(self){ syncPillarsFromProgress(self.progress); },
        onEnter(self){ syncPillarsFromProgress(self.progress); },
        onEnterBack(self){ syncPillarsFromProgress(self.progress); },
        onLeave(){ lightPillarsUpTo(pillars.length); },
        onLeaveBack(){ lightPillarsUpTo(0); },
      },
    }
  );
} else {
  lightPillarsUpTo(pillars.length);
  if (pillarsLineFill) pillarsLineFill.style.transform = "none";
}

/* ================= SERVICES ================= */
const svcSec = $('#services'), svcCards = $$('.svc-card');
const svcSceneIndex = $('#svcSceneIndex');
const padScene = (n) => String(n).padStart(2, '0');
const setSvcActive = (i) => {
  svcCards.forEach((c, j) => c.classList.toggle('is-active', j === i));
  if (svcSceneIndex) {
    svcSceneIndex.textContent = padScene(i + 1) + ' / ' + padScene(svcCards.length || 6);
  }
};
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
    const bits = $$('.svc-head, .svc-info h3, .svc-desc, .svc-feats, .svc-cta',card);
    const draws = $$('.svc-draw',card);
    draws.forEach(p=>{ try{ const L=p.getTotalLength(); p.style.strokeDasharray=L; p.style.strokeDashoffset=L; }catch(err){} });
    const v = svcVariants[i % svcVariants.length];
    gsap.set(shell, { y: 46, autoAlpha: 0 });
    gsap.set(bits, { y: 16, autoAlpha: 0 });
    if (vis) gsap.set(vis, { x: v.x, y: v.y, scale: v.scale, rotate: v.rotate, autoAlpha: 0 });
    let played = false;
    const playCard = () => {
      if (played) return;
      played = true;
      cardIO.disconnect();
      if (!svcStacked()) card.classList.add('is-active');
      gsap.timeline({ defaults:{ ease:'power3.out' } })
        .to(shell,{ y:0, autoAlpha:1, duration:.85, clearProps:'transform' })
        .to(bits, { y:0, autoAlpha:1, duration:.6, stagger:.07 },'-=.52')
        .to(vis,{ x:0, y:0, scale:1, rotate:0, autoAlpha:1, duration:.9, clearProps:'transform' },'-=.62');
      if (vis && !vis.classList.contains('img-ready')) {
        draws.forEach((p,k)=>gsap.to(p,{ strokeDashoffset:0, duration:1.05, delay:.35+k*.12, ease:'power2.inOut',
          onComplete:()=>{ p.style.strokeDasharray='none'; } }));
      }
    };
    const cardIO = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) playCard(); },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );
    cardIO.observe(card);
    cleanups.push(() => cardIO.disconnect());
    trackTimeout(() => {
      const r = card.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) playCard();
    }, 2800);
  });

  if (mm) {
    mm.add('(min-width: 1024px)', ()=>{
      svcSec.classList.add('svc-stack');
      setSvcActive(0);
      const head = $('.svc-head-block', svcSec);
      if (head) {
        gsap.fromTo(
          head,
          { y: 0, autoAlpha: 1 },
          {
            y: -48,
            autoAlpha: 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: '#serviceStack',
              start: 'top 58%',
              end: 'top 18%',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          }
        );
      }
      svcCards.forEach((card,i)=>{
        if (i === svcCards.length-1) return;
        const next = svcCards[i+1];
        const cfg = { trigger:next, start:'top bottom-=40', end:'top top+=200', scrub:.7, invalidateOnRefresh:true };
        /* Scale/dim only — no negative y. Sticky --i offsets keep even peeks; y would lift card 05 above Digital. */
        gsap.to(card,{ scale:.928, ease:'none', scrollTrigger:Object.assign({},cfg) });
        gsap.to($('.svc-dim',card),{ opacity:.62, ease:'none', scrollTrigger:Object.assign({},cfg) });
        const img = $('.svc-img', card);
        if (img) gsap.to(img, { yPercent: 6, scale: 1.04, ease: 'none', scrollTrigger: Object.assign({}, cfg) });
        ScrollTrigger.create({ trigger:next, start:'top 58%',
          onEnter:()=>setSvcActive(i+1), onLeaveBack:()=>setSvcActive(i) });
      });
      return ()=>{
        svcSec.classList.remove('svc-stack');
        svcCards.forEach(c=>{ gsap.set(c,{clearProps:'transform'}); gsap.set($('.svc-dim',c),{clearProps:'opacity'}); const img=$('.svc-img',c); if(img) gsap.set(img,{clearProps:'transform'}); });
        if (head) gsap.set(head, { clearProps: 'transform,opacity,visibility' });
      };
    });
    mm.add('(min-width: 768px) and (max-width: 1023px)', ()=>{
      svcSec.classList.add('svc-lite');
      setSvcActive(0);
      const head = $('.svc-head-block', svcSec);
      if (head) {
        gsap.fromTo(
          head,
          { y: 0, autoAlpha: 1 },
          {
            y: -28,
            autoAlpha: 0.2,
            ease: 'none',
            scrollTrigger: {
              trigger: '#serviceStack',
              start: 'top 62%',
              end: 'top 22%',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );
      }
      svcCards.forEach((card,i)=>{
        if (i === svcCards.length-1) return;
        const next = svcCards[i+1];
        const cfg = { trigger:next, start:'top bottom-=30', end:'top top+=160', scrub:.65, invalidateOnRefresh:true };
        gsap.to(card,{ scale:.96, ease:'none', scrollTrigger:Object.assign({},cfg) });
        gsap.to($('.svc-dim',card),{ opacity:.42, ease:'none', scrollTrigger:Object.assign({},cfg) });
        ScrollTrigger.create({ trigger:next, start:'top 60%',
          onEnter:()=>setSvcActive(i+1), onLeaveBack:()=>setSvcActive(i) });
      });
      return ()=>{
        svcSec.classList.remove('svc-lite');
        svcCards.forEach(c=>{ gsap.set(c,{clearProps:'transform'}); gsap.set($('.svc-dim',c),{clearProps:'opacity'}); });
        if (head) gsap.set(head, { clearProps: 'transform,opacity,visibility' });
      };
    });
    mm.add('(max-width: 767px)', ()=>{
      svcCards.forEach(c=>gsap.set(c,{clearProps:'transform'}));
      setSvcActive(0);
      /* Mobile: no sticky pin — scene index follows card visibility */
      const mobileSceneST = svcCards.map((card, i) =>
        ScrollTrigger.create({
          trigger: card,
          start: 'top 65%',
          end: 'bottom 35%',
          onEnter: () => setSvcActive(i),
          onEnterBack: () => setSvcActive(i),
        })
      );
      if (svcSceneIndex) svcSceneIndex.style.display = 'block';
      return ()=>{
        mobileSceneST.forEach((st) => st.kill());
        if (svcSceneIndex) svcSceneIndex.style.display = '';
      };
    });
  }
} else {
  svcCards.forEach(c=>c.classList.add('is-active'));
}

/* ================= PROCESS ================= */
const steps = $$('.p-step');
const processSec = $('#process');
const processRoot = $('.process-steps');
const processLineFill = $('.process-line i');
function revealProcessFallback(){
  if (processLineFill){ processLineFill.style.transform='none'; }
  steps.forEach(s=>{
    s.classList.add('active');
    const node = $('.p-node',s);
    if (node){ node.style.opacity=''; node.style.visibility=''; node.style.transform=''; }
    $$('.p-icon,h3,p',s).forEach(el=>{ el.style.opacity=''; el.style.visibility=''; el.style.transform=''; });
  });
}
if (scrollAnim && mm && processSec && processRoot && processLineFill && steps.length) {
  const buildProcess = vertical => {
    const last = Math.max(steps.length - 1, 1);
    const activateUpTo = (count) => {
      steps.forEach((s, i) => {
        s.classList.toggle('active', i < count);
      });
    };
    /* Map scroll progress → step count: engaged → 01, then 02 / 03 / 04 with the line. */
    const syncFromProgress = (progress) => {
      let count = 1;
      for (let i = 1; i < steps.length; i++) {
        if (progress + 0.001 >= i / last) count = i + 1;
      }
      activateUpTo(count);
    };

    activateUpTo(0);
    gsap.set(processLineFill, vertical
      ? { scaleY:0, transformOrigin:'top center' }
      : { scaleX:0, transformOrigin:'left center' });

    /* Free-scroll scrub — no pin runway (keeps scroll feeling natural). */
    const stConfig = {
      trigger: processRoot,
      start: 'top 72%',
      end: 'bottom 38%',
      scrub: 0.55,
      invalidateOnRefresh: true,
    };

    gsap.fromTo(processLineFill,
      vertical ? { scaleY:0 } : { scaleX:0 },
      Object.assign(vertical ? { scaleY:1 } : { scaleX:1 }, {
        ease: 'none',
        scrollTrigger: Object.assign(stConfig, {
          onUpdate(self){ syncFromProgress(self.progress); },
          onEnter(self){ syncFromProgress(self.progress); },
          onEnterBack(self){ syncFromProgress(self.progress); },
          onLeave(){ activateUpTo(steps.length); },
          onLeaveBack(){ activateUpTo(0); },
        }),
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
    });
    const guard = trackTimeout(()=>{
      steps.forEach(s=>{
        const r = s.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0){
          const h = $('h3',s);
          if (h && parseFloat(getComputedStyle(h).opacity) < .05){
            gsap.set([$('.p-node',s),...$$('.p-icon,h3,p',s)],{autoAlpha:1,y:0,scale:1,rotation:(el)=>el&&el.classList&&el.classList.contains('p-node')?45:0});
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
    revealOnScroll($('.work-info',card), { y: 40, duration: 0.9, delay: 0.25, trigger: card, start: "top 85%" });
    const mediaVisual = $('img,svg',media);
    if (mediaVisual) gsap.fromTo(mediaVisual,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:1.2}});
  });
}

/* ================= WHY ================= */
if (scrollAnim) {
  ScrollTrigger.batch('.why-card',{start:'top 88%',once:true,onEnter:b=>{
    gsap.from(b,{y:60,autoAlpha:0,rotationY:5,transformPerspective:1000,duration:1,stagger:.14,ease:'power3.out',clearProps:'transform'});
    b.forEach((card,i)=>{
      gsap.from($('.why-icon',card),{scale:.4,rotation:-12,autoAlpha:0,duration:.9,delay:.2+i*.1,ease:'back.out(1.9)'});
      gsap.fromTo($('.sweep',card),{xPercent:-160},{xPercent:560,duration:1.3,delay:.5+i*.14,ease:'power2.inOut'});
      gsap.from($$('h3,p,.why-num',card),{y:18,autoAlpha:0,stagger:.07,duration:.6,delay:.3+i*.1,ease:'power2.out'});
    });
  }});
}
if (animate && finePointer) $$('.magnetic').forEach(btn=>{
  const s=.24;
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

/**
 * STEP 6 — Closing + contact end beat
 * CTA resolves as the story finale, then hands off into a usable contact form (no pin trap).
 */
const ctaSec = $('#cta');
const contactSec = $('#contact');
const contactForm = $('#contactForm');

function setEndBeat(on) {
  document.body.classList.toggle('is-end-beat', !!on);
}

if (scrollAnim && hasST && ctaSec) {
  const endDesktop = matchMedia('(min-width: 769px)').matches;
  const endScrub = endDesktop ? 0.85 : 0.55;

  ScrollTrigger.create({
    trigger: ctaSec,
    start: 'top 75%',
    endTrigger: contactSec || ctaSec,
    end: contactSec ? 'bottom bottom' : 'bottom top',
    onToggle: (self) => setEndBeat(self.isActive || (contactSec && contactSec.classList.contains('is-stage-active'))),
    onEnter: () => setEndBeat(true),
    onEnterBack: () => setEndBeat(true),
    onLeaveBack: () => setEndBeat(false),
  });
  if (contactSec) {
    ScrollTrigger.create({
      trigger: contactSec,
      start: 'top 70%',
      end: 'bottom bottom',
      onEnter: () => setEndBeat(true),
      onEnterBack: () => setEndBeat(true),
    });
  }

  $$('.cta-geo .draw', ctaSec).forEach((p) =>
    gsap.fromTo(
      p,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: ctaSec,
          start: 'top 82%',
          end: 'center center',
          scrub: endScrub,
        },
      }
    )
  );

  gsap.fromTo(
    '.cta-geo',
    { yPercent: 8, scale: 0.94, opacity: 0.16 },
    {
      yPercent: endDesktop ? -6 : -3,
      scale: 1.04,
      opacity: 0.32,
      ease: 'none',
      scrollTrigger: {
        trigger: ctaSec,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.1,
      },
    }
  );

  gsap.fromTo(
    '.cta-glow',
    { scale: 0.72, opacity: 0.35 },
    {
      scale: 1.2,
      opacity: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: ctaSec,
        start: 'top 85%',
        end: 'center 42%',
        scrub: endScrub,
      },
    }
  );

  const finale = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: ctaSec,
      start: 'top 78%',
      end: 'bottom 35%',
      scrub: endScrub,
      invalidateOnRefresh: true,
    },
  });

  const ctaKicker = $('.cta-kicker', ctaSec);
  const ctaTitle = $('.cta-title', ctaSec);
  const ctaCopy = $('.cta-copy', ctaSec);
  const ctaButtons = $('.cta-buttons', ctaSec);

  if (ctaKicker) finale.fromTo(ctaKicker, { y: 28, autoAlpha: 0.15 }, { y: 0, autoAlpha: 1 }, 0);
  if (ctaTitle) finale.fromTo(ctaTitle, { y: 48, autoAlpha: 0.12, scale: 0.97 }, { y: 0, autoAlpha: 1, scale: 1 }, 0.06);
  if (ctaCopy) finale.fromTo(ctaCopy, { y: 36, autoAlpha: 0.1 }, { y: 0, autoAlpha: 1 }, 0.16);
  if (ctaButtons) {
    finale.fromTo(
      ctaButtons,
      { y: 40, autoAlpha: 0.05, scale: 0.96 },
      { y: 0, autoAlpha: 1, scale: 1 },
      0.26
    );
  }
  finale.fromTo('.cta-bridge i', { scaleX: 0 }, { scaleX: 1 }, 0.42);
  finale.fromTo('.cta-bridge b', { rotate: 45, scale: 0 }, { rotate: 225, scale: 1 }, 0.5);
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

/* ================= CONTACT (usable track — no pin) ================= */
if (contactForm) {
  // Never autoAlpha-hide inputs — keep the form usable at all times.
  // Only a light shell settle so the end beat still feels intentional.
  gsap.set(contactForm, { clearProps: 'opacity,visibility' });
  $$('#contactForm .field, #contactForm .form-submit, #contactForm input, #contactForm select, #contactForm textarea, #contactForm button').forEach((el) => {
    gsap.killTweensOf(el);
    gsap.set(el, { clearProps: 'opacity,visibility,transform' });
  });

  if (scrollAnim && hasST) {
    gsap.fromTo(
      contactForm,
      { y: 28 },
      {
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: contactForm,
          start: 'top 88%',
          once: true,
        },
      }
    );
  }
}

(function(){
  const form=contactForm,status=$('#formStatus'),btn=$('#formSubmit'); if(!form)return;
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
    timeouts.forEach((id) => clearTimeout(id));
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore */
      }
    });
    if (mm) mm.revert();
    document.body.classList.remove('is-end-beat');
    if (hasGSAP) {
      // Clear leftover hide styles so React remounts don't keep opacity:0
      $$('[data-reveal], .pillar, .svc-shell, .svc-visual, .work-info, .svc-head, .svc-info h3, .svc-desc, .svc-feats, .svc-cta, .cta-kicker, .cta-title, .cta-copy, .cta-buttons, #contactForm .field, #contactForm .form-submit').forEach((el) => {
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "opacity,visibility,transform" });
      });
    }
    if (hasST) ScrollTrigger.getAll().forEach((st) => st.kill());
    if (lenis) lenis.destroy();
    document.body.classList.remove("is-loading", "menu-open", "has-cursor");
  };
}
