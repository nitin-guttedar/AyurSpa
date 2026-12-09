import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Droplets, Sparkles } from 'lucide-react';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  size: number;
  kind: 'marigold' | 'rose' | 'leaf';
}

interface UruliPondCanvasProps {
  scrollProgress: number;
}

const GRID_W = 210;
const GRID_H = 124;

function createInitialPetals(): Petal[] {
  const presets: Array<{
    x: number;
    y: number;
    kind: 'marigold' | 'rose' | 'leaf';
    size: number;
    angle: number;
  }> = [
    { x: 0.24, y: 0.34, kind: 'marigold', size: 11, angle: 0.3 },
    { x: 0.72, y: 0.28, kind: 'rose', size: 10, angle: 1.4 },
    { x: 0.31, y: 0.71, kind: 'rose', size: 9, angle: 2.2 },
    { x: 0.76, y: 0.67, kind: 'marigold', size: 12, angle: 0.9 },
    { x: 0.19, y: 0.53, kind: 'leaf', size: 10, angle: 3.1 },
    { x: 0.82, y: 0.48, kind: 'marigold', size: 10, angle: 4.0 },
    { x: 0.41, y: 0.22, kind: 'leaf', size: 9.5, angle: 1.8 },
    { x: 0.59, y: 0.78, kind: 'rose', size: 10.5, angle: 5.1 },
    { x: 0.64, y: 0.21, kind: 'marigold', size: 8.5, angle: 2.7 },
    { x: 0.35, y: 0.81, kind: 'leaf', size: 9, angle: 0.5 },
  ];
  return presets.map((p) => ({ ...p, vx: 0, vy: 0 }));
}

/**
 * Light-Theme Sunlit Courtyard Uruli Pond Ripple Simulation:
 * Models sunlight dancing over crystalline Coorg spring water or golden sesame oil
 * inside an ivory travertine & burnished brass Uruli reflection vessel.
 */
