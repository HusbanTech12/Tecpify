import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const HERO_FRAME_COUNT = 301;
export const HERO_FRAME_DIR = "/videos/frame_video01_play";

type HeroSequenceOptions = {
  reduced: boolean;
  isMobile: boolean;
  scrollAnim: boolean;
};

const SEQUENCE_WORKER_SOURCE = `
let canvas, ctx;
const cache = new Map();
const inflight = new Set();
const queue = [];
let current = 0;
let drawn = -1;
let concurrency = 2;
let maxCached = 16;
let lookAhead = 8;
let lookBehind = 3;
let decodeW = 0;
let decodeH = 0;
let frameCount = 301;
let dirBase = "";
let disposed = false;

function frameUrl(index) {
  return dirBase + "/frame_" + String(index + 1).padStart(4, "0") + ".webp";
}

function nearestReady(index) {
  if (cache.has(index)) return index;
  for (let offset = 1; offset <= 16; offset += 1) {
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
  self.postMessage({ type: "painted", index: readyIndex });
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

async function decodeFrame(index) {
  inflight.add(index);
  try {
    const response = await fetch(frameUrl(index));
    if (!response.ok) throw new Error("frame fetch failed");
    const blob = await response.blob();
    const bitmap = decodeW > 0 && decodeH > 0
      ? await createImageBitmap(blob, { resizeWidth: decodeW, resizeHeight: decodeH, resizeQuality: "medium" })
      : await createImageBitmap(blob);
    if (disposed) {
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
    decodeFrame(index);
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

self.onmessage = (event) => {
  const msg = event.data || {};
  if (msg.type === "init") {
    canvas = msg.canvas;
    ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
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
    loadWindow(0);
    paint();
    return;
  }
  if (msg.type === "resize") {
    if (!canvas) return;
    canvas.width = msg.width;
    canvas.height = msg.height;
    decodeW = msg.decodeW;
    decodeH = msg.decodeH;
    cache.forEach((bitmap) => bitmap.close());
    cache.clear();
    drawn = -1;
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
    queue.length = 0;
    self.close();
  }
};
`;

function frameUrl(index: number) {
  const path = `${HERO_FRAME_DIR}/frame_${String(index + 1).padStart(4, "0")}.webp`;
  return new URL(path, window.location.origin).href;
}

function coverSize(srcW: number, srcH: number, dstW: number, dstH: number) {
  const scale = Math.max(dstW / srcW, dstH / srcH);
  return {
    width: Math.max(1, Math.round(srcW * scale)),
    height: Math.max(1, Math.round(srcH * scale)),
  };
}

function decodeTarget(canvasW: number, canvasH: number, isMobile: boolean) {
  const cover = coverSize(1280, 725, canvasW, canvasH);
  const maxW = isMobile ? 960 : 1280;
  const scale = Math.min(1, maxW / cover.width);
  return {
    width: Math.max(1, Math.round(cover.width * scale)),
    height: Math.max(1, Math.round(cover.height * scale)),
  };
}

