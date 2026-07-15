import { useEffect, useRef, useCallback } from 'react';
import './BackgroundEffects.css';

/* ============================================================
   BackgroundEffects
   — 粒子网络背景 (Canvas Particle Network)
   — 鼠标跟随视差 (Mouse Parallax 3D)
   — 形态变换有机 blob (Morphing Blob SVG)
   ============================================================ */

/* ===== 粒子网络 ===== */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
}

const PARTICLE_COUNT = 60;
const CONNECTION_DIST = 150;
const PARTICLE_SPEED = 0.3;
const MOUSE_RADIUS = 200;
const MOUSE_FORCE = 0.5;
const COLORS = [
  '107, 74, 240',   /* purple-400 */
  '0, 212, 170',    /* teal-400 */
  '139, 109, 247',  /* purple-300 */
  '61, 223, 176',   /* teal-300 */
];

function ParticleNetwork({ isVisible }: { isVisible: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animationIdRef = useRef<number>(0);
  const initializedRef = useRef(false);

  const initParticles = useCallback((w: number, h: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const baseAlpha = 0.2 + Math.random() * 0.4;
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * PARTICLE_SPEED,
        vy: (Math.random() - 0.5) * PARTICLE_SPEED,
        radius: 1.5 + Math.random() * 2,
        alpha: baseAlpha,
        baseAlpha,
      });
    }
    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    if (!isVisible || initializedRef.current) return;
    initializedRef.current = true;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (particlesRef.current.length === 0) {
        initParticles(canvas.width, canvas.height);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const w = canvas.width;
      const h = canvas.height;

      // Update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse interaction — gentle repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS * MOUSE_FORCE;
          p.vx += (dx / dist) * force * 0.02;
          p.vy += (dy / dist) * force * 0.02;
          // Glow near mouse
          p.alpha = Math.min(p.baseAlpha + 0.3, 0.8);
        } else {
          p.alpha += (p.baseAlpha - p.alpha) * 0.05;
        }

        // Damping
        p.vx *= 0.99;
        p.vy *= 0.99;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges with padding
        if (p.x < -50) p.x = w + 50;
        if (p.x > w + 50) p.x = -50;
        if (p.y < -50) p.y = h + 50;
        if (p.y > h + 50) p.y = -50;
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.15;
            const colorIdx = (i + j) % COLORS.length;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${COLORS[colorIdx]}, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const colorIdx = i % COLORS.length;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[colorIdx]}, ${p.alpha})`;
        ctx.fill();

        // Soft glow for brighter particles
        if (p.alpha > 0.4) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${COLORS[colorIdx]}, ${p.alpha * 0.08})`;
          ctx.fill();
        }
      }

      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationIdRef.current);
      initializedRef.current = false;
    };
  }, [isVisible, initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className={`ry-particle-canvas ${isVisible ? 'visible' : ''}`}
      aria-hidden="true"
    />
  );
}

/* ===== 形态变换有机 Blob (Morphing Blob) ===== */

const BLOB_PATHS = [
  // Blob 1：圆润有机
  'M 50 0 C 75 0, 100 20, 100 50 C 100 80, 80 100, 50 100 C 20 100, 0 80, 0 50 C 0 20, 25 0, 50 0 Z',
  // Blob 2：星形突起
  'M 50 5 C 65 15, 85 20, 90 35 C 95 50, 85 65, 75 75 C 65 90, 50 95, 35 90 C 15 85, 5 65, 10 45 C 15 25, 35 15, 50 5 Z',
  // Blob 3：四叶草形
  'M 50 10 C 70 10, 85 25, 90 45 C 95 65, 80 80, 60 85 C 40 90, 15 80, 10 55 C 5 30, 30 10, 50 10 Z',
  // Blob 4：拉长有机
  'M 50 0 C 80 5, 95 30, 90 55 C 85 80, 65 100, 40 95 C 15 90, 0 70, 5 45 C 10 20, 20 5, 50 0 Z',
  // Blob 5：不规则
  'M 45 5 C 70 0, 95 15, 95 40 C 95 65, 80 85, 55 95 C 30 100, 5 85, 5 55 C 5 25, 20 10, 45 5 Z',
];

function MorphingBlob() {
  const blobRef = useRef<SVGPathElement>(null);
  const pathIndexRef = useRef(0);

  useEffect(() => {
    const el = blobRef.current;
    if (!el) return;

    let frame = 0;
    let animationId: number;

    const animate = () => {
      frame++;
      // Morph path every ~3 seconds
      if (frame % 180 === 0) {
        pathIndexRef.current = (pathIndexRef.current + 1) % BLOB_PATHS.length;
        const nextPath = BLOB_PATHS[pathIndexRef.current];
        el.setAttribute('d', nextPath);
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="ry-blob-container" aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        className="ry-blob-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(107, 74, 240, 0.08)" />
            <stop offset="50%" stopColor="rgba(0, 212, 170, 0.04)" />
            <stop offset="100%" stopColor="rgba(255, 92, 154, 0.06)" />
          </linearGradient>
          <filter id="blobBlur">
            <feGaussianBlur stdDeviation="0.5" />
          </filter>
        </defs>
        <path
          ref={blobRef}
          d={BLOB_PATHS[0]}
          fill="url(#blobGrad)"
          filter="url(#blobBlur)"
          className="ry-blob-path"
        />
      </svg>
    </div>
  );
}

/* ===== 主组件 ===== */

interface BackgroundEffectsProps {
  /** 是否启用粒子网络 */
  particles?: boolean;
  /** 是否启用形态变换 blob */
  blob?: boolean;
  /** 是否启用鼠标3D透视 (在 .ry-glass-card 等元素上生效) */
  parallax3d?: boolean;
}

export default function BackgroundEffects({
  particles = true,
  blob = true,
  parallax3d = true,
}: BackgroundEffectsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // === 鼠标 3D 透视跟随 ===
  useEffect(() => {
    if (!parallax3d) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll<HTMLElement>('[data-parallax]');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) / rect.width;
        const deltaY = (e.clientY - centerY) / rect.height;

        const rotateY = deltaX * 6;   // max ±6deg
        const rotateX = -deltaY * 6;

        card.style.setProperty('--ry-rotate-x', `${rotateX}deg`);
        card.style.setProperty('--ry-rotate-y', `${rotateY}deg`);

        // Glow position for radial gradients
        const glowX = ((e.clientX - rect.left) / rect.width) * 100;
        const glowY = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--ry-glow-x', `${glowX}%`);
        card.style.setProperty('--ry-glow-y', `${glowY}%`);
      });
    };

    const handleMouseLeave = () => {
      const cards = document.querySelectorAll<HTMLElement>('[data-parallax]');
      cards.forEach((card) => {
        card.style.setProperty('--ry-rotate-x', '0deg');
        card.style.setProperty('--ry-rotate-y', '0deg');
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [parallax3d]);

  return (
    <div ref={containerRef} className="ry-bg-effects" aria-hidden="true">
      {particles && <ParticleNetwork isVisible={particles} />}
      {blob && <MorphingBlob />}
    </div>
  );
}
