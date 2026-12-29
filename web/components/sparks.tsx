"use client";

import { useEffect, useRef } from "react";

type Kind = "dust" | "ember" | "weld" | "molten";

type Spark = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  drag: number;
  gravity: number;
  heat: number;
  kind: Kind;
  bounces: number;
  split: boolean;
};

type Arc = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  seed: number;
  branches: number;
  strength: number;
};

type Flash = {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  radius: number;
};

const GRAVITY = 980;
const MAX_AMBIENT = 110;
const MAX_BURST = 180;
const INTERACTIVE = "button, a, [role='button'], .holo-toggle, .client-options button";

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function sparkColor(heat: number, alpha: number) {
  let r: number;
  let g: number;
  let b: number;
  if (heat > 0.7) {
    const t = (heat - 0.7) / 0.3;
    r = 255;
    g = Math.round(178 + 72 * t);
    b = Math.round(78 + 150 * t);
  } else if (heat > 0.35) {
    const t = (heat - 0.35) / 0.35;
    r = 255;
    g = Math.round(110 + 68 * t);
    b = Math.round(32 + 46 * t);
  } else {
    const t = Math.max(0, heat / 0.35);
    r = Math.round(150 + 105 * t);
    g = Math.round(32 + 78 * t);
    b = Math.round(18 + 14 * t);
  }
  return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
}

function pickKind(): Kind {
  const roll = Math.random();
  if (roll < 0.24) return "dust";
  if (roll < 0.62) return "ember";
  if (roll < 0.89) return "weld";
  return "molten";
}

function makeSpark(x: number, y: number, vx: number, vy: number, kind: Kind): Spark {
  const maxLife =
    kind === "dust" ? rand(1.6, 3.4) :
    kind === "molten" ? rand(0.55, 1.25) :
    kind === "weld" ? rand(0.35, 1.05) :
    rand(0.5, 1.35);
  const r =
    kind === "dust" ? rand(0.35, 0.85) :
    kind === "molten" ? rand(2.1, 4.2) :
    kind === "weld" ? rand(0.7, 2.1) :
    rand(0.55, 1.5);
  return {
    x,
    y,
    px: x,
    py: y,
    vx,
    vy,
    r,
    life: maxLife,
    maxLife,
    drag: kind === "dust" ? rand(1.6, 2.5) : kind === "molten" ? rand(0.4, 0.75) : rand(0.7, 1.5),
    gravity: kind === "dust" ? -26 : kind === "molten" ? GRAVITY * 1.18 : GRAVITY,
    heat: kind === "dust" ? rand(0.35, 0.65) : rand(0.78, 1),
    kind,
    bounces: 0,
    split: false,
  };
}

function jaggedPoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  depth: number,
  jitter: number,
  seed: number,
  frame: number
): [number, number][] {
  let points: [number, number][] = [[x1, y1], [x2, y2]];
  const hash = (n: number) => {
    const v = Math.sin(n * 127.1 + seed * 311.7 + frame * 74.7) * 43758.5453;
    return (v - Math.floor(v)) * 2 - 1;
  };
  for (let d = 0; d < depth; d++) {
    const start = points[0];
    if (!start) break;
    const next: [number, number][] = [start];
    const amp = jitter / Math.pow(1.75, d);
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      if (!a || !b) continue;
      const [ax, ay] = a;
      const [bx, by] = b;
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy) || 1;
      const t = 0.5 + hash(i * 13 + d * 7) * 0.11;
      const offset = hash(i * 29 + d * 17 + 3) * amp;
      next.push([ax + dx * t - (dy / len) * offset, ay + dy * t + (dx / len) * offset]);
      next.push([bx, by]);
    }
    points = next;
  }
  return points;
}

function strokePath(ctx: CanvasRenderingContext2D, points: [number, number][]) {
  const first = points[0];
  if (!first) return;
  ctx.beginPath();
  ctx.moveTo(first[0], first[1]);
  for (let i = 1; i < points.length; i++) {
    const pt = points[i];
    if (pt) ctx.lineTo(pt[0], pt[1]);
  }
  ctx.stroke();
}

