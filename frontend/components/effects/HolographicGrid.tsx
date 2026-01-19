'use client';

import { useEffect, useRef } from 'react';

export default function HolographicGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationFrameId: number;
    let offset = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Grid settings
      const gridSize = 50;
      const perspective = 800;
      const horizon = canvas.height * 0.4;

      ctx.save();
      ctx.translate(canvas.width / 2, horizon);

      // Draw horizontal lines
      for (let i = 0; i < 20; i++) {
        const z = i * gridSize + offset;
        const scale = perspective / (perspective + z);
        const y = (z - offset) * scale;
        const width = canvas.width * scale;

        const gradient = ctx.createLinearGradient(-width / 2, y, width / 2, y);
        const opacity = Math.max(0, 1 - z / 1000);
        
        gradient.addColorStop(0, `rgba(139, 92, 246, 0)`);
        gradient.addColorStop(0.5, `rgba(139, 92, 246, ${opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(139, 92, 246, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-width / 2, y);
        ctx.lineTo(width / 2, y);
        ctx.stroke();
      }

      // Draw vertical lines
      for (let i = -10; i <= 10; i++) {
        const x = i * gridSize;

        ctx.strokeStyle = `rgba(139, 92, 246, 0.15)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);

        for (let j = 0; j < 20; j++) {
          const z = j * gridSize + offset;
          const scale = perspective / (perspective + z);
          const y = (z - offset) * scale;
          const scaledX = x * scale;

          ctx.lineTo(scaledX, y);
        }

        ctx.stroke();
      }

      ctx.restore();

      // Update offset for animation
      offset += 0.5;
      if (offset > gridSize) offset = 0;

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-40"
    />
  );
}
