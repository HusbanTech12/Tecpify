import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type HeroClipId = 1 | 2 | 3;

type HeroClip = {
  id: HeroClipId;
  frameCount: number;
  dir: string;
  dirSm: string;
  srcW: number;
  srcH: number;
  maxDecodeW: number;
  sharp: boolean;
};

type HeroSequenceOptions = {
  reduced: boolean;
  isMobile: boolean;
  scrollAnim: boolean;
};

type BufferSettings = {
  lookAhead: number;
  lookBehind: number;
  maxCached: number;
  concurrency: number;
};

const HERO_CLIPS: HeroClip[] = [
  {
    id: 1,
    frameCount: 265,
    dir: "/videos/frame_video01_play",
    dirSm: "/videos/frame_video01_play",
    srcW: 1280,
    srcH: 725,
    maxDecodeW: 1280,
    sharp: false,
  },
  {
    id: 2,
    frameCount: 78,
    dir: "/videos/frame_video02_play",
    dirSm: "/videos/frame_video02_play_sm",
    srcW: 1440,
    srcH: 810,
    maxDecodeW: 1440,
    sharp: true,
  },
  {
    id: 3,
    frameCount: 241,
    dir: "/videos/frame_video03_play",
    dirSm: "/videos/frame_video03_play_sm",
    srcW: 1440,
    srcH: 810,
    maxDecodeW: 1440,
    sharp: true,
  },
];

const TOTAL_FRAMES = HERO_CLIPS.reduce((sum, clip) => sum + clip.frameCount, 0);
const FRAME_VERSION = "20261225-1440";