function drawArc(ctx: CanvasRenderingContext2D, arc: Arc, frame: number, scale = 1) {
  const lifeRatio = arc.life / arc.maxLife;
  const alpha = Math.min(1, lifeRatio * 1.5) * (0.68 + 0.32 * Math.sin(frame * 2.3 + arc.seed)) * scale;
  const len = Math.hypot(arc.x2 - arc.x1, arc.y2 - arc.y1);
  const main = jaggedPoints(arc.x1, arc.y1, arc.x2, arc.y2, 5, Math.min(38, len * 0.24), arc.seed, frame);

  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "#ff7a30";
  ctx.shadowBlur = 14 * scale;
  ctx.strokeStyle = `rgba(255,122,48,${(alpha * 0.16).toFixed(3)})`;
  ctx.lineWidth = 7 * arc.strength;
  strokePath(ctx, main);
  ctx.shadowBlur = 6 * scale;
  ctx.strokeStyle = `rgba(255,186,96,${(alpha * 0.55).toFixed(3)})`;
  ctx.lineWidth = 1.9 * arc.strength;
  strokePath(ctx, main);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(255,248,222,${(alpha * 0.95).toFixed(3)})`;
  ctx.lineWidth = 0.85 * arc.strength;
  strokePath(ctx, main);

  for (let b = 0; b < arc.branches; b++) {
    const idx = Math.floor(main.length * (0.25 + b * 0.24));
    const pivot = main[idx] ?? main[0];
    if (!pivot) continue;
    const [bx, by] = pivot;
    const angle = Math.atan2(arc.y2 - arc.y1, arc.x2 - arc.x1) + (b % 2 ? 0.85 : -0.85);
    const reach = len * rand(0.18, 0.45);
    const branch = jaggedPoints(
      bx,
      by,
      bx + Math.cos(angle) * reach,
      by + Math.sin(angle) * reach,
      3,
      Math.min(20, reach * 0.28),
      arc.seed + b * 19,
      frame
    );
    ctx.strokeStyle = `rgba(255,196,112,${(alpha * 0.42).toFixed(3)})`;
    ctx.lineWidth = 1 * arc.strength;
    strokePath(ctx, branch);
  }
  ctx.globalCompositeOperation = "source-over";
}

function drawSpark(ctx: CanvasRenderingContext2D, p: Spark, ratio: number, alpha: number, frame: number, index: number) {
  const heat = ratio * p.heat;
  const alive = Math.min(1, ratio * 2.2) * (0.78 + 0.22 * Math.sin(frame * 1.7 + index));
  const a = alpha * alive;
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = sparkColor(heat, a * 0.85);
  ctx.lineWidth = p.r;
  ctx.beginPath();
  ctx.moveTo(p.px, p.py);
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
  if (p.kind === "dust") {
    ctx.fillStyle = sparkColor(heat, a * 0.55);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.r > 1.8) {
    ctx.fillStyle = sparkColor(Math.min(1, heat + 0.2), a);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
}

export function Sparks() {
  const reflectionRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reflection = reflectionRef.current;
    const field = fieldRef.current;
    const burst = burstRef.current;
    if (!reflection || !field || !burst) return;
    const reflectionCtx = reflection.getContext("2d");
    const fieldCtx = field.getContext("2d");
    const burstCtx = burst.getContext("2d");
    if (!reflectionCtx || !fieldCtx || !burstCtx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let horizon = height * 0.72;
    let raf = 0;
    let last = 0;
    let frame = 0;
    let nextSpark = 0;
    let nextArc = 0.8;
    let nextWeld = 2;
    const ambient: Spark[] = [];
    const bursts: Spark[] = [];
    const arcs: Arc[] = [];
    const flashes: Flash[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      horizon = height * 0.72;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const [canvas, ctx] of [
        [reflection, reflectionCtx],
        [field, fieldCtx],
        [burst, burstCtx],
      ] as const) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const spawnAmbient = () => {
      if (ambient.length >= MAX_AMBIENT) return;
      const count = Math.floor(rand(1, 4));
      for (let i = 0; i < count && ambient.length < MAX_AMBIENT; i++) {
        const origin = Math.random();
        let x: number;
        let y: number;
        if (origin < 0.3) {
          x = rand(width * 0.5, width);
          y = rand(0, height * 0.28);
        } else if (origin < 0.55) {
          x = rand(0, width * 0.3);
          y = rand(height * 0.35, height * 0.85);
        } else {
          x = rand(0, width);
          y = rand(height * 0.15, height * 0.9);
        }
        const kind = pickKind();
        const angle = kind === "dust" ? rand(-Math.PI, 0) : rand(-Math.PI * 0.95, Math.PI * 0.15);
        const speed =
          kind === "dust" ? rand(8, 45) :
          kind === "molten" ? rand(30, 140) :
          rand(40, 260);
        ambient.push(makeSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, kind));
      }
    };

    const spawnWeld = () => {
      const x = Math.random() < 0.5 ? rand(width * 0.62, width) : rand(0, width * 0.3);
      const y = rand(height * 0.42, height * 0.86);
      const count = Math.floor(rand(10, 24));
      for (let i = 0; i < count && ambient.length < MAX_AMBIENT; i++) {
        const angle = -Math.PI / 2 + rand(-1.2, 1.2);
        const speed = rand(140, 560);
        ambient.push(makeSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, i % 5 === 0 ? "molten" : "weld"));
      }
      arcs.push({
        x1: x,
        y1: y,
        x2: x + rand(-130, 130),
        y2: y - rand(50, 190),
        life: rand(0.08, 0.16),
        maxLife: 0.16,
        seed: Math.random() * 1000,
        branches: 2 + (Math.random() < 0.45 ? 1 : 0),
        strength: rand(0.8, 1.35),
      });
      flashes.push({ x, y, life: 0.16, maxLife: 0.16, radius: rand(28, 70) });
    };

    const spawnBurst = (x: number, y: number) => {
      const count = Math.floor(rand(26, 46));
      for (let i = 0; i < count && bursts.length < MAX_BURST; i++) {
        const kind = pickKind();
        const angle = -Math.PI / 2 + rand(-1.35, 1.35);
        const speed =
          kind === "dust" ? rand(20, 90) :
          kind === "molten" ? rand(90, 260) :
          rand(150, 520);
        bursts.push(makeSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, kind));
      }
      const arcAngle = rand(0, Math.PI * 2);
      const reach = rand(40, 150);
      arcs.push({
        x1: x,
        y1: y,
        x2: x + Math.cos(arcAngle) * reach,
        y2: y + Math.sin(arcAngle) * reach,
        life: rand(0.07, 0.14),
        maxLife: 0.14,
        seed: Math.random() * 1000,
        branches: 1 + (Math.random() < 0.6 ? 1 : 0),
        strength: rand(0.75, 1.25),
      });
      flashes.push({ x, y, life: 0.14, maxLife: 0.14, radius: rand(34, 80) });
    };

    const stepParticles = (list: Spark[], dt: number, ctx: CanvasRenderingContext2D) => {
      const floor = height * 0.965;
      ctx.lineCap = "round";
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        if (!p) continue;
        p.px = p.x;
        p.py = p.y;
        p.vy += p.gravity * dt;
        const damping = Math.exp(-p.drag * dt);
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;

        if (p.kind !== "dust" && p.y >= floor && p.vy > 0) {
          p.y = floor;
          p.vy = -p.vy * rand(0.24, 0.42);
          p.vx *= rand(0.55, 0.78);
          p.bounces++;
          if (p.bounces > 2) p.life = Math.min(p.life, 0.1);
        }

        const ratio = Math.max(0, p.life / p.maxLife);
        if (p.life <= 0 || p.x < -40 || p.x > width + 40 || p.y > height + 40) {
          list.splice(i, 1);
          continue;
        }

        if (!p.split && (p.r > 2.5 || (p.kind === "weld" && Math.random() < 0.012)) && ratio < 0.58) {
          p.split = true;
          const shards = Math.random() < 0.5 ? 1 : 2;
          for (let s = 0; s < shards && list.length < MAX_BURST + MAX_AMBIENT; s++) {
            const shard = makeSpark(p.x, p.y, p.vx + rand(-110, 110), p.vy + rand(-80, 40), "ember");
            shard.life = shard.maxLife = rand(0.18, 0.45);
            list.push(shard);
          }
        }
        drawSpark(ctx, p, ratio, 1, frame, i);
      }
    };

    const drawReflection = (ctx: CanvasRenderingContext2D) => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(0, horizon * 1.55);
      ctx.scale(1, -0.55);
      ctx.lineCap = "round";
      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        if (!p || p.y > horizon) continue;
        const ratio = Math.max(0, p.life / p.maxLife);
        const proximity = Math.max(0, 1 - (horizon - p.y) / (horizon * 1.1));
        const alpha = proximity * (p.kind === "dust" ? 0.18 : 0.42);
        if (alpha <= 0.01) continue;
        drawSpark(ctx, p, ratio, alpha, frame, i);
      }
      for (const arc of arcs) {
        if (Math.min(arc.y1, arc.y2) > horizon) continue;
        drawArc(ctx, arc, frame, 0.45);
      }
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
      last = now;
      frame++;

      nextSpark -= dt;
      if (nextSpark <= 0) {
        spawnAmbient();
        nextSpark = rand(0.025, 0.11);
      }
      nextArc -= dt;
      if (nextArc <= 0) {
        const x = rand(width * 0.08, width * 0.94);
        const y = rand(height * 0.05, height * 0.62);
        arcs.push({
          x1: x,
          y1: y,
          x2: x + rand(-250, 250),
          y2: y + rand(-150, 170),
          life: rand(0.06, 0.18),
          maxLife: 0.18,
          seed: Math.random() * 1000,
          branches: 1 + Math.floor(rand(1, 4)),
          strength: rand(0.55, 1.3),
        });
        nextArc = rand(1.1, 3.1);
      }
      nextWeld -= dt;
      if (nextWeld <= 0) {
        spawnWeld();
        nextWeld = rand(1.8, 4.2);
      }

      reflectionCtx.clearRect(0, 0, width, height);
      fieldCtx.clearRect(0, 0, width, height);
      burstCtx.clearRect(0, 0, width, height);

      stepParticles(ambient, dt, fieldCtx);
      stepParticles(bursts, dt, burstCtx);

      for (let i = flashes.length - 1; i >= 0; i--) {
        const flash = flashes[i];
        if (!flash) continue;
        flash.life -= dt;
        if (flash.life <= 0) {
          flashes.splice(i, 1);
          continue;
        }
        const ratio = flash.life / flash.maxLife;
        const grad = burstCtx.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, flash.radius);
        grad.addColorStop(0, `rgba(255,240,200,${(ratio * 0.24).toFixed(3)})`);
        grad.addColorStop(0.4, `rgba(255,140,60,${(ratio * 0.1).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255,100,40,0)");
        burstCtx.globalCompositeOperation = "lighter";
        burstCtx.fillStyle = grad;
        burstCtx.beginPath();
        burstCtx.arc(flash.x, flash.y, flash.radius, 0, Math.PI * 2);
        burstCtx.fill();
        burstCtx.globalCompositeOperation = "source-over";
      }

      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        if (!arc) continue;
        arc.life -= dt;
        if (arc.life <= 0) {
          arcs.splice(i, 1);
        } else {
          drawArc(burstCtx, arc, frame);
        }
      }
      drawReflection(reflectionCtx);

      raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (raf || motion.matches || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(render);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onClick = (event: MouseEvent) => {
      if (motion.matches) return;
      const target = (event.target as Element | null)?.closest(INTERACTIVE);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      spawnBurst(x, y);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (motion.matches || (event.key !== "Enter" && event.key !== " ")) return;
      const target = (event.target as Element | null)?.closest(INTERACTIVE);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotionChange = () => (motion.matches ? stop() : start());

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotionChange);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <>
      <canvas ref={reflectionRef} className="spark-reflection" aria-hidden="true" />
      <canvas ref={fieldRef} className="spark-field" aria-hidden="true" />
      <canvas ref={burstRef} className="spark-burst" aria-hidden="true" />
    </>
  );
}
