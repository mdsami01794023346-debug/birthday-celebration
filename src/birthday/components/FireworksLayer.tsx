import React, { useEffect, useRef } from 'react';

export interface FireworkBurst {
  id: number;
  x: number;
  y: number;
  color: string;
}

export interface FireworkSpark {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  velocityX: number;
  velocityY: number;
  age: number;
  lifetime: number;
  size: number;
  color: string;
}

export function createFireworkSparks(
  x: number,
  y: number,
  colors: string[],
  count = 52,
): FireworkSpark[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.035;
    const speed = 80 + Math.random() * 230;
    return {
      x,
      y,
      previousX: x,
      previousY: y,
      velocityX: Math.cos(angle) * speed,
      velocityY: Math.sin(angle) * speed,
      age: 0,
      lifetime: 0.78 + Math.random() * 0.68,
      size: 0.8 + Math.random() * 1.8,
      color: colors[index % colors.length] ?? 'var(--primary)',
    };
  });
}

interface FireworksLayerProps {
  burst: FireworkBurst | null;
}

export const FireworksLayer: React.FC<FireworksLayerProps> = ({ burst }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<FireworkSpark[]>([]);
  const frameRef = useRef<number | null>(null);
  const startFrameRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let previousFrameTime = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const drawFrame = (now: number) => {
      const delta = previousFrameTime === 0 ? 0 : Math.min((now - previousFrameTime) / 1000, 0.04);
      previousFrameTime = now;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      const activeSparks: FireworkSpark[] = [];
      for (const spark of sparksRef.current) {
        spark.age += delta;
        if (spark.age >= spark.lifetime) continue;

        spark.previousX = spark.x;
        spark.previousY = spark.y;
        spark.velocityX *= Math.max(0, 1 - delta * 0.9);
        spark.velocityY += 110 * delta;
        spark.x += spark.velocityX * delta;
        spark.y += spark.velocityY * delta;

        const opacity = 1 - spark.age / spark.lifetime;
        context.globalAlpha = opacity;
        context.strokeStyle = spark.color;
        context.fillStyle = spark.color;
        context.shadowColor = spark.color;
        context.shadowBlur = 12 * opacity;
        context.lineWidth = Math.max(0.7, spark.size * opacity);
        context.beginPath();
        context.moveTo(spark.previousX, spark.previousY);
        context.lineTo(spark.x, spark.y);
        context.stroke();
        context.beginPath();
        context.arc(spark.x, spark.y, Math.max(0.7, spark.size * opacity), 0, Math.PI * 2);
        context.fill();
        activeSparks.push(spark);
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;
      context.globalCompositeOperation = 'source-over';
      sparksRef.current = activeSparks;

      if (activeSparks.length > 0) {
        frameRef.current = window.requestAnimationFrame(drawFrame);
      } else {
        frameRef.current = null;
        previousFrameTime = 0;
      }
    };

    const startFrame = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(drawFrame);
    };

    resize();
    startFrameRef.current = startFrame;
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      startFrameRef.current = null;
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!burst) return;
    const theme = getComputedStyle(document.documentElement);
    const tokenColors = ['--chart-1', '--chart-2', '--chart-4']
      .map((token) => theme.getPropertyValue(token).trim())
      .filter(Boolean);
    const colors = [burst.color, ...tokenColors];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sparks = createFireworkSparks(burst.x, burst.y, colors, reducedMotion ? 28 : 52);
    sparksRef.current = [...sparksRef.current, ...sparks].slice(-312);
    startFrameRef.current?.();
  }, [burst]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
};