const SEQUENCE_WORKER_SOURCE = `
let canvas, ctx;
const cache = new Map();
const inflight = new Set();
const queue = [];
const prefetch = { dirBase: "", frames: new Map(), inflight: new Set(), token: 0, count: 0 };
let current = 0;
let drawn = -1;
let concurrency = 2;
let maxCached = 16;
let lookAhead = 8;
let lookBehind = 3;
let decodeW = 0;
let decodeH = 0;
let frameCount = 265;
let dirBase = "";
let sharp = false;
let disposed = false;
let clipToken = 0;
let announced = false;

function frameUrl(index) {
  return dirBase + "/frame_" + String(index + 1).padStart(4, "0") + ".webp?v=20261225-1440";
}

function nearestReady(index) {
  if (cache.has(index)) return index;
  if (cache.has(index - 1)) return index - 1;
  if (cache.has(index + 1)) return index + 1;
  if (drawn >= 0 && cache.has(drawn) && Math.abs(drawn - index) <= 8) return drawn;
  for (let offset = 2; offset <= 10; offset += 1) {
    if (cache.has(index - offset)) return index - offset;
    if (cache.has(index + offset)) return index + offset;
  }
  if (cache.has(drawn)) return drawn;
  const first = cache.keys().next();
  return first.done ? -1 : first.value;
}

function drawCover(bitmap) {
  const iw = bitmap.width;
  const ih = bitmap.height;
  if (!iw || !ih || !ctx || !canvas) return;
  const scale = Math.max(canvas.width / iw, canvas.height / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(bitmap, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
}

function paint() {
  if (disposed) return;
  const readyIndex = nearestReady(current);
  if (readyIndex < 0 || readyIndex === drawn) return;
  const bitmap = cache.get(readyIndex);
  if (!bitmap) return;
  drawCover(bitmap);
  drawn = readyIndex;
  if (!announced) {
    announced = true;
    self.postMessage({ type: "painted", index: readyIndex });
  }
}

function evictDistant(center) {
  if (cache.size <= maxCached) return;
  const ranked = [...cache.keys()].sort((a, b) => Math.abs(b - center) - Math.abs(a - center));
  for (const index of ranked) {
    if (cache.size <= maxCached) break;
    if (index === center || index === drawn || index === 0) continue;
    cache.get(index).close();
    cache.delete(index);
  }
}

async function decodeBitmap(blob) {
  if (decodeW > 0 && decodeH > 0) {
    return createImageBitmap(blob, {
      resizeWidth: decodeW,
      resizeHeight: decodeH,
      resizeQuality: sharp ? "high" : "medium",
    });
  }
  return createImageBitmap(blob);
}

async function decodeFrame(index, token) {
  inflight.add(index);
  try {
    const response = await fetch(frameUrl(index), { cache: "force-cache" });
    if (!response.ok) throw new Error("frame fetch failed");
    const blob = await response.blob();
    const bitmap = await decodeBitmap(blob);
    if (disposed || token !== clipToken) {
      bitmap.close();
    } else {
      const previous = cache.get(index);
      if (previous && previous !== bitmap) previous.close();
      cache.set(index, bitmap);
      if (Math.abs(index - current) <= 2 || drawn < 0) paint();
      evictDistant(current);
    }
  } catch (error) {}
  inflight.delete(index);
  pumpQueue();
}

function pumpQueue() {
  if (disposed) return;
  while (inflight.size < concurrency && queue.length) {
    const index = queue.shift();
    if (index == null) break;
    if (index < 0 || index >= frameCount || cache.has(index) || inflight.has(index)) continue;
    decodeFrame(index, clipToken);
  }
}

function enqueue(index, priority) {
  if (index < 0 || index >= frameCount) return;
  if (cache.has(index) || inflight.has(index)) return;
  const existing = queue.indexOf(index);
  if (existing >= 0) {
    if (!priority) return;
    queue.splice(existing, 1);
  }
  if (priority) queue.unshift(index);
  else queue.push(index);
}

function loadWindow(center) {
  enqueue(center, true);
  for (let offset = 1; offset <= lookAhead; offset += 1) enqueue(center + offset, offset <= 3);
  for (let offset = 1; offset <= lookBehind; offset += 1) enqueue(center - offset, offset <= 1);
  pumpQueue();
  evictDistant(center);
}

function resetCache() {
  cache.forEach((bitmap) => bitmap.close());
  cache.clear();
  queue.length = 0;
  drawn = -1;
}

function clearPrefetch() {
  prefetch.token += 1;
  prefetch.frames.forEach((bitmap) => bitmap.close());
  prefetch.frames.clear();
  prefetch.inflight.clear();
  prefetch.dirBase = "";
  prefetch.count = 0;
}

async function decodePrefetch(index, token, dir) {
  prefetch.inflight.add(index);
  try {
    const response = await fetch(dir + "/frame_" + String(index + 1).padStart(4, "0") + ".webp?v=20261225-1440", { cache: "force-cache" });
    if (!response.ok) throw new Error("prefetch failed");
    const blob = await response.blob();
    const bitmap = await createImageBitmap(blob);
    if (disposed || token !== prefetch.token) bitmap.close();
    else prefetch.frames.set(index, bitmap);
  } catch (error) {}
  prefetch.inflight.delete(index);
  pumpPrefetch(token, dir);
}

function pumpPrefetch(token, dir) {
  if (disposed || token !== prefetch.token) return;
  while (prefetch.inflight.size < 1 && prefetch.frames.size + prefetch.inflight.size < prefetch.count) {
    let next = -1;
    for (let i = 0; i < prefetch.count; i += 1) {
      if (!prefetch.frames.has(i) && !prefetch.inflight.has(i)) {
        next = i;
        break;
      }
    }
    if (next < 0) break;
    decodePrefetch(next, token, dir);
  }
}

function startPrefetch(dir, count) {
  if (!dir || count <= 0) return;
  if (prefetch.dirBase === dir && prefetch.count === count) return;
  clearPrefetch();
  prefetch.dirBase = dir;
  prefetch.count = count;
  pumpPrefetch(prefetch.token, dir);
}

function takePrefetch(dir) {
  if (prefetch.dirBase !== dir) return;
  prefetch.frames.forEach((bitmap, index) => {
    const previous = cache.get(index);
    if (previous && previous !== bitmap) previous.close();
    cache.set(index, bitmap);
  });
  prefetch.frames.clear();
  prefetch.dirBase = "";
  prefetch.count = 0;
}

self.onmessage = (event) => {
  const msg = event.data || {};
  if (msg.type === "init") {
    canvas = msg.canvas;
    ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = msg.sharp ? "high" : "medium";
    }
    canvas.width = msg.width;
    canvas.height = msg.height;
    decodeW = msg.decodeW;
    decodeH = msg.decodeH;
    dirBase = msg.dirBase;
    concurrency = msg.concurrency;
    maxCached = msg.maxCached;
    lookAhead = msg.lookAhead;
    lookBehind = msg.lookBehind;
    frameCount = msg.frameCount;
    sharp = !!msg.sharp;
    loadWindow(0);
    paint();
    return;
  }
  if (msg.type === "clip") {
    clipToken += 1;
    dirBase = msg.dirBase;
    frameCount = msg.frameCount;
    decodeW = msg.decodeW;
    decodeH = msg.decodeH;
    sharp = !!msg.sharp;
    if (msg.concurrency) concurrency = msg.concurrency;
    if (msg.maxCached) maxCached = msg.maxCached;
    if (msg.lookAhead) lookAhead = msg.lookAhead;
    if (msg.lookBehind) lookBehind = msg.lookBehind;
    if (ctx) ctx.imageSmoothingQuality = sharp ? "high" : "medium";
    resetCache();
    takePrefetch(dirBase);
    current = msg.index || 0;
    loadWindow(current);
    paint();
    return;
  }
  if (msg.type === "prefetch") {
    startPrefetch(msg.dirBase, msg.count || 8);
    return;
  }
  if (msg.type === "resize") {
    if (!canvas) return;
    canvas.width = msg.width;
    canvas.height = msg.height;
    decodeW = msg.decodeW;
    decodeH = msg.decodeH;
    resetCache();
    loadWindow(current);
    return;
  }
  if (msg.type === "frame") {
    current = msg.index;
    loadWindow(current);
    paint();
    return;
  }
  if (msg.type === "dispose") {
    disposed = true;
    cache.forEach((bitmap) => bitmap.close());
    cache.clear();
    clearPrefetch();
    queue.length = 0;
    self.close();
  }
};
`;

