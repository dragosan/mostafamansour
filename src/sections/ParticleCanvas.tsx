import { useEffect, useRef } from 'react';

const GOLDEN_HEX = '#E8A838';
const N_DESKTOP = 8000;
const N_MOBILE = 4000;
const BASE_R = 1.2;
const IDLE_SPEED = 0.55;
const SPRING_TENSION = 0.25;
const SPRING_DAMPING = 0.88;

function generateFallbackMask(width: number, height: number): Float32Array {
  const pts = new Float32Array(N_DESKTOP * 2);
  const centerX = width * 0.5;
  const headY = height * 0.2;
  const headW = width * 0.12;
  const torsoY = height * 0.45;
  const torsoW = width * 0.22;
  const torsoH = height * 0.35;

  let i = 0;
  while (i < N_DESKTOP) {
    const region = Math.random();
    let x: number, y: number;

    if (region < 0.25) {
      // Head
      x = centerX + (Math.random() - 0.5) * headW;
      y = headY + (Math.random() - 0.5) * headW * 1.3;
    } else if (region < 0.85) {
      // Torso
      x = centerX + (Math.random() - 0.5) * torsoW;
      y = torsoY + (Math.random() - 0.5) * torsoH;
    } else {
      // Lower body
      const lowerW = torsoW * (0.5 + 0.5 * (1 - Math.random()));
      x = centerX + (Math.random() - 0.5) * lowerW;
      y = torsoY + torsoH * 0.4 + Math.random() * height * 0.25;
    }

    if (x >= 0 && x < width && y >= 0 && y < height) {
      pts[i * 2] = x;
      pts[i * 2 + 1] = y;
      i++;
    }
  }

  return pts;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1, y: -1 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const isMobile = window.innerWidth < 768;
    const N = isMobile ? N_MOBILE : N_DESKTOP;

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const maskW = window.innerWidth;
    const maskH = window.innerHeight;
    const homePts = generateFallbackMask(maskW, maskH);

    // Particle state
    const posX = new Float32Array(N);
    const posY = new Float32Array(N);
    const homeX = new Float32Array(N);
    const homeY = new Float32Array(N);
    const velX = new Float32Array(N);
    const velY = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      homeX[i] = homePts[i * 2];
      homeY[i] = homePts[i * 2 + 1];
      posX[i] = homeX[i] + (Math.random() - 0.5) * 50;
      posY[i] = homeY[i] + (Math.random() - 0.5) * 50;
      velX[i] = 0;
      velY[i] = 0;
    }

    let startTime: number | null = null;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const onMouseLeave = () => {
      mouseRef.current.x = -1;
      mouseRef.current.y = -1;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const time = timestamp / 1000;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      ctx.clearRect(0, 0, w, h);

      // Update particles
      const angle = time * IDLE_SPEED;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);

      for (let i = 0; i < N; i++) {
        const hx = homeX[i];
        const hy = homeY[i];

        // Spring physics toward home
        const targetX = hx;
        const targetY = hy;

        velX[i] = (velX[i] + (targetX - posX[i]) * SPRING_TENSION) * SPRING_DAMPING;
        velY[i] = (velY[i] + (targetY - posY[i]) * SPRING_TENSION) * SPRING_DAMPING;
        posX[i] += velX[i];
        posY[i] += velY[i];

        // Idle orbital motion for displaced particles
        const disp = Math.sqrt(velX[i] * velX[i] + velY[i] * velY[i]);
        if (disp > 0.5) {
          const rx = posX[i] - hx;
          const ry = posY[i] - hy;
          posX[i] = hx + rx * ca - ry * sa;
          posY[i] = hy + rx * sa + ry * ca;
        }

        // Mouse repulsion
        if (mouseX >= 0) {
          const pdx = posX[i] - mouseX;
          const pdy = posY[i] - mouseY;
          const dist = Math.sqrt(pdx * pdx + pdy * pdy);
          const radius = 150;
          if (dist < radius && dist > 0.001) {
            const force = (radius - dist) / radius;
            posX[i] += (pdx / dist) * force * 15;
            posY[i] += (pdy / dist) * force * 15;
          }
        }
      }

      // Render pass 1: Outer glow
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.shadowColor = GOLDEN_HEX;
      ctx.shadowBlur = 6;
      ctx.fillStyle = 'rgba(232, 168, 56, 0.4)';
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const px = posX[i];
        const py = posY[i];
        ctx.rect(px - 1, py - 1, 2, 2);
      }
      ctx.fill();
      ctx.restore();

      // Render pass 2: Core
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const px = posX[i];
        const py = posY[i];
        const flicker = 0.75 + 0.25 * Math.sin(time * 2.0 + px * 0.01 + py * 0.01);
        const r = (BASE_R * flicker) * 1.5;
        if (r > 0.6) {
          ctx.rect(px - r * 0.5, py - r * 0.5, r, r);
        }
      }
      ctx.fill();
      ctx.restore();

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const onResize = () => {
      resize();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}
    />
  );
}
