(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotionQuery.matches) return;

  const season = (window.__L38_SEASON || document.documentElement.dataset.season || 'winter').toLowerCase();

  /* Sync gentle scroll parallax on spring SVG blossom overlays with .leaf twigs */
  if (season === 'spring') {
    const blossoms = [...document.querySelectorAll('.spring-blossom')];
    if (blossoms.length) {
      const syncBlossomScroll = () => {
        const y = window.scrollY;
        for (let i = 0; i < blossoms.length; i++) {
          const idx = Number(blossoms[i].dataset.leafIdx || 0);
          blossoms[i].style.translate = `0 ${y * (0.12 + idx * 0.06)}px`;
        }
      };
      window.addEventListener('scroll', syncBlossomScroll, { passive: true });
      syncBlossomScroll();
    }
  }

  /* Summer uses only CSS .hero__sunbeams — no falling particles */
  if (season === 'summer') return;

  /* ---------------- Viewport Falling Particles Canvas ---------------- */
  const canvas = document.createElement('canvas');
  canvas.id = season === 'winter' ? 'snow-canvas' : 'season-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '1'
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  /* Optional Hero-bounded Bees Canvas (spring ONLY, strictly inside .hero__bg) */
  let heroBg = null;
  let beeCanvas = null;
  let beeCtx = null;
  let beeWidth = 0;
  let beeHeight = 0;
  let heroVisible = true;

  if (season === 'spring') {
    heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
      beeCanvas = document.createElement('canvas');
      beeCanvas.className = 'hero__bees-canvas';
      beeCanvas.setAttribute('aria-hidden', 'true');
      Object.assign(beeCanvas.style, {
        position: 'absolute',
        inset: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: '3'
      });
      heroBg.appendChild(beeCanvas);
      beeCtx = beeCanvas.getContext('2d');

      if ('IntersectionObserver' in window) {
        const heroEl = document.querySelector('.hero') || heroBg;
        const heroIo = new IntersectionObserver(entries => {
          heroVisible = entries.some(e => e.isIntersecting);
        }, { threshold: 0 });
        heroIo.observe(heroEl);
      }
    }
  }

  let width = 0;
  let height = 0;
  let particles = [];
  let bees = [];
  let rafId = 0;
  let tick = 0;

  const SPRING_PETAL_COLORS = [
    [255, 206, 224], // soft blossom pink
    [255, 224, 210], // delicate peach
    [255, 246, 250], // apple-blossom white
    [251, 182, 206], // gentle rose blush
    [255, 198, 188]  // soft coral-blush
  ];

  const AUTUMN_LEAF_COLORS = [
    [238, 178, 46],  // amber-yellow
    [226, 118, 43],  // warm orange
    [198, 91, 58],   // terracotta
    [186, 150, 48],  // mustard-olive
    [156, 62, 68]    // burgundy-amber
  ];

  /* --- Winter snow: exact same math, count, speeds & rgba as snow.js --- */
  function createWinterFlake(randomY = false) {
    return {
      x: Math.random() * (width || window.innerWidth),
      y: randomY ? Math.random() * (height || window.innerHeight) : -10,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.45 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.35,
      swayAmp: 0.25 + Math.random() * 0.5,
      swayFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.28 + Math.random() * 0.45
    };
  }

  /* --- Spring flower petals (~22-30 gentle bezier petals) --- */
  function createSpringPetal(randomY = false) {
    const rgb = SPRING_PETAL_COLORS[Math.floor(Math.random() * SPRING_PETAL_COLORS.length)];
    return {
      x: Math.random() * (width || window.innerWidth),
      y: randomY ? Math.random() * (height || window.innerHeight) : -18 - Math.random() * 30,
      size: 5.5 + Math.random() * 3.8,
      vy: 0.38 + Math.random() * 0.52,
      vx: (Math.random() - 0.42) * 0.32,
      swayAmp: 0.35 + Math.random() * 0.55,
      swayFreq: 0.009 + Math.random() * 0.012,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.018,
      tiltPhase: Math.random() * Math.PI * 2,
      tiltFreq: 0.014 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      rgb,
      alpha: 0.46 + Math.random() * 0.28
    };
  }

  /* --- Autumn leaves (~20-28 stylized rocking autumn leaves) --- */
  function createAutumnLeaf(randomY = false) {
    const rgb = AUTUMN_LEAF_COLORS[Math.floor(Math.random() * AUTUMN_LEAF_COLORS.length)];
    return {
      x: Math.random() * (width || window.innerWidth),
      y: randomY ? Math.random() * (height || window.innerHeight) : -22 - Math.random() * 36,
      size: 6.8 + Math.random() * 4.2,
      vy: 0.42 + Math.random() * 0.55,
      vx: (Math.random() - 0.45) * 0.28,
      rockAmp: 0.45 + Math.random() * 0.65,
      rockFreq: 0.011 + Math.random() * 0.013,
      baseAngle: (Math.random() - 0.5) * 0.7,
      spinDrift: (Math.random() - 0.5) * 0.006,
      tiltPhase: Math.random() * Math.PI * 2,
      tiltFreq: 0.012 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      kind: Math.random() < 0.55 ? 0 : 1,
      rgb,
      alpha: 0.52 + Math.random() * 0.26
    };
  }

  /* --- Spring hero bees (2-3 tiny charming bees gliding smoothly in hero) --- */
  function spawnBee(slotIdx, initial = false) {
    const w = beeWidth || 960;
    const h = beeHeight || 420;
    const isMobile = w < 760;
    const minX = isMobile ? w * 0.06 : w * 0.28;
    const maxX = w + 28;
    const dir = Math.random() < 0.58 ? 1 : -1;

    const startX = dir === 1 ? minX - 24 : maxX;
    const endX = dir === 1 ? maxX : minX - 24;
    const spanX = Math.max(220, Math.abs(endX - startX));

    const baseY = h * (0.18 + Math.random() * 0.54);
    const speed = 0.68 + Math.random() * 0.36;

    return {
      active: initial ? slotIdx === 0 : true,
      cooldown: initial ? (slotIdx === 0 ? 0 : slotIdx * 135 + Math.floor(Math.random() * 80)) : 0,
      dir,
      x: initial && slotIdx === 0 ? minX + spanX * 0.28 : startX,
      y: baseY,
      minX: minX - 28,
      maxX: maxX + 8,
      baseY,
      slopeY: (Math.random() - 0.5) * 0.12,
      speed,
      amp1: 14 + Math.random() * 18,
      freq1: 0.011 + Math.random() * 0.007,
      amp2: 5 + Math.random() * 8,
      freq2: 0.026 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      wingPhase: Math.random() * Math.PI * 2,
      scale: 0.88 + Math.random() * 0.2,
      age: initial && slotIdx === 0 ? 120 : 0
    };
  }

  function createParticle(randomY = false) {
    if (season === 'spring') return createSpringPetal(randomY);
    if (season === 'autumn') return createAutumnLeaf(randomY);
    return createWinterFlake(randomY);
  }

  function getTargetCount() {
    if (season === 'spring') {
      return Math.min(30, Math.max(22, Math.round((width * height) / 58000)));
    }
    if (season === 'autumn') {
      return Math.min(28, Math.max(20, Math.round((width * height) / 62000)));
    }
    return Math.min(90, Math.max(35, Math.floor((width * height) / 22000)));
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = getTargetCount();
    while (particles.length < targetCount) {
      particles.push(createParticle(true));
    }
    if (particles.length > targetCount) {
      particles.length = targetCount;
    }

    if (beeCanvas && beeCtx && heroBg) {
      const rect = heroBg.getBoundingClientRect();
      beeWidth = Math.max(1, Math.floor(rect.width || width));
      beeHeight = Math.max(1, Math.floor(rect.height || 420));
      beeCanvas.width = Math.floor(beeWidth * dpr);
      beeCanvas.height = Math.floor(beeHeight * dpr);
      beeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!bees.length) {
        bees = [spawnBee(0, true), spawnBee(1, true), spawnBee(2, true)];
      }
    }
  };

  function drawPetal(p) {
    const s = p.size;
    const flutter = 0.52 + 0.48 * Math.abs(Math.cos(tick * p.tiltFreq + p.tiltPhase));
    const [r, g, b] = p.rgb;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, flutter);

    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 0.88, s * 0.35, -s * 0.78, -s * 0.75, -s * 0.14, -s);
    ctx.quadraticCurveTo(0, -s * 0.74, s * 0.14, -s);
    ctx.bezierCurveTo(s * 0.78, -s * 0.75, s * 0.88, s * 0.35, 0, s);
    ctx.closePath();

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, s * 0.85);
    ctx.quadraticCurveTo(0, 0, 0, -s * 0.45);
    ctx.strokeStyle = `rgba(244, 114, 182, ${p.alpha * 0.28})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    ctx.restore();
  }

  function drawAutumnLeaf(p) {
    const s = p.size;
    const rock = p.baseAngle + Math.sin(tick * p.rockFreq + p.phase) * 0.58;
    const tumble = 0.58 + 0.42 * Math.abs(Math.cos(tick * p.tiltFreq + p.tiltPhase));
    const [r, g, b] = p.rgb;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(rock);
    ctx.scale(1, tumble);

    ctx.beginPath();
    if (p.kind === 0) {
      /* Birch / ovate pointed leaf */
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.78, -s * 0.42, s * 0.72, s * 0.48, 0, s * 0.88);
      ctx.bezierCurveTo(-s * 0.72, s * 0.48, -s * 0.78, -s * 0.42, 0, -s);
    } else {
      /* Softly 3-lobed autumn leaf */
      ctx.moveTo(0, -s * 1.05);
      ctx.quadraticCurveTo(s * 0.34, -s * 0.48, s * 0.86, -s * 0.38);
      ctx.quadraticCurveTo(s * 0.46, s * 0.08, s * 0.62, s * 0.52);
      ctx.quadraticCurveTo(s * 0.2, s * 0.62, 0, s * 0.86);
      ctx.quadraticCurveTo(-s * 0.2, s * 0.62, -s * 0.62, s * 0.52);
      ctx.quadraticCurveTo(-s * 0.46, s * 0.08, -s * 0.86, -s * 0.38);
      ctx.quadraticCurveTo(-s * 0.34, -s * 0.48, 0, -s * 1.05);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
    ctx.fill();

    /* Subtle central vein & tiny petiole stem */
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.68);
    ctx.lineTo(0, s * 1.18);
    ctx.strokeStyle = `rgba(92, 45, 22, ${p.alpha * 0.42})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();

    ctx.restore();
  }

  function drawHeroBees() {
    if (!beeCtx || !heroVisible || !beeWidth || !beeHeight) return;
    beeCtx.clearRect(0, 0, beeWidth, beeHeight);

    const leftFadeZone = beeWidth < 760 ? beeWidth * 0.14 : beeWidth * 0.38;

    for (let i = 0; i < bees.length; i++) {
      const b = bees[i];
      if (!b.active) {
        b.cooldown -= 1;
        if (b.cooldown <= 0) {
          bees[i] = spawnBee(i, false);
        }
        continue;
      }

      b.age += 1;
      const vx = b.dir * b.speed;
      const prevY = b.y;
      b.x += vx;
      b.baseY += b.slopeY;
      b.y =
        b.baseY +
        Math.sin(b.age * b.freq1 + b.phase) * b.amp1 +
        Math.sin(b.age * b.freq2 + b.phase * 1.7) * b.amp2;
      const vy = b.y - prevY;

      if (b.x < b.minX || b.x > b.maxX || b.y < -20 || b.y > beeHeight + 20) {
        b.active = false;
        b.cooldown = 160 + Math.floor(Math.random() * 240); // calm 2.7s - 6.7s pause
        continue;
      }

      /* Smooth fade near boundaries & left text safety zone */
      let edgeAlpha = 1;
      if (b.x < leftFadeZone) {
        edgeAlpha = Math.max(0, Math.min(1, (b.x - b.minX) / Math.max(1, leftFadeZone - b.minX)));
      } else if (b.x > beeWidth - 42) {
        edgeAlpha = Math.max(0, Math.min(1, (b.maxX - b.x) / 48));
      }
      if (edgeAlpha <= 0.02) continue;

      const pitch = Math.max(-0.48, Math.min(0.48, Math.atan2(vy, Math.abs(vx)) * 0.72));
      const flap = Math.sin(tick * 0.62 + b.wingPhase);
      const rx = 5.1 * b.scale;
      const ry = 3.35 * b.scale;

      beeCtx.save();
      beeCtx.globalAlpha = edgeAlpha * 0.92;
      beeCtx.translate(b.x, b.y);
      beeCtx.scale(b.dir, 1);
      beeCtx.rotate(pitch);

      /* Back wing (translucent sky-white) */
      beeCtx.save();
      beeCtx.translate(-0.4 * b.scale, -ry * 0.72);
      beeCtx.rotate(-0.55 + flap * 0.36);
      beeCtx.beginPath();
      beeCtx.ellipse(-1.4 * b.scale, -2.8 * b.scale, 2.3 * b.scale, 3.8 * b.scale, -0.25, 0, Math.PI * 2);
      beeCtx.fillStyle = 'rgba(240, 249, 255, 0.66)';
      beeCtx.fill();
      beeCtx.restore();

      /* Tiny stinger & delicate antennae */
      beeCtx.beginPath();
      beeCtx.moveTo(-rx + 0.4, 0);
      beeCtx.lineTo(-rx - 1.6 * b.scale, 0);
      beeCtx.moveTo(rx * 0.78, -ry * 0.42);
      beeCtx.quadraticCurveTo(rx + 1.8 * b.scale, -ry * 1.15, rx + 2.5 * b.scale, -ry * 0.95);
      beeCtx.strokeStyle = 'rgba(59, 35, 20, 0.78)';
      beeCtx.lineWidth = 0.75;
      beeCtx.stroke();

      /* Striped golden-yellow & dark-brown oval body */
      beeCtx.save();
      beeCtx.beginPath();
      beeCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      beeCtx.clip();

      beeCtx.fillStyle = '#f6c431';
      beeCtx.fillRect(-rx - 1, -ry - 1, rx * 2 + 2, ry * 2 + 2);

      beeCtx.fillStyle = '#3b2314';
      const w = rx * 2;
      beeCtx.fillRect(-rx, -ry - 1, w * 0.16, ry * 2 + 2);          // dark tail tip
      beeCtx.fillRect(-rx + w * 0.28, -ry - 1, w * 0.14, ry * 2 + 2); // stripe 1
      beeCtx.fillRect(-rx + w * 0.54, -ry - 1, w * 0.14, ry * 2 + 2); // stripe 2
      beeCtx.fillRect(-rx + w * 0.79, -ry - 1, w * 0.24, ry * 2 + 2); // dark head

      /* Subtle warm upper sheen */
      beeCtx.fillStyle = 'rgba(255, 255, 255, 0.26)';
      beeCtx.fillRect(-rx, -ry, w, ry * 0.72);
      beeCtx.restore();

      /* Thin body outline for crispness */
      beeCtx.beginPath();
      beeCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      beeCtx.strokeStyle = 'rgba(59, 35, 20, 0.45)';
      beeCtx.lineWidth = 0.65;
      beeCtx.stroke();

      /* Forewing (fluttering translucent ivory-blue) */
      beeCtx.save();
      beeCtx.translate(0.7 * b.scale, -ry * 0.76);
      beeCtx.rotate(-0.32 - flap * 0.44);
      beeCtx.beginPath();
      beeCtx.ellipse(-1.1 * b.scale, -3.3 * b.scale, 2.7 * b.scale, 4.4 * b.scale, -0.2, 0, Math.PI * 2);
      beeCtx.fillStyle = 'rgba(255, 255, 255, 0.82)';
      beeCtx.fill();
      beeCtx.strokeStyle = 'rgba(148, 197, 238, 0.55)';
      beeCtx.lineWidth = 0.6;
      beeCtx.stroke();
      beeCtx.restore();

      beeCtx.restore();
    }
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    tick += 1;

    if (season === 'winter') {
      for (let i = 0; i < particles.length; i++) {
        const f = particles[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp;

        if (f.y > height + 8) {
          particles[i] = createWinterFlake(false);
          continue;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(215, 232, 255, ${f.alpha})`;
        ctx.fill();
      }
    } else if (season === 'spring') {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
        p.rot += p.vRot + Math.cos(tick * p.swayFreq + p.phase) * 0.004;

        if (p.y > height + 18) {
          particles[i] = createSpringPetal(false);
          continue;
        }
        if (p.x > width + 18) p.x = -18;
        if (p.x < -18) p.x = width + 18;

        drawPetal(p);
      }
      drawHeroBees();
    } else if (season === 'autumn') {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.cos(tick * p.rockFreq + p.phase) * p.rockAmp;
        p.baseAngle += p.spinDrift;

        if (p.y > height + 22) {
          particles[i] = createAutumnLeaf(false);
          continue;
        }
        if (p.x > width + 22) p.x = -22;
        if (p.x < -22) p.x = width + 22;

        drawAutumnLeaf(p);
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const isA11y = () => document.documentElement.classList.contains('a11y');

  const clearCanvases = () => {
    ctx.clearRect(0, 0, width, height);
    if (beeCtx) beeCtx.clearRect(0, 0, beeWidth, beeHeight);
  };

  const onVisibility = () => {
    if (document.hidden || reducedMotionQuery.matches || isA11y()) {
      stopLoop();
      if (reducedMotionQuery.matches || isA11y()) clearCanvases();
    } else if (!rafId) {
      rafId = requestAnimationFrame(draw);
    }
  };

  reducedMotionQuery.addEventListener('change', onVisibility);
  window.addEventListener('a11ychange', onVisibility);

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  if (!isA11y()) rafId = requestAnimationFrame(draw);
})();
