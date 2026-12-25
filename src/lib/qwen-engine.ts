// @ts-nocheck
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { applyTheme, getStoredTheme, resolveTheme, toggleTheme } from "@/lib/theme";
import { initHeroSequence } from "@/lib/hero-sequence";
import { blogPosts } from "@/lib/blog";

export type QwenConfig = {
  email?: string;
  formEndpoint?: string;
  /** Public Web3Forms access key (safe for client-side use). */
  web3formsKey?: string;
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
  email: userConfig.email ?? "connect@tecpify.com",
  formEndpoint: userConfig.formEndpoint ?? "",
  web3formsKey: userConfig.web3formsKey ?? "",
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const coarsePointer = matchMedia('(pointer: coarse)').matches;
const isMobile = matchMedia('(max-width: 768px)').matches;
const isNarrow = matchMedia('(max-width: 1023px)').matches;
const useDesktopChrome = finePointer && !isNarrow && !coarsePointer;
document.documentElement.classList.toggle('is-touch', coarsePointer || isMobile);
document.documentElement.classList.toggle('is-narrow', isNarrow);

const hasGSAP = typeof gsap !== 'undefined';
const hasST = hasGSAP && typeof ScrollTrigger !== 'undefined';
if (hasST) {
  gsap.registerPlugin(ScrollTrigger);
  /* Mobile URL-bar resize thrash makes scrub/pin stutter — ignore it. */
  ScrollTrigger.config({ ignoreMobileResize: true });
}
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

cleanups.push(initHeroSequence({ reduced, isMobile, scrollAnim }));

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
let lenisTicker = null;
if (!reduced && typeof Lenis !== 'undefined' && hasGSAP) {
  /*
   * Keep Lenis for silky desktop wheel + anchor jumps.
   * On touch/narrow: shorter easing, no touch takeover (native finger scroll),
   * so GSAP scrub + video don't fight the browser compositor.
   */
  lenis = new Lenis({
    autoRaf: false,
    lerp: isMobile || coarsePointer ? 0.28 : 0.24,
    smoothWheel: true,
    syncTouch: false,
    touchMultiplier: 1,
    wheelMultiplier: 0.95,
    autoResize: true,
  });
  if (hasST) lenis.on('scroll', ScrollTrigger.update);
  lenisTicker = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(lenisTicker);
  /* Lenis + GSAP stay in sync when lag smoothing is disabled. */
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  document.documentElement.classList.add('lenis');
  cleanups.push(() => {
    if (lenisTicker) gsap.ticker.remove(lenisTicker);
    document.documentElement.classList.remove('lenis', 'lenis-smooth');
  });
}
function scrollToEl(el){
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-h-scrolled').trim();
  const navOffset = (parseFloat(raw) || 104) + 8;
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
  if (lenis) lenis.scrollTo(y, { duration: isMobile || coarsePointer ? 0.9 : 1.15 });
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
  const stuck = $$('[data-reveal], .pillar, .svc-shell, .svc-visual, .work-info, #services .section-sub, #about .kicker, #about .lead, .svc-head, .svc-info h3, .svc-desc, .svc-feats, .svc-cta, [data-split] .twi, .cta-kicker, .cta-title, .cta-copy, .cta-buttons, #contactForm .field, #contactForm .form-submit, .hero-kicker, .hero-title .w');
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
  if (hasST) {
    ScrollTrigger.refresh();
    trackTimeout(() => ScrollTrigger.refresh(), isMobile ? 180 : 140);
  }
  // Safety nets: in-view first, then everything so nothing stays blank
  trackTimeout(() => forceVisibleContent(false), 1600);
  trackTimeout(() => forceVisibleContent(true), 4000);
}
$('#loaderSkip').addEventListener('click',()=>{ if(filmTl)filmTl.progress(1); killLoader(); });
const introSeen = (() => {
  try { return sessionStorage.getItem('tecpify-intro-seen') === '1'; } catch { return false; }
})();
trackTimeout(killLoader, introSeen ? 400 : 2200);
if (introSeen) {
  killLoader();
} else if (animate) {
  gsap.set('.loader-logo',{ clipPath:'inset(0 0 100% 0)', autoAlpha:0 });
  gsap.set('.loader-word .lwi',{ yPercent:110 });
  gsap.set('.loader-tag span',{ autoAlpha:0, y:10 });
  gsap.set('.ls-draw',{ strokeDasharray:1, strokeDashoffset:1 });
  gsap.set('.loader-skip',{ autoAlpha:0 });
  filmTl = gsap.timeline({ defaults:{ ease:'power3.out' } });
  filmTl.to('.loader-skip',{ autoAlpha:1, duration:.25 },.08)
    .to('.ls-draw',{ strokeDashoffset:0, duration:.45, stagger:.08, ease:'power2.inOut' },.08)
    .fromTo('#loaderSweep',{ x:-260 },{ x:260, duration:.4, ease:'power2.inOut' },.42)
    .to('.loader-symbol',{ autoAlpha:.22, scale:.92, duration:.28 },.62)
    .to('.loader-logo',{ autoAlpha:1, clipPath:'inset(0 0 0% 0)', duration:.38, ease:'power3.inOut' },.64)
    .to('.loader-word .lwi',{ yPercent:0, duration:.32, stagger:.06 },.66)
    .to('.loader-tag span',{ autoAlpha:1, y:0, duration:.22, stagger:.012 },.82)
    .to('.loader-stage,.loader-tag,.loader-skip',{ autoAlpha:0, y:-16, duration:.22, ease:'power2.in' },1.05)
    .add(()=>{ loader.style.transition='none'; gsap.to(loader,{ yPercent:-100, duration:.38, ease:'power4.inOut', onComplete:killLoader }); },1.12);
} else {
  addEventListener('load',()=>trackTimeout(killLoader,80));
  trackTimeout(killLoader,400);
}
try { sessionStorage.setItem('tecpify-intro-seen', '1'); } catch {}

/* ================= HERO INTRO + SCROLL ================= */
if (animate) {
  gsap.set('.hero-copy.is-active .hero-title .w',{ yPercent: isMobile ? 80 : 120, rotationX: isMobile ? 0 : -50 });
  gsap.set('.hero-copy.is-active .hero-kicker',{ autoAlpha:0, y: isMobile ? 16 : 26 });
}
function showHeroCopy(clipId){
  const copies = $$('.hero-copy');
  copies.forEach((copy) => {
    const active = copy.getAttribute('data-hero-copy') === String(clipId);
    copy.classList.toggle('is-active', active);
    copy.hidden = !active;
  });
  const active = $('.hero-copy.is-active');
  if (!active) return;
  const words = $$('.hero-title .w', active);
  const kicker = $('.hero-kicker', active);
  if (!animate) {
    gsap.set([kicker, ...words], { autoAlpha: 1, y: 0, yPercent: 0, rotationX: 0 });
    return;
  }
  gsap.fromTo(kicker, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power3.out' });
  gsap.fromTo(words, { yPercent: 90, rotationX: isMobile ? 0 : -40 }, { yPercent: 0, rotationX: 0, duration: .7, stagger: .05, ease: 'power4.out' });
  words.forEach((w) => { if (w.classList.contains('gold-text')) w.classList.add('sheen'); });
}
function heroIntro(){
  if (!animate || heroPlayed) return;
  heroPlayed=true;
  const tl=gsap.timeline({
    defaults:{ ease:'power3.out' },
    onComplete:() => forceVisibleContent(false),
  });
  tl.to('.hero-copy.is-active .hero-kicker',{ autoAlpha:1, y:0, duration: isMobile ? .45 : .7 })
    .to('.hero-copy.is-active .hero-title .w',{ yPercent:0, rotationX:0, duration: isMobile ? .7 : 1.1, stagger: isMobile ? .05 : .08, ease:'power4.out' },'-=.35')
    .add(()=>$$('.hero-copy.is-active .hero-title .gold-text').forEach(w=>w.classList.add('sheen')),'-=.25');
  /* Hard fallback if the timeline is interrupted (Strict Mode / tab switch). */
  trackTimeout(() => {
    gsap.set(['.hero-copy.is-active .hero-kicker','.hero-copy.is-active .hero-title .w'], {
      autoAlpha: 1, y: 0, yPercent: 0, rotationX: 0, clearProps: 'transform'
    });
  }, isMobile ? 1600 : 2800);
}
const onHeroClipChange = (event) => {
  const clipId = event?.detail?.clipId || 1;
  if (!heroPlayed && clipId === 1) return;
  showHeroCopy(clipId);
};
window.addEventListener('hero-clip-change', onHeroClipChange);
cleanups.push(() => window.removeEventListener('hero-clip-change', onHeroClipChange));

/* ================= PROGRESS / SCROLL STAGE FOUNDATION / NAV ================= */
const progressBar = $('#progressBar');
const navLinks = $$('.nav-link');
const STORY_CHAPTERS = ['home', 'about', 'services', 'work', 'blog', 'contact'];
let activeChapter = '';

function setActiveChapter(id) {
  if (!id || id === activeChapter) return;
  activeChapter = id;
  document.body.dataset.chapter = id;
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
 * Active chapter + progress update for header nav.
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
  watchStage($('#blog'), 'blog');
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

if (animate && useDesktopChrome) {
  const cursor=$('#cursor'),dot=$('#cursorDot'),ring=$('#cursorRing');
  document.body.classList.add('has-cursor');
  let tx=innerWidth/2,ty=innerHeight/2,dx=tx,dy=ty,rx=tx,ry=ty,scale=1,target=1,seen=false;
  const move=e=>{tx=e.clientX;ty=e.clientY;if(!seen){seen=true;gsap.to(cursor,{autoAlpha:1,duration:.3});}};
  /* VIEW uses CSS size (not transform scale) so the label stays sharp. */
  const over=e=>{const v=e.target.closest('[data-cursor="view"]');const i=e.target.closest('a,button,select,input,textarea,.faq-q');cursor.classList.toggle('is-view',!!v);target=v?1:i?1.5:1;};
  addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerover',over,{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>gsap.to(cursor,{autoAlpha:0,duration:.25}));
  document.documentElement.addEventListener('pointerenter',()=>{if(seen)gsap.to(cursor,{autoAlpha:1,duration:.25});});
  const tick=()=>{dx+=(tx-dx)*.55;dy+=(ty-dy)*.55;rx+=(tx-rx)*.17;ry+=(ty-ry)*.17;scale+=(target-scale)*.18;dot.style.transform='translate3d('+dx+'px,'+dy+'px,0)';ring.style.transform='translate3d('+rx+'px,'+ry+'px,0) scale('+scale.toFixed(3)+')';};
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
    /* Scrub lines are cheap on desktop; on phones use a one-shot reveal. */
    if (isMobile) {
      gsap.fromTo($('i',line),{scaleX:0},{scaleX:1,duration:.7,ease:'power2.out',scrollTrigger:{trigger:sec,start:'top 88%',once:true}});
      gsap.fromTo($('b',line),{rotate:45,scale:0},{rotate:225,scale:1,duration:.55,ease:'power2.out',scrollTrigger:{trigger:sec,start:'top 82%',once:true}});
    } else {
      gsap.fromTo($('i',line),{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:sec,start:'top 92%',end:'top 45%',scrub:1}});
      gsap.fromTo($('b',line),{rotate:45,scale:0},{rotate:225,scale:1,ease:'none',scrollTrigger:{trigger:sec,start:'top 80%',end:'top 40%',scrub:1}});
    }
  });
  const a1=$('.ambient .a1'),a2=$('.ambient .a2');
  if (!isMobile && a1 && a2) {
    $$('main > section').forEach((sec,i)=>ScrollTrigger.create({trigger:sec,start:'top 60%',end:'bottom 60%',
      onEnter:()=>shift(i),onEnterBack:()=>shift(i)}));
    function shift(i){const e=i%2===0;
      gsap.to(a1,{xPercent:e?-16:8,yPercent:e?10:-5,opacity:e?.45:.25,duration:1.4,ease:'power2.out',overwrite:'auto'});
      gsap.to(a2,{xPercent:e?12:-7,yPercent:e?-8:7,opacity:e?.25:.45,duration:1.4,ease:'power2.out',overwrite:'auto'});}
  }
  $$('[data-reveal]').forEach((el) => revealOnScroll(el, { y: isMobile ? 28 : 44, duration: isMobile ? 0.75 : 1.05, start: "top 90%" }));
  $$('[data-reveal-group]').forEach((g) => revealOnScroll(g.children, { y: isMobile ? 32 : 50, duration: isMobile ? 0.7 : 1, stagger: isMobile ? 0.08 : 0.12, trigger: g, start: "top 88%" }));
  $$('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);
    ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>{const o={v:0};gsap.to(o,{v:end,duration:2.2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)});}});});
}