function clipForGlobalFrame(globalIndex: number) {
  let remaining = Math.max(0, globalIndex);
  for (const clip of HERO_CLIPS) {
    if (remaining < clip.frameCount) {
      return { clip, localIndex: remaining };
    }
    remaining -= clip.frameCount;
  }
  const last = HERO_CLIPS[HERO_CLIPS.length - 1];
  return { clip: last, localIndex: last.frameCount - 1 };
}

function clipDir(clip: HeroClip, isMobile: boolean) {
  return isMobile ? clip.dirSm : clip.dir;
}

function nextClip(clip: HeroClip) {
  return HERO_CLIPS.find((item) => item.id === clip.id + 1) ?? null;
}

function bufferFor(clip: HeroClip, isMobile: boolean): BufferSettings {
  if (clip.sharp) {
    return isMobile
      ? { lookAhead: 12, lookBehind: 3, maxCached: 18, concurrency: 3 }
      : { lookAhead: 18, lookBehind: 4, maxCached: 24, concurrency: 3 };
  }
  return isMobile
    ? { lookAhead: 8, lookBehind: 3, maxCached: 14, concurrency: 3 }
    : { lookAhead: 12, lookBehind: 4, maxCached: 20, concurrency: 3 };
}

function frameUrl(dir: string, index: number) {
  return `${dir}/frame_${String(index + 1).padStart(4, "0")}.webp?v=${FRAME_VERSION}`;
}

function setHeroClip(clipId: HeroClipId) {
  const root = document.documentElement;
  if (root.dataset.heroClip === String(clipId)) return;
  root.dataset.heroClip = String(clipId);
  window.dispatchEvent(new CustomEvent("hero-clip-change", { detail: { clipId } }));
}