function createFallbackRenderer(
  canvas: HTMLCanvasElement,
  isMobile: boolean,
  hidePoster: () => void
) {
  const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
  if (!ctx) return null;

  const lookAhead = isMobile ? 6 : 8;
  const lookBehind = isMobile ? 2 : 3;
  const maxCached = isMobile ? 12 : 16;
  const concurrency = isMobile ? 1 : 2;
  const bitmaps = new Map<number, ImageBitmap>();
  const inflight = new Set<number>();
  const queue: number[] = [];
  let currentIndex = 0;
  let drawnIndex = -1;
  let canvasW = canvas.width;
  let canvasH = canvas.height;
  let decode = decodeTarget(canvasW, canvasH, isMobile);
  let busy = 0;
  let disposed = false;

  const drawCover = (bitmap: ImageBitmap) => {
    const scale = Math.max(canvasW / bitmap.width, canvasH / bitmap.height);
    const dw = bitmap.width * scale;
    const dh = bitmap.height * scale;
    ctx.drawImage(bitmap, (canvasW - dw) / 2, (canvasH - dh) / 2, dw, dh);
  };

  const paint = () => {
    let ready = bitmaps.has(currentIndex) ? currentIndex : -1;
    if (ready < 0) {
      for (let offset = 1; offset <= 16; offset += 1) {
        if (bitmaps.has(currentIndex - offset)) {
          ready = currentIndex - offset;
          break;
        }
        if (bitmaps.has(currentIndex + offset)) {
          ready = currentIndex + offset;
          break;
        }
      }
    }
    if (ready < 0 || ready === drawnIndex) return;
    const bitmap = bitmaps.get(ready);
    if (!bitmap) return;
    drawCover(bitmap);
    drawnIndex = ready;
    hidePoster();
  };

  const pump = () => {
    if (disposed) return;
    while (busy < concurrency && queue.length) {
      const index = queue.shift();
      if (index == null) break;
      if (index < 0 || index >= HERO_FRAME_COUNT || bitmaps.has(index) || inflight.has(index)) {
        continue;
      }
      inflight.add(index);
      busy += 1;
      void fetch(frameUrl(index))
        .then((response) => response.blob())
        .then((blob) =>
          createImageBitmap(blob, {
            resizeWidth: decode.width,
            resizeHeight: decode.height,
            resizeQuality: "medium",
          })
        )
        .then((bitmap) => {
          if (disposed) {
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
      if (index < 0 || index >= HERO_FRAME_COUNT || bitmaps.has(index) || inflight.has(index)) {
        return;
      }
      if (queue.includes(index)) return;
      if (priority) queue.unshift(index);
      else queue.push(index);
    };
    enqueue(center, true);
    for (let offset = 1; offset <= lookAhead; offset += 1) enqueue(center + offset, offset <= 3);
    for (let offset = 1; offset <= lookBehind; offset += 1) enqueue(center - offset);
    pump();
    if (bitmaps.size > maxCached) {
      const ranked = [...bitmaps.keys()].sort(
        (a, b) => Math.abs(b - center) - Math.abs(a - center)
      );
      for (const index of ranked) {
        if (bitmaps.size <= maxCached) break;
        if (index === center || index === drawnIndex || index === 0) continue;
        bitmaps.get(index)?.close();
        bitmaps.delete(index);
      }
    }
  };

  return {
    resize(width: number, height: number) {
      canvas.width = width;
      canvas.height = height;
      canvasW = width;
      canvasH = height;
      decode = decodeTarget(width, height, isMobile);
      bitmaps.forEach((bitmap) => bitmap.close());
      bitmaps.clear();
      drawnIndex = -1;
      loadWindow(currentIndex);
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

export function initHeroSequence({ reduced, isMobile, scrollAnim }: HeroSequenceOptions): () => void {
  const stage = document.querySelector<HTMLElement>(".hero-stage");
  const hero = document.querySelector<HTMLElement>(".hero");
  let canvas = document.querySelector<HTMLCanvasElement>("#heroSequence");
  const poster = document.querySelector<HTMLImageElement>(".hero-poster-frame");
  if (!stage || !hero || !canvas) return () => {};

  if (canvas.dataset.seqBound === "1") {
    const fresh = canvas.cloneNode(false) as HTMLCanvasElement;
    fresh.id = "heroSequence";
    fresh.className = "hero-sequence";
    canvas.replaceWith(fresh);
    canvas = fresh;
  }

  const lookAhead = isMobile ? 6 : 8;
  const lookBehind = isMobile ? 2 : 3;
  const maxCached = isMobile ? 12 : 16;
  const concurrency = isMobile ? 1 : 2;
  const cleanups: Array<() => void> = [];

  let currentIndex = 0;
  let posterHidden = false;
  let canvasW = 0;
  let canvasH = 0;
  let worker: Worker | null = null;
  let workerUrl = "";
  let fallback: ReturnType<typeof createFallbackRenderer> = null;

  const hidePoster = () => {
    if (posterHidden || !poster) return;
    posterHidden = true;
    poster.classList.add("is-hidden");
    canvas.classList.add("is-ready");
  };

  const measureCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width || window.innerWidth));
    const height = Math.max(1, Math.round(rect.height || window.innerHeight));
    const changed = width !== canvasW || height !== canvasH;
    canvasW = width;
    canvasH = height;
    return changed;
  };

  const applyFrame = (index: number) => {
    const next = Math.max(0, Math.min(HERO_FRAME_COUNT - 1, index));
    if (next === currentIndex && posterHidden) return;
    currentIndex = next;
    if (worker) worker.postMessage({ type: "frame", index: next });
    else fallback?.setFrame(next);
  };

  measureCanvas();
  const decode = decodeTarget(canvasW, canvasH, isMobile);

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
          decodeW: decode.width,
          decodeH: decode.height,
          dirBase: new URL(HERO_FRAME_DIR, window.location.origin).href,
          concurrency,
          maxCached,
          lookAhead,
          lookBehind,
          frameCount: HERO_FRAME_COUNT,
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
    fallback?.setFrame(0);
  }

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (!measureCanvas()) return;
      const nextDecode = decodeTarget(canvasW, canvasH, isMobile);
      if (worker) {
        worker.postMessage({
          type: "resize",
          width: canvasW,
          height: canvasH,
          decodeW: nextDecode.width,
          decodeH: nextDecode.height,
        });
      } else {
        fallback?.resize(canvasW, canvasH);
      }
      applyFrame(currentIndex);
      if (scrollAnim) ScrollTrigger.refresh();
    }, 140);
  };
  window.addEventListener("resize", onResize);
  cleanups.push(() => {
    window.clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
  });

  if (reduced || !scrollAnim) {
    applyFrame(0);
  } else {
    const playhead = { frame: 0 };
    const trigger = ScrollTrigger.create({
      id: "hero-sequence",
      trigger: stage,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * (isMobile ? 4.2 : 5.6))}`,
      pin: hero,
      pinSpacing: true,
      pinType: "fixed",
      scrub: isMobile ? 0.12 : 0.18,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onToggle: (self) => {
        document.body.classList.toggle("hero-pinned", self.isActive);
      },
      onUpdate: (self) => {
        playhead.frame = self.progress * (HERO_FRAME_COUNT - 1);
      },
      onRefresh: (self) => {
        playhead.frame = self.progress * (HERO_FRAME_COUNT - 1);
        applyFrame(Math.round(playhead.frame));
      },
    });

    const tick = () => {
      applyFrame(Math.round(playhead.frame));
    };
    gsap.ticker.add(tick);

    cleanups.push(() => {
      gsap.ticker.remove(tick);
      trigger.kill();
      document.body.classList.remove("hero-pinned");
    });
    applyFrame(0);
  }

  return () => {
    cleanups.forEach((fn) => fn());
    worker?.postMessage({ type: "dispose" });
    worker?.terminate();
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    fallback?.dispose();
  };
}
