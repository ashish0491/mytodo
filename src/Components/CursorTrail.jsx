import React, { useEffect, useRef } from "react";

const CursorTrail = () => {
  const canvasRef = useRef(null);
  const particles = [];
  const numParticles = 20; // short tail
  const colorDark = "#0D47A1"; // dark sky blue
  const colorLight = "#81D4FA"; // light sky blue
  const mainCursorSize = 16; // main cursor diameter

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const mouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    // Initialize tail particles
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: mouse.x,
        y: mouse.y,
        vx: 0,
        vy: 0,
        alpha: Math.random(),
        radius: Math.random() * (mainCursorSize / 2) + 1, // half of cursor
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw main cursor
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, mainCursorSize / 2, 0, Math.PI * 2);
      const gradientMain = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        mainCursorSize
      );
      gradientMain.addColorStop(0, colorLight);
      gradientMain.addColorStop(1, colorDark);
      ctx.fillStyle = gradientMain;
      ctx.fill();

      // Draw tail particles
      particles.forEach((p, i) => {
        const next = i === 0 ? mouse : particles[i - 1];

        // Smooth follow motion
        p.vx += (next.x - p.x) * 0.15;
        p.vy += (next.y - p.y) * 0.15;
        p.vx *= 0.6; // faster decay = shorter tail
        p.vy *= 0.6;
        p.x += p.vx;
        p.y += p.vy;

        // Fade out alpha
        p.alpha -= 0.02;
        if (p.alpha < 0) p.alpha = 1;

        // Draw particle
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 2
        );
        gradient.addColorStop(0, colorLight);
        gradient.addColorStop(1, colorDark);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
    />
  );
};

export default CursorTrail;
