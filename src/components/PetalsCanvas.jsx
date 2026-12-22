import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const PETAL_PALETTE = [
  '#F2790F', // Marigold orange
  '#F2A413', // Turmeric gold
  '#D90754', // Rani pink
  '#E85D8E', // Soft rose
  '#7D8C0D', // Fresh olive leaf
  '#F6C96E', // Light gold
];

function randomColor() {
  return PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];
}

function createFlowerColors() {
  return {
    petals: Array.from({ length: 5 }, randomColor),
    center: randomColor(),
  };
}

function drawPointedPetal(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.76, -size * 0.58, size * 0.67, size * 0.55, 0, size);
  ctx.bezierCurveTo(-size * 0.67, size * 0.55, -size * 0.76, -size * 0.58, 0, -size);
  ctx.fill();
}

function drawFlower(ctx, size, colors) {
  for (let i = 0; i < colors.petals.length; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / colors.petals.length);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size * 0.5, -size * 0.22, -size * 0.4, -size * 0.95, 0, -size * 1.15);
    ctx.bezierCurveTo(size * 0.4, -size * 0.95, size * 0.5, -size * 0.22, 0, 0);
    ctx.fillStyle = colors.petals[i];
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
  ctx.fillStyle = colors.center;
  ctx.fill();
}

function drawParticle(ctx, particle) {
  if (particle.kind === 'flower') {
    drawFlower(ctx, particle.size, particle.flowerColors);
  } else {
    ctx.fillStyle = particle.color;
    drawPointedPetal(ctx, particle.size);
  }
}

const PetalsCanvas = forwardRef(function PetalsCanvas(_props, ref) {
  const canvasRef = useRef(null);
  const confettiRef = useRef([]);

  useImperativeHandle(ref, () => ({
    burst(originX, originY) {
      for (let i = 0; i < 85; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.8 + Math.random() * 7.5;
        const kind = Math.random() < 0.14 ? 'flower' : 'petal';
        confettiRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.6,
          kind,
          size: 5 + Math.random() * 6,
          color: randomColor(),
          flowerColors: kind === 'flower' ? createFlowerColors() : null,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.22,
          life: 1,
          decay: 0.008 + Math.random() * 0.009,
        });
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let canvasW = 0;
    let canvasH = 0;
    let animId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = window.innerWidth;
      canvasH = window.innerHeight;
      canvas.width = Math.floor(canvasW * dpr);
      canvas.height = Math.floor(canvasH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createPetal() {
      const kind = Math.random() < 0.12 ? 'flower' : 'petal';
      return {
        x: Math.random() * canvasW,
        y: Math.random() * canvasH,
        kind,
        size: 4 + Math.random() * 5.5,
        speedY: 0.45 + Math.random() * 0.9,
        speedX: -0.3 + Math.random() * 0.6,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        swayPhase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.42,
        color: randomColor(),
        flowerColors: kind === 'flower' ? createFlowerColors() : null,
      };
    }

    resize();
    const count = canvasW < 600 ? 22 : 34;
    const petals = Array.from({ length: count }, createPetal);

    function draw() {
      ctx.clearRect(0, 0, canvasW, canvasH);

      for (const p of petals) {
        p.y += p.speedY;
        p.swayPhase += 0.015;
        p.x += p.speedX + Math.sin(p.swayPhase) * 0.45;
        p.rotation += p.spin;

        if (p.y > canvasH + 20) {
          p.y = -18;
          p.x = Math.random() * canvasW;
        }
        if (p.x > canvasW + 20) p.x = -16;
        if (p.x < -20) p.x = canvasW + 16;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        drawParticle(ctx, p);
        ctx.restore();
      }

      const confetti = confettiRef.current;
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.14;
        c.vx *= 0.99;
        c.rotation += c.spin;
        c.life -= c.decay;

        if (c.life <= 0) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.globalAlpha = Math.max(0, c.life);
        drawParticle(ctx, c);
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    if (!prefersReducedMotion) {
      draw();
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} id="petals-canvas" aria-hidden="true" />;
});

export default PetalsCanvas;