export const UruliPondCanvas: React.FC<UruliPondCanvasProps> = ({ scrollProgress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [medium, setMedium] = useState<'water' | 'oil'>('water');
  const [rippleCount, setRippleCount] = useState(1);

  const mediumRef = useRef(medium);
  mediumRef.current = medium;

  const simRef = useRef({
    buf1: new Float32Array(GRID_W * GRID_H),
    buf2: new Float32Array(GRID_W * GRID_H),
    petals: createInitialPetals(),
    offscreen: null as HTMLCanvasElement | null,
    offCtx: null as CanvasRenderingContext2D | null,
    imgData: null as ImageData | null,
    lastScrollMark: 0,
    isVisible: false,
  });

  const disturbAt = useCallback((normX: number, normY: number, strength: number, radius = 3) => {
    const sim = simRef.current;
    const cx = Math.floor(normX * GRID_W);
    const cy = Math.floor(normY * GRID_H);
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= radius) {
          const px = cx + dx;
          const py = cy + dy;
          if (px > 1 && px < GRID_W - 2 && py > 1 && py < GRID_H - 2) {
            const falloff = Math.cos((dist / (radius + 0.5)) * (Math.PI / 2));
            sim.buf1[py * GRID_W + px] += strength * falloff;
          }
        }
      }
    }
  }, []);

  useEffect(() => {
    const sim = simRef.current;
    if (Math.abs(scrollProgress - sim.lastScrollMark) >= 0.015) {
      sim.lastScrollMark = scrollProgress;
      if (sim.isVisible) {
        const jitterX = 0.5 + Math.sin(scrollProgress * 45) * 0.04;
        const jitterY = 0.5 + Math.cos(scrollProgress * 37) * 0.03;
        disturbAt(jitterX, jitterY, 44, 3);
      }
    }
  }, [scrollProgress, disturbAt]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        simRef.current.isVisible = entry.isIntersecting;
        if (entry.isIntersecting) {
          disturbAt(0.5, 0.5, 68, 4);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [disturbAt]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sim = simRef.current;
    if (!sim.offscreen) {
      const off = document.createElement('canvas');
      off.width = GRID_W;
      off.height = GRID_H;
      const offCtx = off.getContext('2d');
      if (offCtx) {
        sim.offscreen = off;
        sim.offCtx = offCtx;
        sim.imgData = offCtx.createImageData(GRID_W, GRID_H);
      }
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let frame = 0;
    let hasRenderedInitial = false;

    disturbAt(0.5, 0.5, 70, 4);

    const renderLoop = () => {
      if (!sim.isVisible && hasRenderedInitial) {
        rafId = requestAnimationFrame(renderLoop);
        return;
      }
      hasRenderedInitial = true;
      frame++;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(300, Math.floor(rect.width * dpr));
      const targetH = Math.max(200, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const w = GRID_W;
      const h = GRID_H;
      const isOil = mediumRef.current === 'oil';
      const damping = isOil ? 0.962 : 0.978;

      if (!prefersReduced && frame % 95 === 0) {
        disturbAt(0.5, 0.5, isOil ? 52 : 60, 3);
      }

      if (!prefersReduced) {
        const b1 = sim.buf1;
        const b2 = sim.buf2;
        for (let y = 1; y < h - 1; y++) {
          const row = y * w;
          for (let x = 1; x < w - 1; x++) {
            const idx = row + x;
            let val = (b1[idx - 1] + b1[idx + 1] + b1[idx - w] + b1[idx + w]) * 0.5 - b2[idx];
            val *= damping;
            b2[idx] = val;
          }
        }
        sim.buf1 = b2;
        sim.buf2 = b1;
      }

      // Light-theme sunlit water/oil caustics rendered over pale travertine stone
      if (sim.imgData && sim.offCtx && sim.offscreen) {
        const data = sim.imgData.data;
        const b = sim.buf1;
        for (let y = 0; y < h; y++) {
          const ny = (y / h - 0.5) * 2;
          for (let x = 0; x < w; x++) {
            const nx = (x / w - 0.5) * 2;
            const radialDist = Math.sqrt(nx * nx * 0.85 + ny * ny);
            const idx = y * w + x;
            const pIdx = idx * 4;

            const left = x > 0 ? b[idx - 1] : b[idx];
            const right = x < w - 1 ? b[idx + 1] : b[idx];
            const up = y > 0 ? b[idx - w] : b[idx];
            const down = y < h - 1 ? b[idx + w] : b[idx];

            const gx = right - left;
            const gy = down - up;

            const waveShade = (gx * 0.7 + gy * 0.95) * 0.55;
            const specular = Math.max(0, waveShade);
            const shadow = Math.max(0, -waveShade);
            const glowCenter = Math.max(0, 1 - radialDist * 0.85);

            if (isOil) {
              // Sunlit Honeyed Golden Sesame Dhara Oil over Warm Travertine
              const r = 233 - (1 - glowCenter) * 26 + specular * 42 - shadow * 44;
              const g = 204 - (1 - glowCenter) * 32 + specular * 44 - shadow * 48;
              const bl = 148 - (1 - glowCenter) * 26 + specular * 55 - shadow * 38;
              data[pIdx] = Math.max(0, Math.min(255, r));
              data[pIdx + 1] = Math.max(0, Math.min(255, g));
              data[pIdx + 2] = Math.max(0, Math.min(255, bl));
            } else {
              // Sunlit Celadon-Jade Coorg Spring Pool over Alabaster Stone
              const r = 206 - (1 - glowCenter) * 26 + specular * 48 - shadow * 44;
              const g = 224 - (1 - glowCenter) * 20 + specular * 40 - shadow * 38;
              const bl = 208 - (1 - glowCenter) * 22 + specular * 42 - shadow * 40;
              data[pIdx] = Math.max(0, Math.min(255, r));
              data[pIdx + 1] = Math.max(0, Math.min(255, g));
              data[pIdx + 2] = Math.max(0, Math.min(255, bl));
            }
            data[pIdx + 3] = 255;
          }
        }
        sim.offCtx.putImageData(sim.imgData, 0, 0);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cw = canvas.width;
      const ch = canvas.height;

      // Soft Ivory Marble Courtyard Plinth Background
      const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.45, 20, cw * 0.5, ch * 0.5, cw * 0.72);
      bgGrad.addColorStop(0, '#FFFFFF');
      bgGrad.addColorStop(1, '#EBE2D2');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cw, ch);

      const cx = cw * 0.5;
      const cy = ch * 0.52;
      const rx = cw * 0.43;
      const ry = ch * 0.4;

      // Soft ambient shadow beneath hammered brass Uruli
      const shadowGrad = ctx.createRadialGradient(
        cx,
        cy + ry * 0.1,
        rx * 0.65,
        cx,
        cy + ry * 0.1,
        rx * 1.18
      );
      shadowGrad.addColorStop(0, 'rgba(24, 33, 26, 0.22)');
      shadowGrad.addColorStop(1, 'rgba(235, 226, 210, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.fillRect(0, 0, cw, ch);

      // Hammered Champagne Brass Rim
      const brassRim = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
      brassRim.addColorStop(0, '#966F38');
      brassRim.addColorStop(0.28, '#E6C687');
      brassRim.addColorStop(0.55, '#AC8346');
      brassRim.addColorStop(0.82, '#EBD19B');
      brassRim.addColorStop(1, '#7A5727');

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx + 9 * dpr, ry + 8 * dpr, 0, 0, Math.PI * 2);
      ctx.fillStyle = brassRim;
      ctx.fill();

      // Inner crisp lip highlight
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx + 2.5 * dpr, ry + 2.5 * dpr, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#6E5128';
      ctx.fill();

      // Clip inside basin
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.clip();

      if (sim.offscreen) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(sim.offscreen, cx - rx, cy - ry, rx * 2, ry * 2);
      }

      // Soft morning sun shimmer across the water
      const sunGlow = ctx.createRadialGradient(cx, cy - ry * 0.28, 6, cx, cy - ry * 0.28, rx * 0.8);
      sunGlow.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);

      // Floating Marigold, Rose Petals & Fresh Ayur Leaf
      for (const petal of sim.petals) {
        if (!prefersReduced) {
          const gx = Math.min(w - 2, Math.max(1, Math.floor(petal.x * w)));
          const gy = Math.min(h - 2, Math.max(1, Math.floor(petal.y * h)));
          const idx = gy * w + gx;
          const slopeX = sim.buf1[idx + 1] - sim.buf1[idx - 1];
          const slopeY = sim.buf1[idx + w] - sim.buf1[idx - w];

          petal.vx = petal.vx * 0.94 - slopeX * 0.00018;
          petal.vy = petal.vy * 0.94 - slopeY * 0.00018;
          petal.x += petal.vx;
          petal.y += petal.vy;
          petal.angle += (slopeX - slopeY) * 0.0012 + 0.0006;

          const dxNorm = (petal.x - 0.5) / 0.42;
          const dyNorm = (petal.y - 0.5) / 0.4;
          const rDist = Math.sqrt(dxNorm * dxNorm + dyNorm * dyNorm);
          if (rDist > 0.87) {
            petal.vx -= dxNorm * 0.00035;
            petal.vy -= dyNorm * 0.00035;
          }
        }

        const px = cx - rx + petal.x * rx * 2;
        const py = cy - ry + petal.y * ry * 2;
        const pSize = petal.size * dpr;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(petal.angle);

        // Soft drop shadow on sunlit basin floor
        ctx.fillStyle = 'rgba(24, 33, 26, 0.14)';
        ctx.beginPath();
        ctx.ellipse(2 * dpr, 3 * dpr, pSize * 0.55, pSize * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        if (petal.kind === 'marigold') {
          ctx.fillStyle = '#D98E24';
          for (let k = 0; k < 6; k++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.ellipse(pSize * 0.35, 0, pSize * 0.42, pSize * 0.25, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#F2B844';
          ctx.beginPath();
          ctx.arc(0, 0, pSize * 0.28, 0, Math.PI * 2);
          ctx.fill();
        } else if (petal.kind === 'leaf') {
          const leafGrad = ctx.createLinearGradient(-pSize, 0, pSize, 0);
          leafGrad.addColorStop(0, '#0F4A1E');
          leafGrad.addColorStop(1, '#2D7B3B');
          ctx.fillStyle = leafGrad;
          ctx.beginPath();
          ctx.moveTo(-pSize * 0.75, 0);
          ctx.quadraticCurveTo(0, -pSize * 0.48, pSize * 0.75, 0);
          ctx.quadraticCurveTo(0, pSize * 0.48, -pSize * 0.75, 0);
          ctx.fill();
        } else {
          const roseGrad = ctx.createLinearGradient(-pSize, -pSize * 0.5, pSize, pSize * 0.5);
          roseGrad.addColorStop(0, '#781E24');
          roseGrad.addColorStop(0.6, '#A82F37');
          roseGrad.addColorStop(1, '#CB5158');
          ctx.fillStyle = roseGrad;
          ctx.beginPath();
          ctx.moveTo(0, -pSize * 0.55);
          ctx.bezierCurveTo(pSize * 0.75, -pSize * 0.5, pSize * 0.75, pSize * 0.55, 0, pSize * 0.65);
          ctx.bezierCurveTo(-pSize * 0.65, pSize * 0.55, -pSize * 0.65, -pSize * 0.4, 0, -pSize * 0.55);
          ctx.fill();
        }
        ctx.restore();
      }

      // Falling center Dhara golden stream meeting sunlit basin center
      const streamGrad = ctx.createLinearGradient(cx, 0, cx, cy);
      streamGrad.addColorStop(0, 'rgba(179, 136, 70, 0.0)');
      streamGrad.addColorStop(0.55, isOil ? 'rgba(196, 142, 58, 0.78)' : 'rgba(179, 136, 70, 0.65)');
      streamGrad.addColorStop(1, 'rgba(218, 174, 96, 0.95)');
      ctx.strokeStyle = streamGrad;
      ctx.lineWidth = 2.2 * dpr;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.restore();

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [disturbAt]);

  const handlePointer = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
    strength: number
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;
    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    const nx = Math.max(0.08, Math.min(0.92, (clientX - rect.left) / rect.width));
    const ny = Math.max(0.1, Math.min(0.9, (clientY - rect.top) / rect.height));
    disturbAt(nx, ny, strength, strength > 50 ? 4 : 2);
    if (strength > 50) {
      setRippleCount((c) => c + 1);
    }
  };

  const handleDropPetal = () => {
    const sim = simRef.current;
    const nx = 0.34 + Math.random() * 0.32;
    const ny = 0.34 + Math.random() * 0.32;
    const kinds: Array<'rose' | 'marigold' | 'leaf'> = ['rose', 'marigold', 'leaf'];
    sim.petals.push({
      x: nx,
      y: ny,
      vx: (Math.random() - 0.5) * 0.002,
      vy: (Math.random() - 0.5) * 0.002,
      angle: Math.random() * Math.PI * 2,
      size: 9 + Math.random() * 3,
      kind: kinds[Math.floor(Math.random() * kinds.length)],
    });
    if (sim.petals.length > 22) {
      sim.petals.shift();
    }
    disturbAt(nx, ny, 84, 4);
    setRippleCount((c) => c + 1);
  };

  return (
    <div ref={containerRef} className="relative flex flex-col items-center w-full">
      <div className="relative w-full max-w-[780px] aspect-[16/10] rounded-3xl overflow-hidden border border-[#0F4A1E]/15 bg-[#FAF7F1] soft-card-depth">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => handlePointer(e, 18)}
          onClick={(e) => handlePointer(e, 86)}
          onTouchMove={(e) => handlePointer(e, 26)}
          onTouchStart={(e) => handlePointer(e, 78)}
          className="w-full h-full block cursor-crosshair touch-pan-y"
          aria-label="Interactive Sunlit Uruli Pond Ripple Simulation — move or click to create ripples"
        />

        <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#0F4A1E]/15 text-[10px] tracking-[0.2em] uppercase text-[#0F4A1E] shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1E6B2B] animate-pulse" />
          Live Water · {rippleCount} Ripples
        </div>

        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-center px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#0F4A1E]/12 text-[10px] tracking-[0.2em] uppercase text-[#4A574D] whitespace-nowrap shadow-sm">
          Glide or tap the sunlit Uruli surface · Scroll drops pour inward
        </div>
      </div>

      {/* Light-Theme Medium Toggle & Petal Action */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex rounded-full p-1 bg-white border border-[#0F4A1E]/15 shadow-sm">
          <button
            type="button"
            onClick={() => {
              setMedium('water');
              disturbAt(0.5, 0.5, 76, 4);
            }}
            className={`px-4 py-1.5 rounded-full text-xs tracking-[0.16em] uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
              medium === 'water'
                ? 'bg-[#0F4A1E] text-white font-medium shadow-sm'
                : 'text-[#4A574D] hover:text-[#0F4A1E]'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            Coorg Spring Water
          </button>
          <button
            type="button"
            onClick={() => {
              setMedium('oil');
              disturbAt(0.5, 0.5, 76, 4);
            }}
            className={`px-4 py-1.5 rounded-full text-xs tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
              medium === 'oil'
                ? 'bg-[#B38846] text-white font-medium shadow-sm'
                : 'text-[#4A574D] hover:text-[#0F4A1E]'
            }`}
          >
            Golden Dhara Oil
          </button>
        </div>

        <button
          type="button"
          onClick={handleDropPetal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0F4A1E]/25 bg-white hover:bg-[#0F4A1E]/5 text-[#0F4A1E] text-xs tracking-[0.16em] uppercase transition-colors shadow-sm cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B38846]" />
          Drop Leaf / Petal
        </button>
      </div>
    </div>
  );
};
