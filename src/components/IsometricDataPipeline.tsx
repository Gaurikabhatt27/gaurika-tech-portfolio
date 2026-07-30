"use client"

import { useEffect, useRef } from "react";

export default function IsometricDataPipeline() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    // 1. Data Spheres traveling continuously along 3D pathways
    const numSpheres = 18;
    const spheres = Array.from({ length: numSpheres }, (_, i) => ({
      progress: (i / numSpheres) * Math.PI * 2,
      speed: 0.005 + (i % 3) * 0.002,
      path: i % 4,
      size: 3.5 + (i % 3) * 1.2,
    }));

    // 2. Slow Floating Ambient Light Dust Particles
    const numDust = 30;
    const dustParticles = Array.from({ length: numDust }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1 + Math.random() * 2,
      speedY: 0.15 + Math.random() * 0.25,
      alpha: 0.1 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    }));

    // 3. Neural Node Intersections along Isometric Grid
    const numNodes = 20;
    const nodes = Array.from({ length: numNodes }, (_, i) => ({
      gx: (i % 5) - 2,
      gy: Math.floor(i / 5) - 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.01,
    }));

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      // Position center of 3D processing engine on the right ~60% of Hero
      const centerX = width > 1024 ? width * 0.65 : width * 0.5;
      const centerY = height * 0.48;

      // --- A. Draw Slow Floating Ambient Dust Particles ---
      dustParticles.forEach((particle) => {
        particle.y -= particle.speedY;
        particle.phase += 0.01;
        const currentAlpha = particle.alpha * (0.6 + 0.4 * Math.sin(particle.phase));

        if (particle.y < 0) {
          particle.y = height;
          particle.x = Math.random() * width;
        }

        ctx.fillStyle = `rgba(34, 211, 238, ${currentAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- B. Draw Isometric Base Grid & Neural Nodes Glowing & Fading ---
      const gridSize = 45;

      // Render Grid Lines
      ctx.strokeStyle = "rgba(34, 211, 238, 0.06)";
      ctx.lineWidth = 1;
      const gridCount = 8;

      for (let i = -gridCount; i <= gridCount; i++) {
        const x1 = centerX + i * gridSize * 1.5 - gridCount * gridSize * 1.5;
        const y1 = centerY + i * gridSize * 0.75 + gridCount * gridSize * 0.75;
        const x2 = centerX + i * gridSize * 1.5 + gridCount * gridSize * 1.5;
        const y2 = centerY + i * gridSize * 0.75 - gridCount * gridSize * 0.75;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const ix1 = centerX + i * gridSize * 1.5 - gridCount * gridSize * 1.5;
        const iy1 = centerY - i * gridSize * 0.75 - gridCount * gridSize * 0.75;
        const ix2 = centerX + i * gridSize * 1.5 + gridCount * gridSize * 1.5;
        const iy2 = centerY - i * gridSize * 0.75 + gridCount * gridSize * 0.75;

        ctx.beginPath();
        ctx.moveTo(ix1, iy1);
        ctx.lineTo(ix2, iy2);
        ctx.stroke();
      }

      // Draw Neural Node Points (Slowly Glowing and Fading)
      nodes.forEach((node) => {
        node.phase += node.speed;
        const nodeGlow = 0.2 + 0.6 * Math.abs(Math.sin(node.phase));

        const nx = centerX + (node.gx - node.gy) * gridSize * 1.5;
        const ny = centerY + (node.gx + node.gy) * gridSize * 0.75;

        // Node Glow Halo
        const glowRad = ctx.createRadialGradient(nx, ny, 0, nx, ny, 12);
        glowRad.addColorStop(0, `rgba(34, 211, 238, ${nodeGlow * 0.8})`);
        glowRad.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = glowRad;
        ctx.beginPath();
        ctx.arc(nx, ny, 12, 0, Math.PI * 2);
        ctx.fill();

        // Node Core Point
        ctx.fillStyle = `rgba(255, 255, 255, ${(nodeGlow * 0.9).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(nx, ny, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- C. Draw Animated Light Flow Pathways ---
      const flowOffset = (time * 25) % 40;

      const drawPathwayTrack = (rx: number, ry: number, angleOffset: number, color: string) => {
        // Base Solid Pathway Track
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, rx, ry, angleOffset, 0, Math.PI * 2);
        ctx.stroke();

        // Animated Streaming Light Segment
        ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 28]);
        ctx.lineDashOffset = -flowOffset;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, rx, ry, angleOffset, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]); // Reset line dash
      };

      drawPathwayTrack(200, 100, Math.PI / 6, "rgba(34, 211, 238, 0.25)");
      drawPathwayTrack(290, 145, Math.PI / 6, "rgba(59, 130, 246, 0.25)");
      drawPathwayTrack(380, 190, Math.PI / 6, "rgba(124, 58, 237, 0.2)");

      // --- D. Draw Processing Computation Core Cube with Soft Pulse ---
      const cubePulse = Math.sin(time * 1.2) * 3; // Soft organic pulse every few seconds
      const cubeSize = 55 + cubePulse;

      // Soft Pulse Bloom Ambient Ring
      const coreBloom = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 180 + cubePulse * 8);
      coreBloom.addColorStop(0, `rgba(34, 211, 238, ${(0.22 + Math.sin(time * 1.2) * 0.05).toFixed(2)})`);
      coreBloom.addColorStop(0.5, "rgba(59, 130, 246, 0.08)");
      coreBloom.addColorStop(1, "rgba(3, 7, 18, 0)");
      ctx.fillStyle = coreBloom;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 180 + cubePulse * 8, 0, Math.PI * 2);
      ctx.fill();

      // Top Face of Core Cube
      ctx.fillStyle = "rgba(10, 26, 56, 0.92)";
      ctx.strokeStyle = `rgba(34, 211, 238, ${(0.8 + Math.sin(time * 1.2) * 0.15).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - cubeSize);
      ctx.lineTo(centerX + cubeSize * 1.25, centerY - cubeSize * 0.4);
      ctx.lineTo(centerX, centerY + cubeSize * 0.2);
      ctx.lineTo(centerX - cubeSize * 1.25, centerY - cubeSize * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner Glowing Circuits on Top Face
      ctx.strokeStyle = "rgba(34, 211, 238, 0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - cubeSize * 0.7);
      ctx.lineTo(centerX + cubeSize * 0.8, centerY - cubeSize * 0.3);
      ctx.lineTo(centerX, centerY + cubeSize * 0.05);
      ctx.lineTo(centerX - cubeSize * 0.8, centerY - cubeSize * 0.3);
      ctx.closePath();
      ctx.stroke();

      // Left Face of Core Cube
      ctx.fillStyle = "rgba(6, 14, 34, 0.95)";
      ctx.strokeStyle = "rgba(59, 130, 246, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX - cubeSize * 1.25, centerY - cubeSize * 0.4);
      ctx.lineTo(centerX, centerY + cubeSize * 0.2);
      ctx.lineTo(centerX, centerY + cubeSize * 1.25);
      ctx.lineTo(centerX - cubeSize * 1.25, centerY + cubeSize * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Right Face of Core Cube
      ctx.fillStyle = "rgba(8, 20, 48, 0.95)";
      ctx.strokeStyle = "rgba(124, 58, 237, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX + cubeSize * 1.25, centerY - cubeSize * 0.4);
      ctx.lineTo(centerX, centerY + cubeSize * 0.2);
      ctx.lineTo(centerX, centerY + cubeSize * 1.25);
      ctx.lineTo(centerX + cubeSize * 1.25, centerY + cubeSize * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // --- E. Render Glowing Data Spheres Moving Continuously ---
      spheres.forEach((sphere) => {
        sphere.progress += sphere.speed;
        if (sphere.progress > Math.PI * 2) sphere.progress = 0;

        let rx = 200;
        let ry = 100;
        let color = "#22d3ee";

        if (sphere.path === 1) {
          rx = 290;
          ry = 145;
          color = "#3b82f6";
        } else if (sphere.path === 2) {
          rx = 380;
          ry = 190;
          color = "#a855f7";
        } else if (sphere.path === 3) {
          rx = 240;
          ry = 120;
          color = "#38bdf8";
        }

        const t = sphere.progress;
        const cos = Math.cos(t);
        const sin = Math.sin(t);
        const rot = Math.PI / 6;

        const px = centerX + (rx * cos * Math.cos(rot) - ry * sin * Math.sin(rot));
        const py = centerY + (rx * cos * Math.sin(rot) + ry * sin * Math.cos(rot));

        // Outer Soft Glow Halo
        const sphereGlow = ctx.createRadialGradient(px, py, 0, px, py, sphere.size * 4);
        sphereGlow.addColorStop(0, color);
        sphereGlow.addColorStop(0.4, color + "88");
        sphereGlow.addColorStop(1, "transparent");

        ctx.fillStyle = sphereGlow;
        ctx.beginPath();
        ctx.arc(px, py, sphere.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Inner Core Point
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(px, py, sphere.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-95">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