/* ================= ABOUT ================= */
const aboutSec = $('#about');
const pillars = $$('.pillar');
const pillarsRoot = $('.pillars');
const pillarsLineFill = $('.pillars-line i');
const aboutVisual = $('.about-visual');
const aboutImgPrimary = aboutVisual?.querySelector('[data-about-primary]');
const aboutImgSecondary = aboutVisual?.querySelector('[data-about-secondary]');
const ABOUT_TEAM_IMG = '/assets/about/team-group.jpg';
const ABOUT_TEAM_ALT = 'Tecpify team working in a conference room — three men and two women in branded polos';
let aboutActiveIndex = -1;
let aboutPinnedIndex = null;
let aboutImgFlip = false;

function setAboutImage(src, alt){
  if (!aboutImgPrimary || !aboutImgSecondary || !src) return;
  const shown = aboutImgFlip ? aboutImgSecondary : aboutImgPrimary;
  const hidden = aboutImgFlip ? aboutImgPrimary : aboutImgSecondary;
  if (shown.getAttribute('src') === src) {
    if (alt != null && !shown.hasAttribute('aria-hidden')) shown.setAttribute('alt', alt);
    return;
  }
  hidden.setAttribute('src', src);
  if (alt != null) {
    hidden.setAttribute('alt', alt);
    hidden.removeAttribute('aria-hidden');
    shown.setAttribute('aria-hidden', 'true');
    shown.setAttribute('alt', '');
  }
  hidden.classList.add('is-shown');
  shown.classList.remove('is-shown');
  aboutImgFlip = !aboutImgFlip;
}