function createFallbackRenderer(
  canvas: HTMLCanvasElement,
  isMobile: boolean,
  hidePoster: () => void
) {
  const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
  if (!ctx) return null;

  const bitmaps = new Map<number, ImageBitmap>();
  const inflight = new Set<number>();
  const queue: number[] = [];
  let clip = HERO_CLIPS[0];
  let buffer = bufferFor(clip, isMobile);
  let currentIndex = 0;
  let drawnIndex = -1;
  let canvasW = canvas.width;
  let canvasH = canvas.height;
  let busy = 0;
  let disposed = false;
  let clipToken = 0;

  const drawCover = (bitmap: ImageBitmap) => {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = clip.sharp ? "high" : "medium";
    const scale = Math.max(canvasW / bitmap.width, canvasH / bitmap.height);
    const dw = bitmap.width * scale;
    const dh = bitmap.height * scale;
    ctx.drawImage(bitmap, (canvasW - dw) / 2, (canvasH - dh) / 2, dw, dh);
  };

  const nearestReady = () => {
    if (bitmaps.has(currentIndex)) return currentIndex;
    if (bitmaps.has(currentIndex - 1)) return currentIndex - 1;
    if (bitmaps.has(currentIndex + 1)) return currentIndex + 1;
    if (drawnIndex >= 0 && bitmaps.has(drawnIndex) && Math.abs(drawnIndex - currentIndex) <= 8) {
      return drawnIndex;
    }
    for (let offset = 2; offset <= 10; offset += 1) {
      if (bitmaps.has(currentIndex - offset)) return currentIndex - offset;
      if (bitmaps.has(currentIndex + offset)) return currentIndex + offset;
    }
    return -1;
  };

  const paint = () => {
    const ready = nearestReady();
    if (ready < 0 || ready === drawnIndex) return;
    const bitmap = bitmaps.get(ready);
    if (!bitmap) return;
    drawCover(bitmap);
    drawnIndex = ready;
    hidePoster();
  };

  const pump = () => {
    if (disposed) return;
    while (busy < buffer.concurrency && queue.length) {
      const index = queue.shift();
      if (index == null) break;
      if (index < 0 || index >= clip.frameCount || bitmaps.has(index) || inflight.has(index)) {
        continue;
      }
      const token = clipToken;
      inflight.add(index);
      busy += 1;
      void fetch(frameUrl(clipDir(clip, isMobile), index), { cache: "force-cache" })
        .then((response) => {
          if (!response.ok) throw new Error("frame fetch failed");
          return response.blob();
        })
        .then((blob) => createImageBitmap(blob))
        .then((bitmap) => {
          if (disposed || token !== clipToken) {
            bitmap.close();
            return;
          }
          bitmaps.set(index, bitmap);
          paint();
        })
        .catch(() => {})
        .finally(() => {
          inflight.delete(index);
          busy = Math.max(0, busy - 1);
          pump();
        });
    }
  };

  const loadWindow = (center: number) => {
    const enqueue = (index: number, priority = false) => {
      if (index < 0 || index >= clip.frameCount || bitmaps.has(index) || inflight.has(index)) {
        return;
      }
      if (queue.includes(index)) return;
      if (priority) queue.unshift(index);
      else queue.push(index);
    };
    enqueue(center, true);
    for (let offset = 1; offset <= buffer.lookAhead; offset += 1) enqueue(center + offset, offset <= 3);
    for (let offset = 1; offset <= buffer.lookBehind; offset += 1) enqueue(center - offset);
    pump();
    if (bitmaps.size > buffer.maxCached) {
      const ranked = [...bitmaps.keys()].sort(
        (a, b) => Math.abs(b - center) - Math.abs(a - center)
      );
      for (const index of ranked) {
        if (bitmaps.size <= buffer.maxCached) break;
        if (index === center || index === drawnIndex || index === 0) continue;
        bitmaps.get(index)?.close();
        bitmaps.delete(index);
      }
    }
  };

  const resetBitmaps = () => {
    bitmaps.forEach((bitmap) => bitmap.close());
    bitmaps.clear();
    queue.length = 0;
    drawnIndex = -1;
  };

  return {
    resize(width: number, height: number) {
      canvas.width = width;
      canvas.height = height;
      canvasW = width;
      canvasH = height;
      resetBitmaps();
      loadWindow(currentIndex);
    },
    setClip(next: HeroClip, localIndex: number) {
      if (clip.id !== next.id) {
        clipToken += 1;
        clip = next;
        buffer = bufferFor(clip, isMobile);
        resetBitmaps();
      }
      currentIndex = localIndex;
      loadWindow(localIndex);
      paint();
    },
    setFrame(index: number) {
      currentIndex = index;
      loadWindow(index);
      paint();
    },
    dispose() {
      disposed = true;
      bitmaps.forEach((bitmap) => bitmap.close());
      bitmaps.clear();
      queue.length = 0;
    },
  };
}

