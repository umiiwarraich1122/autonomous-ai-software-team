import React, { useEffect, useRef } from 'react';

const THEME_PALETTES = {
  quantum: {
    particles: ['#00f2fe', '#4facfe', '#8b5cf6', '#c084fc'],
    links: 'rgba(0, 242, 254, 0.15)',
    glow: 'rgba(79, 172, 254, 0.08)'
  },
  matrix: {
    particles: ['#00ff66', '#10b981', '#34d399', '#059669'],
    links: 'rgba(0, 255, 102, 0.18)',
    glow: 'rgba(16, 185, 129, 0.08)'
  },
  cyberpunk: {
    particles: ['#ff007f', '#ffe600', '#00f0ff', '#a855f7'],
    links: 'rgba(255, 0, 127, 0.18)',
    glow: 'rgba(255, 230, 0, 0.08)'
  },
  solaris: {
    particles: ['#f59e0b', '#fbbf24', '#f97316', '#ef4444'],
    links: 'rgba(245, 158, 11, 0.18)',
    glow: 'rgba(249, 115, 22, 0.08)'
  }
};

export default function QuantumBackground({ theme = 'quantum' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const palette = THEME_PALETTES[theme] || THEME_PALETTES.quantum;
    const particleCount = Math.min(Math.floor((width * height) / 18000), 75);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1;
        this.color = palette.particles[Math.floor(Math.random() * palette.particles.length)];
        this.alpha = Math.random() * 0.6 + 0.3;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.alpha += Math.sin(Date.now() * this.pulseSpeed * 0.05) * 0.01;
        if (this.alpha < 0.2) this.alpha = 0.2;
        if (this.alpha > 0.8) this.alpha = 0.8;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const particles = Array.from({ length: particleCount }, () => new Particle());

    let mouse = { x: null, y: null, maxDist: 150 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle links
      const maxDistance = 120;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const linkAlpha = (1 - dist / maxDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = palette.links;
            ctx.globalAlpha = linkAlpha;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect to mouse cursor
        if (mouse.x !== null) {
          const mdx = particles[i].x - mouse.x;
          const mdy = particles[i].y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < mouse.maxDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = palette.links;
            ctx.globalAlpha = (1 - mDist / mouse.maxDist) * 0.6;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        particles[i].update();
        particles[i].draw();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]);

  return (
    <div className="quantum-bg-container">
      <canvas ref={canvasRef} className="quantum-canvas" />
      <div className="cyber-grid-overlay" />
      <div className="cyber-scanline" />
      <div className="quantum-plasma-orb orb-1" />
      <div className="quantum-plasma-orb orb-2" />
      <div className="quantum-plasma-orb orb-3" />
    </div>
  );
}