function lineProgressForIndex(index){
  const n = pillars.length;
  if (n <= 1) return 1;
  return Math.max(0, Math.min(1, index / (n - 1)));
}

function setActivePillar(index, { syncImage = true, animateLine = true } = {}){
  if (!pillars.length) return;
  const i = Math.max(0, Math.min(pillars.length - 1, index));
  aboutActiveIndex = i;
  pillars.forEach((p, idx) => {
    const on = idx === i;
    p.classList.toggle('is-active', on);
    p.classList.toggle('is-lit', idx <= i);
    p.setAttribute('aria-selected', on ? 'true' : 'false');
    p.tabIndex = on ? 0 : -1;
  });
  if (pillarsLineFill && animateLine) {
    const target = lineProgressForIndex(i);
    if (hasGSAP) {
      gsap.to(pillarsLineFill, { scaleY: target, transformOrigin: 'top', duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
    } else {
      pillarsLineFill.style.transform = 'scaleY(' + target + ')';
    }
  }
  aboutVisual?.classList.add('is-live');
  if (!syncImage) return;
  const active = pillars[i];
  const src = active?.dataset?.aboutImg || ABOUT_TEAM_IMG;
  const alt = active?.dataset?.aboutAlt || ABOUT_TEAM_ALT;
  setAboutImage(src, alt);
}

if (pillars.length) {
  const pinPillar = (index) => {
    aboutPinnedIndex = index;
    setActivePillar(index);
    pillars.forEach((p) => window.clearTimeout(p._pinTimer));
    pillars[index]._pinTimer = window.setTimeout(() => {
      aboutPinnedIndex = null;
    }, 1800);
  };
  pillars.forEach((pillar, index) => {
    const onPick = () => pinPillar(index);
    const onKey = (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      let next = index;
      if (e.key === 'ArrowDown') next = Math.min(pillars.length - 1, index + 1);
      if (e.key === 'ArrowUp') next = Math.max(0, index - 1);
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = pillars.length - 1;
      pinPillar(next);
      pillars[next]?.focus();
    };
    pillar.addEventListener('click', onPick);
    pillar.addEventListener('keydown', onKey);
    cleanups.push(() => {
      pillar.removeEventListener('click', onPick);
      pillar.removeEventListener('keydown', onKey);
      window.clearTimeout(pillar._pinTimer);
    });
  });
}

if (scrollAnim && mm && aboutSec && pillarsRoot && pillars.length) {
  const indexFromProgress = (p) => {
    const n = pillars.length;
    if (n <= 1) return 0;
    const progress = Math.max(0, Math.min(1, p));
    /* Equal dwell bands: 01 → 02 → 03, with a little early advance. */
    let idx = 0;
    for (let i = 1; i < n; i++) {
      if (progress >= (i - 0.08) / n) idx = i;
    }
    if (progress >= 0.92) idx = n - 1;
    return idx;
  };

  const applyPillarProgress = (p, { syncImage = true } = {}) => {
    /* Scroll always wins over click/keyboard temporary pin. */
    if (aboutPinnedIndex != null) {
      aboutPinnedIndex = null;
      pillars.forEach((el) => window.clearTimeout(el._pinTimer));
    }
    const progress = Math.max(0, Math.min(1, p));
    const idx = indexFromProgress(progress);
    if (idx !== aboutActiveIndex) setActivePillar(idx, { animateLine: false, syncImage });
    else {
      pillars.forEach((el, i) => {
        el.classList.toggle('is-lit', i <= idx);
        el.classList.toggle('is-active', i === idx);
      });
    }
    if (pillarsLineFill) gsap.set(pillarsLineFill, { scaleY: progress, transformOrigin: 'top' });
  };

  const buildAboutRail = (pin) => {
    if (pillarsLineFill) gsap.set(pillarsLineFill, { scaleY: 0, transformOrigin: 'top' });
    gsap.set(pillars, { autoAlpha: 1, y: 0, clearProps: 'transform' });
    setActivePillar(0, { syncImage: false });

    /*
     * Desktop: pin About until 01→02→03 finish, then release upward.
     * Mobile: longer scrub runway (stacked layout is taller than the viewport).
     */
    const st = ScrollTrigger.create({
      trigger: aboutSec,
      start: () => {
        if (!pin) return 'top 72%';
        const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h-scrolled')) || 72;
        return 'top top+=' + Math.round(navH);
      },
      end: () => '+=' + Math.round(Math.max(
        innerHeight * (pin ? 1.45 : 1.15),
        pillars.length * (pin ? 420 : 360)
      )),
      pin,
      pinSpacing: pin,
      anticipatePin: pin ? 1 : 0,
      scrub: 0.55,
      invalidateOnRefresh: true,
      onUpdate(self) { applyPillarProgress(self.progress); },
      onRefresh(self) { applyPillarProgress(self.progress, { syncImage: false }); },
      onEnter(self) { applyPillarProgress(self.progress); },
      onEnterBack(self) { applyPillarProgress(self.progress); },
      onLeave() { applyPillarProgress(1); },
      onLeaveBack() { applyPillarProgress(0, { syncImage: false }); },
    });
    requestAnimationFrame(() => applyPillarProgress(st.progress, { syncImage: false }));
    return () => st.kill();
  };

  mm.add('(min-width: 900px)', () => buildAboutRail(true));
  mm.add('(max-width: 899px)', () => buildAboutRail(false));
} else {
  /* No scroll animation — show all three highlighted. */
  setActivePillar(pillars.length - 1);
  if (pillarsLineFill) {
    pillarsLineFill.style.transformOrigin = 'top';
    pillarsLineFill.style.transform = 'scaleY(1)';
  }
  aboutVisual?.classList.add('is-live');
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
$$('.svc-img').forEach((img, index)=>{
  const stage = img.closest('.svc-visual');
  if (!stage) return;
  const ready = ()=>{ if (img.naturalWidth > 0) stage.classList.add('img-ready'); };
  /* Eager only the first card — lazy rest keeps mobile scroll lighter */
  img.loading = index === 0 ? 'eager' : 'lazy';
  img.decoding = 'async';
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
  const buildProcess = (vertical) => {
    const n = steps.length;
    const activateUpTo = (count) => {
      steps.forEach((s, i) => s.classList.toggle('active', i < count));
    };
    const syncFromProgress = (progress) => {
      const p = Math.max(0, Math.min(1, progress));
      let count = 1;
      for (let i = 1; i < n; i++) {
        if (p >= (i - 0.06) / (n - 1)) count = i + 1;
      }
      if (p >= 0.9) count = n;
      activateUpTo(count);
    };
    const applyProcessProgress = (progress) => {
      const p = Math.max(0, Math.min(1, progress));
      if (vertical) gsap.set(processLineFill, { scaleY: p, transformOrigin: 'top center' });
      else gsap.set(processLineFill, { scaleX: p, transformOrigin: 'left center' });
      syncFromProgress(p);
    };

    activateUpTo(0);
    gsap.set(processLineFill, vertical
      ? { scaleY: 0, transformOrigin: 'top center' }
      : { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(steps, { autoAlpha: 1 });
    steps.forEach((s) => {
      const parts = [$('.p-node', s), ...$$('.p-icon,h3,p', s)].filter(Boolean);
      gsap.set(parts, { autoAlpha: 1, y: 0, scale: 1, clearProps: 'opacity,visibility' });
      const node = $('.p-node', s);
      if (node) gsap.set(node, { rotation: 45 });
    });

    /* Desktop: pin Process (fits viewport) so 01→04 complete without empty black tracks.
       Mobile: scrub through the natural vertical stack. */
    const pin = !vertical;
    const st = ScrollTrigger.create({
      trigger: pin ? processSec : processRoot,
      start: () => {
        if (!pin) return 'top 78%';
        const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h-scrolled')) || 72;
        return 'top top+=' + Math.round(navH);
      },
      end: () => pin
        ? ('+=' + Math.round(Math.max(innerHeight * 0.95, 620)))
        : ('+=' + Math.round(Math.max(innerHeight * 0.85, 520))),
      pin,
      pinSpacing: pin,
      anticipatePin: pin ? 1 : 0,
      scrub: 0.65,
      invalidateOnRefresh: true,
      onUpdate(self){ applyProcessProgress(self.progress); },
      onRefresh(self){ applyProcessProgress(self.progress); },
      onEnter(self){ applyProcessProgress(self.progress); },
      onEnterBack(self){ applyProcessProgress(self.progress); },
      onLeave(){ applyProcessProgress(1); },
      onLeaveBack(){ applyProcessProgress(0); },
    });
    requestAnimationFrame(() => applyProcessProgress(st.progress));
    return () => st.kill();
  };
  mm.add('(min-width: 900px)', () => buildProcess(false));
  mm.add('(max-width: 899px)', () => buildProcess(true));
} else {
  revealProcessFallback();
}

/* ================= WORK ================= */
/* Scroll-scrubbed RTL rail: wait until the rail is centered, then
   vertical scroll drives cards right → left with per-card centering. */
const workRail = $('.work-rail');
const workViewport = workRail ? $('.work-rail-viewport', workRail) : null;
const workTrack = workRail ? $('.work-rail-track', workRail) : null;
const workCards = workTrack ? $$('.work-card', workTrack) : [];

if (scrollAnim && mm && workRail && workViewport && workTrack && workCards.length) {
  const cardCount = workCards.length;
  const lastIndex = Math.max(cardCount - 1, 1);

  /** Translate track so card[i] sits at the viewport's horizontal center. */
  const getCenterX = (index) => {
    const card = workCards[Math.max(0, Math.min(cardCount - 1, index))];
    if (!card) return 0;
    const vpW = workViewport.clientWidth;
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    return Math.round(vpW / 2 - cardCenter);
  };

  /** Enough runway so each project can be read while centered. */
  const getEnd = (vhPerCard) =>
    '+=' + Math.round(Math.max(cardCount * innerHeight * vhPerCard, innerHeight * 1.2, 720));

  const syncCardFocus = (progress) => {
    const pos = progress * lastIndex;
    const active = Math.round(pos);
    workCards.forEach((card, i) => {
      const local = Math.max(0, 1 - Math.abs(pos - i));
      card.classList.toggle('is-active', i === active);
      gsap.set(card, {
        autoAlpha: 0.48 + local * 0.52,
        scale: 0.94 + local * 0.06,
      });
    });
  };

  const buildRail = ({ pin, endMult, scrub }) => {
    const tween = gsap.fromTo(
      workTrack,
      { x: () => getCenterX(0) },
      {
        x: () => getCenterX(cardCount - 1),
        ease: 'none',
        scrollTrigger: {
          /* Trigger off the cards row so motion waits until projects sit mid-screen. */
          trigger: workViewport,
          start: 'center center',
          end: () => getEnd(endMult),
          scrub,
          pin: pin ? workRail : false,
          pinSpacing: pin,
          anticipatePin: pin ? 1 : 0,
          invalidateOnRefresh: true,
          onUpdate(self) { syncCardFocus(self.progress); },
          onRefresh(self) { syncCardFocus(self.progress); },
        },
      }
    );

    requestAnimationFrame(() => syncCardFocus(tween.scrollTrigger?.progress || 0));
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      workCards.forEach((card) => card.classList.remove('is-active'));
      gsap.set(workTrack, { clearProps: 'transform' });
      gsap.set(workCards, { clearProps: 'transform,opacity,visibility' });
    };
  };

  /* Desktop: pin once project cards hit viewport center, then scrub RTL. */
  mm.add('(min-width: 769px)', () =>
    buildRail({
      pin: true,
      endMult: 0.9,
      scrub: 0.7,
    })
  );

  /* Mobile: native horizontal snap rail — avoids long vertical scrub runways. */
  mm.add('(max-width: 768px)', () => {
    const workSec = $('#work');
    if (workSec) workSec.classList.add('work-native');
    gsap.set(workTrack, { clearProps: 'transform' });
    gsap.set(workCards, { clearProps: 'transform,opacity,visibility' });
    workCards.forEach((card) => card.classList.add('is-active'));

    const syncNativeFocus = () => {
      const vpRect = workViewport.getBoundingClientRect();
      const mid = vpRect.left + vpRect.width / 2;
      let best = 0;
      let bestDist = Infinity;
      workCards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      workCards.forEach((card, i) => card.classList.toggle('is-active', i === best));
    };

    workViewport.addEventListener('scroll', syncNativeFocus, { passive: true });
    syncNativeFocus();
    return () => {
      workViewport.removeEventListener('scroll', syncNativeFocus);
      if (workSec) workSec.classList.remove('work-native');
      workCards.forEach((card) => card.classList.remove('is-active'));
    };
  });
} else if (workCards.length) {
  gsap.set(workCards, { clearProps: 'transform,opacity,visibility' });
}

/* ================= WHY ================= */
if (scrollAnim) {
  ScrollTrigger.batch('.why-card',{start:'top 88%',once:true,onEnter:b=>{
    if (isMobile) {
      gsap.from(b,{y:28,autoAlpha:0,duration:.7,stagger:.08,ease:'power2.out',clearProps:'transform'});
      return;
    }
    gsap.from(b,{y:60,autoAlpha:0,rotationY:5,transformPerspective:1000,duration:1,stagger:.14,ease:'power3.out',clearProps:'transform'});
    b.forEach((card,i)=>{
      gsap.from($('.why-icon',card),{scale:.4,rotation:-12,autoAlpha:0,duration:.9,delay:.2+i*.1,ease:'back.out(1.9)'});
      gsap.fromTo($('.sweep',card),{xPercent:-160},{xPercent:560,duration:1.3,delay:.5+i*.14,ease:'power2.inOut'});
      gsap.from($$('h3,p,.why-num',card),{y:18,autoAlpha:0,stagger:.07,duration:.6,delay:.3+i*.1,ease:'power2.out'});
    });
  }});
}
if (animate && useDesktopChrome) $$('.magnetic').forEach(btn=>{
  const s=.24;
  const xTo=gsap.quickTo(btn,'x',{duration:.4,ease:'power3'}),yTo=gsap.quickTo(btn,'y',{duration:.4,ease:'power3'});
  btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*s);yTo((e.clientY-r.top-r.height/2)*(s+.1));});
  btn.addEventListener('pointerleave',()=>{xTo(0);yTo(0);});
});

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
  alliancepay:{cat:'Web Development',title:'AlliancePay',service:'web-development',url:'https://alliance-pay-blush.vercel.app/',desc:'A modern retail POS platform for independent stores — covering checkout, inventory, employee management, loyalty, analytics, and multi-location operations in one product experience.',scope:['POS Platform','Product Marketing Site','Responsive UI','Conversion UX']},
  motorgleam:{cat:'Web Development',title:'Elite Motors',service:'web-development',url:'https://motor-gleam-site.lovable.app/',desc:'A luxury automotive dealership website with a cinematic dark hero, inventory pathways, and clear booking CTAs designed to convert premium vehicle shoppers.',scope:['Dealership Website','Luxury Branding','Inventory UX','CTA Design']},
  shipsmart:{cat:'Web Development',title:'Ship Smart Solutions',service:'web-development',url:'https://ship-smart-solution.vercel.app/',desc:'An enterprise logistics and trucking site featuring live shipment tracking UI, reefer/dry van/flatbed services, and quote-first conversion flows across all 48 states.',scope:['Logistics Website','Tracking UI','Service Architecture','Lead Generation']},
  shoppk:{cat:'Web Development',title:'Shop.pk',service:'web-development',url:'https://quick-store-zlhe.vercel.app/',desc:'A premium ecommerce experience built for curated fashion and lifestyle shopping — featuring collection browsing, lookbook storytelling, reviews, and conversion-focused product flows.',scope:['Ecommerce Storefront','Product Catalog UX','Lookbook Design','Conversion Funnels']}
};
const modal=$('#projectModal');
let modalService='other',closing=false;
function openProject(key){
  const p=PROJECTS[key],card=$('.work-card[data-project="'+key+'"]'); if(!p||!card)return;
  $('#modalMedia').innerHTML=$('.work-media',card).innerHTML;
  $('#modalCat').textContent=p.cat; $('#modalTitle').textContent=p.title; $('#modalDesc').textContent=p.desc;
  const sc=$('#modalScope'); sc.innerHTML=''; p.scope.forEach(s=>{const sp=document.createElement('span');sp.textContent=s;sc.appendChild(sp);});
  const note=$('#modalNote'); if(note){note.hidden=true;note.textContent='';}
  const live=$('#modalLive'); if(live&&p.url){live.href=p.url;live.hidden=false;} else if(live){live.hidden=true;live.removeAttribute('href');}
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

/* ================= BLOG MODAL ================= */
const blogModal=$('#blogModal');
let blogClosing=false, blogService='other';
function openBlog(slug){
  const post=blogPosts.find((item)=>item.slug===slug);
  const card=$('.blog-card[data-blog="'+slug+'"]');
  if(!post||!card||!blogModal)return;
  $('#blogModalMedia').innerHTML=$('.blog-media',card).innerHTML;
  $('#blogModalCat').textContent=post.category;
  $('#blogModalTitle').textContent=post.title;
  const body=$('#blogModalBody');
  body.innerHTML='';
  post.body.forEach((paragraph)=>{
    const p=document.createElement('p');
    p.textContent=paragraph;
    body.appendChild(p);
  });
  blogService=post.service;
  if(typeof blogModal.showModal==='function')blogModal.showModal();else blogModal.setAttribute('open','');
  if(lenis)lenis.stop(); document.body.classList.add('menu-open');
  if(animate){gsap.fromTo(blogModal,{autoAlpha:0,scale:.93,y:30},{autoAlpha:1,scale:1,y:0,duration:.6,ease:'power3.out',clearProps:'transform'});}
}
function closeBlog(){
  if(!blogModal||blogClosing)return;
  const done=()=>{if(typeof blogModal.close==='function')blogModal.close();else blogModal.removeAttribute('open');blogClosing=false;};
  if(animate){blogClosing=true;gsap.to(blogModal,{autoAlpha:0,scale:.95,y:18,duration:.32,ease:'power2.in',onComplete:()=>{gsap.set(blogModal,{clearProps:'all'});done();}});}
  else done();
}
if(blogModal){
  blogModal.addEventListener('close',()=>{document.body.classList.remove('menu-open');if(lenis&&!menuOpen)lenis.start();});
  $('#blogModalClose').addEventListener('click',closeBlog);
  $('#blogModalBack').addEventListener('click',closeBlog);
  blogModal.addEventListener('click',e=>{if(e.target===blogModal)closeBlog();});
  blogModal.addEventListener('cancel',e=>{e.preventDefault();closeBlog();});
  $('#blogModalCta').addEventListener('click',()=>{closeBlog();const s=$('#f-service');if(s)s.value=blogService;setTimeout(()=>scrollToEl($('#contact')),340);});
  $$('.blog-link, .blog-media').forEach((el)=>el.addEventListener('click',()=>openBlog(el.dataset.blog)));
}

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
  const endScrub = endDesktop ? 0.85 : false;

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

  const ctaKicker = $('.cta-kicker', ctaSec);
  const ctaTitle = $('.cta-title', ctaSec);
  const ctaCopy = $('.cta-copy', ctaSec);
  const ctaButtons = $('.cta-buttons', ctaSec);

  if (endDesktop) {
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
  } else {
    /* Mobile: one-shot entrance — no continuous scrub while finger-scrolling. */
    revealOnScroll([ctaKicker, ctaTitle, ctaCopy, ctaButtons].filter(Boolean), {
      y: 24,
      duration: 0.7,
      stagger: 0.08,
      trigger: ctaSec,
    });
  }
}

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
    const mailtoSubject=encodeURIComponent('Project Inquiry — '+data.service+(data.company?' — '+data.company:''));
    const mailtoBody=encodeURIComponent('Name: '+data.name+'\nEmail: '+data.email+'\nCompany: '+(data.company||'—')+'\nService: '+data.service+'\nBudget: '+data.budget+'\n\nProject Details:\n'+data.details);
    const openMailto=()=>{ window.location.href='mailto:'+CONFIG.email+'?subject='+mailtoSubject+'&body='+mailtoBody; };
    btn.disabled=true;btn.style.opacity='.6';
    const endpoint=CONFIG.web3formsKey?'https://api.web3forms.com/submit':CONFIG.formEndpoint;
    if(endpoint){
      setStatus('ok','Sending your inquiry…');
      try{
        const body=CONFIG.web3formsKey?{
          access_key:CONFIG.web3formsKey,
          subject:'Project Inquiry — '+data.service+(data.company?' — '+data.company:''),
          from_name:data.name,
          email:data.email,
          replyto:data.email,
          name:data.name,
          company:data.company||'—',
          service:data.service,
          budget:data.budget,
          message:data.details,
          details:data.details
        }:data;
        const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)});
        const payload=await res.json().catch(()=>({}));
        const delivered=payload&&(payload.ok===true||payload.success===true||payload.success==='true');
        if(delivered){
          setStatus('ok','Thank you, '+data.name+'. Your inquiry has been sent to '+CONFIG.email+' — we\u2019ll get back to you within 24\u201348 hours.');
          form.reset();
        } else if(payload&&payload.fallback==='mailto'){
          openMailto();
          setStatus('ok','Opening your email app to send this inquiry to '+CONFIG.email+'.');
        } else {
          throw new Error(payload&&(payload.error||payload.message)?String(payload.error||payload.message):'');
        }
      }catch(err){
        openMailto();
        setStatus('warn','We opened your email app with the inquiry for '+CONFIG.email+'.');
      }
    } else {
      openMailto();
      setStatus('ok','Opening your email app to send this inquiry to '+CONFIG.email+'.');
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
    document.documentElement.classList.remove("is-touch", "is-narrow", "lenis", "lenis-smooth");
    document.body.classList.remove("is-loading", "menu-open", "has-cursor");
  };
}