export function initHeroSequence({
  reduced,
  isMobile,
  scrollAnim,
}: HeroSequenceOptions): () => void {
  const stage = document.querySelector<HTMLElement>(".hero-stage");
  const hero = document.querySelector<HTMLElement>(".hero");
  let canvas = document.querySelector<HTMLCanvasElement>("#heroSequence");
  const poster = document.querySelector<HTMLImageElement>(".hero-poster-frame");
  const video = document.querySelector<HTMLVideoElement>("#heroVideo");
  if (!stage || !hero || !canvas) return () => {};

  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.style.display = "none";
  }

  if (canvas.dataset.seqBound === "1") {
    const fresh = canvas.cloneNode(false) as HTMLCanvasElement;
    fresh.id = "heroSequence";
    fresh.className = "hero-sequence hero-sequence-fallback";
    canvas.replaceWith(fresh);
    canvas = fresh;
  }

  canvas.style.display = "block";

  const cleanups: Array<() => void> = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const warmed = new Set<string>();

  let currentGlobal = 0;
  let currentClip = HERO_CLIPS[0];
  let currentLocal = 0;
  let posterHidden = false;
  let canvasW = 0;
  let canvasH = 0;
  let worker: Worker | null = null;
  let workerUrl = "";
  let fallback: ReturnType<typeof createFallbackRenderer> = null;
  let prefetchedClipId = 0;

  const hidePoster = () => {
    if (posterHidden || !poster) return;
    posterHidden = true;
    poster.classList.add("is-hidden");
    canvas.classList.add("is-ready");
  };

  let preloadClipId = 0;
  let lastScrubAt = 0;
  const preloadClipFrames = (clip: HeroClip) => {
    if (preloadClipId >= clip.id) return;
    preloadClipId = clip.id;
    const dir = clipDir(clip, isMobile);
    let nextIndex = 0;
    let active = 0;
    let waitTimer = 0;
    const limit = 2;
    const pump = () => {
      if (performance.now() - lastScrubAt < 140) {
        if (!waitTimer) {
          waitTimer = window.setTimeout(() => {
            waitTimer = 0;
            pump();
          }, 180);
        }
        return;
      }
      while (active < limit && nextIndex < clip.frameCount) {
        const index = nextIndex;
        nextIndex += 1;
        const url = frameUrl(dir, index);
        if (warmed.has(url)) continue;
        warmed.add(url);
        active += 1;
        void fetch(url, { cache: "force-cache" })
          .catch(() => {})
          .finally(() => {
            active = Math.max(0, active - 1);
            pump();
          });
      }
      if (nextIndex >= clip.frameCount && active === 0) {
        const upcoming = nextClip(clip);
        if (upcoming) preloadClipFrames(upcoming);
      }
    };
    pump();
  };

  const prefetchUpcoming = (clip: HeroClip, localIndex: number) => {
    const upcoming = nextClip(clip);
    if (!upcoming) return;
    const remaining = clip.frameCount - 1 - localIndex;
    if (remaining > 24) return;
    if (prefetchedClipId === upcoming.id) return;
    prefetchedClipId = upcoming.id;
    const run = () => {
      worker?.postMessage({
        type: "prefetch",
        dirBase: new URL(clipDir(upcoming, isMobile), window.location.origin).href,
        count: 4,
      });
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(run, { timeout: 400 });
    } else {
      window.setTimeout(run, 60);
    }
  };

  const measureCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(1, rect.width || window.innerWidth);
    const cssH = Math.max(1, rect.height || window.innerHeight);
    const width = Math.max(1, Math.round(cssW * dpr));
    const height = Math.max(1, Math.round(cssH * dpr));
    const changed = width !== canvasW || height !== canvasH;
    canvasW = width;
    canvasH = height;
    return changed;
  };

  const postClip = (clip: HeroClip, localIndex: number) => {
    const buffer = bufferFor(clip, isMobile);
    if (worker) {
      worker.postMessage({
        type: "clip",
        dirBase: new URL(clipDir(clip, isMobile), window.location.origin).href,
        frameCount: clip.frameCount,
        decodeW: 0,
        decodeH: 0,
        sharp: clip.sharp,
        index: localIndex,
        concurrency: buffer.concurrency,
        maxCached: buffer.maxCached,
        lookAhead: buffer.lookAhead,
        lookBehind: buffer.lookBehind,
      });
    } else {
      fallback?.setClip(clip, localIndex);
    }
    prefetchUpcoming(clip, localIndex);
  };

  const applyGlobalFrame = (globalIndex: number) => {
    const next = Math.max(0, Math.min(TOTAL_FRAMES - 1, globalIndex));
    const mapped = clipForGlobalFrame(next);
    const clipChanged = mapped.clip.id !== currentClip.id;
    if (next === currentGlobal && posterHidden && !clipChanged) return;
    currentGlobal = next;
    currentLocal = mapped.localIndex;
    lastScrubAt = performance.now();
    if (clipChanged) {
      currentClip = mapped.clip;
      setHeroClip(currentClip.id);
      postClip(currentClip, currentLocal);
      return;
    }
    if (worker) worker.postMessage({ type: "frame", index: currentLocal });
    else fallback?.setFrame(currentLocal);
    prefetchUpcoming(currentClip, currentLocal);
  };

  measureCanvas();
  setHeroClip(1);
  const startBuffer = bufferFor(currentClip, isMobile);

  try {
    if (typeof canvas.transferControlToOffscreen === "function") {
      workerUrl = URL.createObjectURL(
        new Blob([SEQUENCE_WORKER_SOURCE], { type: "text/javascript" })
      );
      worker = new Worker(workerUrl);
      worker.onmessage = (event: MessageEvent<{ type?: string }>) => {
        if (event.data?.type === "painted") hidePoster();
      };
      const offscreen = canvas.transferControlToOffscreen();
      canvas.dataset.seqBound = "1";
      worker.postMessage(
        {
          type: "init",
          canvas: offscreen,
          width: canvasW,
          height: canvasH,
          decodeW: 0,
          decodeH: 0,
          dirBase: new URL(clipDir(currentClip, isMobile), window.location.origin).href,
          concurrency: startBuffer.concurrency,
          maxCached: startBuffer.maxCached,
          lookAhead: startBuffer.lookAhead,
          lookBehind: startBuffer.lookBehind,
          frameCount: currentClip.frameCount,
          sharp: currentClip.sharp,
        },
        [offscreen]
      );
    }
  } catch {
    worker?.terminate();
    worker = null;
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    workerUrl = "";
  }

  if (!worker) {
    canvas.width = canvasW;
    canvas.height = canvasH;
    fallback = createFallbackRenderer(canvas, isMobile, hidePoster);
    fallback?.setClip(currentClip, 0);
  }

  prefetchUpcoming(currentClip, 0);
  const startClipPreload = () => {
    const upcoming = nextClip(currentClip);
    if (upcoming) preloadClipFrames(upcoming);
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(startClipPreload, { timeout: 700 });
  } else {
    window.setTimeout(startClipPreload, 180);
  }

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (!measureCanvas()) return;
      if (worker) {
        worker.postMessage({
          type: "resize",
          width: canvasW,
          height: canvasH,
          decodeW: 0,
          decodeH: 0,
        });
      } else {
        fallback?.resize(canvasW, canvasH);
      }
      applyGlobalFrame(currentGlobal);
      if (scrollAnim) ScrollTrigger.refresh();
    }, 140);
  };
  window.addEventListener("resize", onResize);
  cleanups.push(() => {
    window.clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
  });

  const scrollDistance = () => {
    const perFrame = isMobile ? 10 : 12;
    return Math.round(TOTAL_FRAMES * perFrame);
  };

  if (reduced || !scrollAnim) {
    applyGlobalFrame(0);
  } else {
    const playhead = { frame: 0 };
    const trigger = ScrollTrigger.create({
      id: "hero-sequence",
      trigger: stage,
      start: "top top",
      end: () => `+=${scrollDistance()}`,
      pin: hero,
      pinSpacing: true,
      pinType: "fixed",
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onToggle: (self) => {
        document.body.classList.toggle("hero-pinned", self.isActive);
      },
      onUpdate: (self) => {
        playhead.frame = self.progress * (TOTAL_FRAMES - 1);
      },
      onRefresh: (self) => {
        playhead.frame = self.progress * (TOTAL_FRAMES - 1);
        applyGlobalFrame(Math.round(playhead.frame));
      },
    });

    const tick = () => {
      applyGlobalFrame(Math.round(playhead.frame));
    };
    gsap.ticker.add(tick);

    cleanups.push(() => {
      gsap.ticker.remove(tick);
      trigger.kill();
      document.body.classList.remove("hero-pinned");
    });
    applyGlobalFrame(0);
  }

  return () => {
    cleanups.forEach((fn) => fn());
    worker?.postMessage({ type: "dispose" });
    worker?.terminate();
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    fallback?.dispose();
    delete document.documentElement.dataset.heroClip;
  };
}
