import { useEffect, useRef } from 'react';

interface GlobePoint {
  x: number;
  y: number;
  z: number;
  accent: boolean;
}

const POINT_COUNT = 900;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const GLOBE_POINTS: GlobePoint[] = Array.from({ length: POINT_COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / POINT_COUNT;
  const radius = Math.sqrt(1 - y * y);
  const theta = GOLDEN_ANGLE * i;
  return {
    x: Math.cos(theta) * radius,
    y,
    z: Math.sin(theta) * radius,
    accent: i % 29 === 0,
  };
});

export function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const updateSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const isSmall = window.innerWidth < 900;
      const radius = Math.min(width, height) * (isSmall ? 0.42 : 0.36);
      const centerX = width * (isSmall ? 0.5 : 0.74);
      const centerY = height * 0.5;

      const scrollY = window.scrollY;
      const rotation = (reducedMotion ? 0 : time * 0.00015) + scrollY * 0.0016;
      const tilt = 0.35 + scrollY * 0.0002;
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const fade =
        Math.max(0.25, 1 - scrollY / (window.innerHeight * 1.2)) *
        (isSmall ? 0.65 : 1);

      for (const point of GLOBE_POINTS) {
        const x = point.x * cosR + point.z * sinR;
        const z = -point.x * sinR + point.z * cosR;
        const y2 = point.y * cosT - z * sinT;
        const z2 = point.y * sinT + z * cosT;

        if (z2 < -0.1) continue;

        ctx.globalAlpha = fade * (0.2 + z2 * 0.8);
        ctx.fillStyle = point.accent ? '#e5863a' : '#5db0e6';
        ctx.beginPath();
        ctx.arc(
          centerX + x * radius,
          centerY + y2 * radius,
          (point.accent ? 2.6 : 1.5) * dpr * (0.6 + z2 * 0.6),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      drawFrame(time);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      updateSize();
      if (reducedMotion) drawFrame(0);
    };

    const handleScroll = () => {
      if (reducedMotion) drawFrame(0);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      window.cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(0);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateSize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="globe"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
