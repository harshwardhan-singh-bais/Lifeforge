"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: number[];
  category: string; // NEW: categorize nodes by feature type
  active: boolean; // NEW: track if node should be highlighted
}

interface NeuralNetworkBackgroundProps {
  activeSection?: string; // NEW: receive current section from parent
  hoveredFeature?: string; // NEW: receive hovered feature
}

export default function NeuralNetworkBackground({ 
  activeSection = "hero",
  hoveredFeature = ""
}: NeuralNetworkBackgroundProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let nodes: Node[] = [];
    const maxDistance = 200;
    const nodeCount = 60;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initNodes();
    };

    const initNodes = () => {
      const categories = ["brain", "network", "tasks", "calendar", "goals", "ai", "health"];
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2 + 1,
          connections: [],
          category: categories[i % categories.length],
          active: false,
        });
      }
    };

    const updateNodes = () => {
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Activate nodes based on hovered feature or section
        node.active = 
          (hoveredFeature && node.category.includes(hoveredFeature.toLowerCase())) ||
          (activeSection === "features" && Math.random() > 0.7);

        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Keep within bounds
        node.x = Math.max(0, Math.min(canvas.width, node.x));
        node.y = Math.max(0, Math.min(canvas.height, node.y));
      });
    };

    const drawConnections = () => {
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].connections = [];
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            nodes[i].connections.push(j);
            
            const opacity = (1 - distance / maxDistance) * 0.3;
            const isActive = nodes[i].active || nodes[j].active;

            // Active connections glow cyan, normal ones violet
            ctx.strokeStyle = isActive 
              ? `rgba(0, 255, 255, ${opacity * 2})` 
              : `rgba(138, 43, 226, ${opacity})`;
            ctx.lineWidth = isActive ? 2 : 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const drawNodes = () => {
      nodes.forEach((node) => {
        const size = node.radius;
        const isActive = node.active;
        
        // Outer glow - cyan for active, violet for normal
        const gradient = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          size * 4
        );
        
        if (isActive) {
          gradient.addColorStop(0, `rgba(0, 255, 255, 0.8)`);
          gradient.addColorStop(0.5, `rgba(0, 255, 255, 0.4)`);
          gradient.addColorStop(1, "rgba(0, 255, 255, 0)");
        } else {
          gradient.addColorStop(0, `rgba(138, 43, 226, 0.6)`);
          gradient.addColorStop(0.5, `rgba(138, 43, 226, 0.2)`);
          gradient.addColorStop(1, "rgba(138, 43, 226, 0)");
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size * (isActive ? 6 : 4), 0, Math.PI * 2);
        ctx.fill();

        // Core node
        ctx.fillStyle = isActive 
          ? `rgba(0, 255, 255, 1)` 
          : `rgba(138, 43, 226, 0.8)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size * (isActive ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fill();

        // Bright center
        ctx.fillStyle = isActive 
          ? `rgba(255, 255, 255, 1)` 
          : `rgba(200, 150, 255, 0.9)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      updateNodes();
      
      drawConnections();
      drawNodes();

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
