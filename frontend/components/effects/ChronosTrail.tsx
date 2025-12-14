"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export default function ChronosTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailPoints = useRef<TrailPoint[]>([]);
  const mousePos = useRef({ x: 0, y: 0, prevX: 0, prevY: 0 });
  const rafId = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.prevX = mousePos.current.x;
      mousePos.current.prevY = mousePos.current.y;
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      // Calculate velocity
      const vx = mousePos.current.x - mousePos.current.prevX;
      const vy = mousePos.current.y - mousePos.current.prevY;
      const velocity = Math.sqrt(vx * vx + vy * vy);

      // Add trail points based on velocity
      if (velocity > 0.5) {
        const intensity = Math.min(velocity / 20, 1);
        
        // Create multiple offset points for chromatic aberration
        for (let i = 0; i < 3; i++) {
          trailPoints.current.push({
            x: mousePos.current.x + (Math.random() - 0.5) * intensity * 10,
            y: mousePos.current.y + (Math.random() - 0.5) * intensity * 10,
            vx: vx * 0.1,
            vy: vy * 0.1,
            life: 1,
          });
        }

        // Limit trail length
        if (trailPoints.current.length > 150) {
          trailPoints.current = trailPoints.current.slice(-150);
        }
      }
    };

    const draw = () => {
      // Clear with slight fade for trail effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw trail points
      trailPoints.current = trailPoints.current.filter((point) => {
        point.life -= 0.02;
        point.x += point.vx;
        point.y += point.vy;
        point.vx *= 0.95;
        point.vy *= 0.95;

        if (point.life <= 0) return false;

        // Draw chromatic aberration effect (RGB split)
        const size = point.life * 8;
        const alpha = point.life * 0.6;

        // Red channel (offset left)
        ctx.fillStyle = `rgba(255, 0, 100, ${alpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(point.x - 2, point.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Green channel (center)
        ctx.fillStyle = `rgba(138, 43, 226, ${alpha})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, size * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Blue channel (offset right)
        ctx.fillStyle = `rgba(0, 200, 255, ${alpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(point.x + 2, point.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Core glow
        const gradient = ctx.createRadialGradient(
          point.x,
          point.y,
          0,
          point.x,
          point.y,
          size * 2
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(138, 43, 226, ${alpha * 0.5})`);
        gradient.addColorStop(1, "rgba(138, 43, 226, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(point.x, point.y, size * 2, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      rafId.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
