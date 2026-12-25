import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import envelopeCover from './assets/envelope-cover.jpg';

const OPEN_DURATION_MS = 3250;
const REDUCED_DURATION_MS = 550;

/* Ornate royal gold damask pattern used inside the opened envelope & flap backfaces */
function DamaskLining() {
  return (
    <svg
      className="envelope-damask-svg"
      viewBox="0 0 240 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="royal-damask"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M40 6 C48 20 58 26 68 40 C58 54 48 60 40 74 C32 60 22 54 12 40 C22 26 32 20 40 6 Z"
            fill="none"
            stroke="#e4b85e"
            strokeWidth="1.2"
            strokeOpacity="0.52"
          />
          <path
            d="M40 16 C45 26 52 31 58 40 C52 49 45 54 40 64 C35 54 28 49 22 40 C28 31 35 26 40 16 Z"
            fill="#d9a441"
            fillOpacity="0.22"
            stroke="#f5d589"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
          <circle cx="40" cy="40" r="5" fill="#f0c869" fillOpacity="0.5" />
          <path
            d="M0 0 C12 8 16 14 16 24 M80 0 C68 8 64 14 64 24 M0 80 C12 72 16 66 16 56 M80 80 C68 72 64 66 64 56"
            fill="none"
            stroke="#e4b85e"
            strokeWidth="1"
            strokeOpacity="0.42"
          />
          <circle cx="0" cy="0" r="6" fill="#d9a441" fillOpacity="0.3" />
          <circle cx="80" cy="0" r="6" fill="#d9a441" fillOpacity="0.3" />
          <circle cx="0" cy="80" r="6" fill="#d9a441" fillOpacity="0.3" />
          <circle cx="80" cy="80" r="6" fill="#d9a441" fillOpacity="0.3" />
          <circle cx="40" cy="2" r="2" fill="#f6d98c" fillOpacity="0.65" />
          <circle cx="40" cy="78" r="2" fill="#f6d98c" fillOpacity="0.65" />
          <circle cx="2" cy="40" r="2" fill="#f6d98c" fillOpacity="0.65" />
          <circle cx="78" cy="40" r="2" fill="#f6d98c" fillOpacity="0.65" />
        </pattern>
      </defs>
      <rect width="240" height="240" fill="url(#royal-damask)" />
    </svg>
  );
}

/* High-FPS 3D rose petal fountain + golden embers burst */
function RosePetalBurstCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: rect.width, h: rect.height };
    };

    let { w, h } = resize();
    const onResize = () => {
      ({ w, h } = resize());
    };
    window.addEventListener('resize', onResize);

    const originX = w * 0.5;
    const originY = h * 0.4775;
    const scaleBase = Math.min(w, h) / 760;

    // Two cinematic waves of velvet crimson rose petals with golden backlit rims
    const petals = Array.from({ length: 68 }, (_, i) => {
      const wave = i < 34 ? 0 : 1;
      const delay = wave === 0 ? 780 + Math.random() * 240 : 1040 + Math.random() * 440;
      const angle =
        wave === 0
          ? -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.45
          : Math.random() * Math.PI * 2;
      const speed =
        (wave === 0 ? 220 + Math.random() * 340 : 190 + Math.random() * 410) *
        Math.max(0.7, scaleBase);
      const depth = 0.45 + Math.random() * 1.25;
      const hues = [
        ['#d91e2b', '#8d0914', '#4b030a'],
        ['#c6192a', '#7c0813', '#420208'],
        ['#e62c32', '#9b0f1b', '#52050d'],
        ['#b01224', '#6d0712', '#390208']
      ];
      const palette = hues[i % hues.length];

      return {
        delay,
        x: originX + (Math.random() - 0.5) * 34 * scaleBase,
        y: originY + (Math.random() - 0.5) * 26 * scaleBase,
        vx: Math.cos(angle) * speed * (wave === 0 ? 1.05 : 1.15),
        vy: Math.sin(angle) * speed - (wave === 0 ? 150 : 60) * scaleBase,
        size: (16 + Math.random() * 24) * depth * Math.max(0.75, scaleBase),
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 5.2,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 2.2 + Math.random() * 4.2,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: (26 + Math.random() * 52) * scaleBase,
        depth,
        palette,
        goldEdge: Math.random() > 0.25,
        life: 1600 + Math.random() * 900,
        curl: 0.72 + Math.random() * 0.48
      };
    });

    // Shimmering golden dust embers radiating out of the envelope
    const sparkles = Array.from({ length: 48 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = (60 + Math.random() * 280) * Math.max(0.7, scaleBase);
      return {
        delay: 420 + Math.random() * 950,
        x: originX + (Math.random() - 0.5) * 60 * scaleBase,
        y: originY + (Math.random() - 0.5) * 35 * scaleBase,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 65 * scaleBase,
        r: (1.6 + Math.random() * 3.4) * Math.max(0.8, scaleBase),
        twinklePhase: Math.random() * Math.PI * 2,
        life: 1400 + Math.random() * 1100
      };
    });

    const drawPetal = (p, tSec, alpha) => {
      const px =
        p.x +
        p.vx * tSec * (1 - Math.min(0.45, tSec * 0.22)) +
        Math.sin(tSec * 3.4 + p.swayPhase) * p.swayAmp * Math.min(1, tSec * 0.9);
      const py = p.y + p.vy * tSec + 0.5 * (240 * scaleBase) * tSec * tSec;
      const zoom = 1 + tSec * (0.42 * p.depth);
      const s = p.size * zoom;
      const flipCos = Math.cos(p.flip + tSec * p.flipSpeed);
      const flipScale = Math.max(0.18, Math.abs(flipCos));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(px, py);
      ctx.rotate(p.rot + tSec * p.rotSpeed);
      ctx.scale(1, flipScale);

      // Soft warm shadow for floating depth
      ctx.shadowColor = 'rgba(20, 2, 4, 0.42)';
      ctx.shadowBlur = 8 * p.depth;
      ctx.shadowOffsetY = 4 * p.depth;

      // Sculpted organic rose petal silhouette
      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.bezierCurveTo(
        -s * 0.95 * p.curl,
        s * 0.35,
        -s * 1.02,
        -s * 0.58,
        -s * 0.26,
        -s * 0.72
      );
      ctx.quadraticCurveTo(0, -s * 0.56, s * 0.26, -s * 0.74);
      ctx.bezierCurveTo(
        s * 1.05,
        -s * 0.55,
        s * 0.92 * p.curl,
        s * 0.38,
        0,
        s * 0.65
      );
      ctx.closePath();

      // Rich velvet crimson gradient lit from the golden core
      const grad = ctx.createRadialGradient(
        -s * 0.14,
        -s * 0.28,
        s * 0.08,
        0,
        s * 0.12,
        s * 0.95
      );
      if (flipCos >= 0) {
        grad.addColorStop(0, p.palette[0]);
        grad.addColorStop(0.55, p.palette[1]);
        grad.addColorStop(1, p.palette[2]);
      } else {
        grad.addColorStop(0, p.palette[1]);
        grad.addColorStop(0.7, p.palette[2]);
        grad.addColorStop(1, '#2a0105');
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle golden rim light catching the curled petal edge
      if (p.goldEdge) {
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        const rimGrad = ctx.createLinearGradient(-s * 0.7, -s * 0.7, s * 0.7, s * 0.4);
        rimGrad.addColorStop(0, 'rgba(255, 224, 138, 0.85)');
        rimGrad.addColorStop(0.45, 'rgba(255, 198, 92, 0.45)');
        rimGrad.addColorStop(1, 'rgba(255, 210, 120, 0.05)');
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = Math.max(1, s * 0.075);
        ctx.stroke();
      }

      // Delicate inner sheen vein
      ctx.beginPath();
      ctx.moveTo(0, s * 0.48);
      ctx.quadraticCurveTo(-s * 0.14, 0, -s * 0.04, -s * 0.48);
      ctx.strokeStyle = 'rgba(255, 172, 138, 0.18)';
      ctx.lineWidth = Math.max(0.8, s * 0.035);
      ctx.stroke();

      ctx.restore();
    };

    let rafId = null;
    const start = performance.now();

    const frame = now => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);

      // Draw golden sparkles behind and around petals
      for (const sp of sparkles) {
        const local = elapsed - sp.delay;
        if (local <= 0 || local >= sp.life) continue;
        const p = local / sp.life;
        const t = local / 1000;
        const alpha =
          Math.sin(p * Math.PI) *
          (0.65 + 0.35 * Math.sin(t * 14 + sp.twinklePhase));
        const sx = sp.x + sp.vx * t * 0.72;
        const sy = sp.y + sp.vy * t * 0.72 + 28 * scaleBase * t * t;
        const r = sp.r * (0.65 + 0.55 * (1 - p));

        ctx.save();
        ctx.globalAlpha = alpha;
        const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 2.8);
        g.addColorStop(0, 'rgba(255, 250, 224, 1)');
        g.addColorStop(0.35, 'rgba(255, 212, 108, 0.85)');
        g.addColorStop(1, 'rgba(255, 178, 56, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, r * 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw rose petals sorted slightly by depth so foreground feels closer
      for (const p of petals) {
        const local = elapsed - p.delay;
        if (local <= 0 || local >= p.life) continue;
        const progress = local / p.life;
        const fadeIn = Math.min(1, progress * 7);
        const fadeOut = progress > 0.72 ? 1 - (progress - 0.72) / 0.28 : 1;
        drawPetal(p, local / 1000, fadeIn * fadeOut);
      }

      if (elapsed < OPEN_DURATION_MS + 180) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="petal-burst-canvas" aria-hidden="true" />;
}

/* Detaching crimson velvet ribbon tails drawn to peel outward as the bow unties */
function UntyingRibbon({ opening }) {
  if (!opening) return null;

  return (
    <div className="untying-ribbon-layer" aria-hidden="true">
      {/* Left ribbon half untying & falling */}
      <motion.svg
        className="ribbon-half ribbon-half-left"
        viewBox="0 0 120 150"
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
        animate={{
          x: [-2, -26, -58, -74],
          y: [0, 18, 86, 178],
          rotate: [0, -14, -34, -48],
          opacity: [0.95, 1, 0.85, 0],
          scale: [0.96, 1, 1.04, 0.95]
        }}
        transition={{
          duration: 1.05,
          times: [0, 0.28, 0.68, 1],
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <defs>
          <linearGradient id="velvet-ribbon-l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8f1120" />
            <stop offset="48%" stopColor="#5e0712" />
            <stop offset="100%" stopColor="#350308" />
          </linearGradient>
        </defs>
        <path
          d="M108 10 C82 22 62 56 38 118 L54 134 C76 82 96 42 116 20 Z"
          fill="url(#velvet-ribbon-l)"
          stroke="#a41c2c"
          strokeWidth="1"
        />
        <path
          d="M106 16 C82 32 64 68 46 122"
          fill="none"
          stroke="rgba(255, 190, 160, 0.25)"
          strokeWidth="2"
        />
      </motion.svg>

      {/* Right ribbon half untying & falling */}
      <motion.svg
        className="ribbon-half ribbon-half-right"
        viewBox="0 0 120 150"
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
        animate={{
          x: [2, 28, 60, 76],
          y: [0, 20, 88, 182],
          rotate: [0, 15, 36, 50],
          opacity: [0.95, 1, 0.85, 0],
          scale: [0.96, 1, 1.04, 0.95]
        }}
        transition={{
          duration: 1.05,
          times: [0, 0.28, 0.68, 1],
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <defs>
          <linearGradient id="velvet-ribbon-r" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8f1120" />
            <stop offset="48%" stopColor="#5e0712" />
            <stop offset="100%" stopColor="#350308" />
          </linearGradient>
        </defs>
        <path
          d="M12 10 C38 22 58 56 82 118 L66 134 C44 82 24 42 4 20 Z"
          fill="url(#velvet-ribbon-r)"
          stroke="#a41c2c"
          strokeWidth="1"
        />
        <path
          d="M14 16 C38 32 56 68 74 122"
          fill="none"
          stroke="rgba(255, 190, 160, 0.25)"
          strokeWidth="2"
        />
      </motion.svg>
    </div>
  );
}

/* Reusable exact crop of envelope-cover.jpg mapped inside the square flap box */
function EnvelopeFlapArt({ className = '' }) {
  return (
    <img
      src={envelopeCover}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`flap-source-img ${className}`}
    />
  );
}

export default function EnvelopeOpening({ onStartMusic, onComplete }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'opening'
  const timerRef = useRef(null);
  const startedRef = useRef(false);

  const triggerOpen = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    // Fire music start synchronously inside the user gesture handler
    onStartMusic?.();
    setPhase('opening');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const total = prefersReduced ? REDUCED_DURATION_MS : OPEN_DURATION_MS;
    timerRef.current = setTimeout(() => {
      onComplete?.();
    }, total);
  }, [onStartMusic, onComplete]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const isOpening = phase === 'opening';

  return (
    <motion.div
      className="envelope-gate"
      initial={{ opacity: 1 }}
      animate={
        isOpening
          ? { opacity: [1, 1, 1, 0] }
          : { opacity: 1 }
      }
      transition={
        isOpening
          ? {
              duration: 3.15,
              times: [0, 0.7, 0.84, 1],
              ease: [0.22, 1, 0.36, 1]
            }
          : { duration: 0.25 }
      }
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
    >
      <motion.div
        className={`envelope-frame ${isOpening ? 'is-opening' : ''}`}
        onClick={triggerOpen}
        animate={
          isOpening
            ? {
                scale: [1, 1.02, 1.08, 1.12]
              }
            : { scale: 1 }
        }
        transition={
          isOpening
            ? {
                duration: 3.15,
                times: [0, 0.25, 0.74, 1],
                ease: [0.22, 1, 0.36, 1]
              }
            : { duration: 0.3 }
        }
      >
        {/* Exact 9:16 coordinate-locked stage so all flaps align pixel-for-pixel */}
        <div className="envelope-stage">
          {/* Base full envelope art */}
          <img
            className="envelope-art"
            src={envelopeCover}
            alt="Royal crimson velvet wedding invitation envelope with gold filigree and ruby bow"
            draggable="false"
          />

          {/* Soft velvet mask fades over the lower ribbon tips as the bow releases */}
          <motion.div
            className="ribbon-tail-mask"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpening ? 1 : 0 }}
            transition={{ duration: 0.38, delay: 0.08, ease: 'easeOut' }}
          />

          {/* 3D Envelope square cavity & folding triangular flaps */}
          <div className="envelope-box" aria-hidden="true">
            {/* Revealed gold-damask interior behind the opening flaps */}
            <motion.div
              className="envelope-interior"
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpening ? 1 : 0 }}
              transition={{ duration: 0.2, delay: 0.06 }}
            >
              <DamaskLining />
              <motion.div
                className="envelope-core-glow"
                initial={{ opacity: 0, scale: 0.2 }}
                animate={
                  isOpening
                    ? { opacity: [0, 0.95, 1, 0.72], scale: [0.2, 1.1, 1.45, 1.7] }
                    : { opacity: 0, scale: 0.2 }
                }
                transition={{
                  duration: 2.1,
                  delay: 0.28,
                  times: [0, 0.25, 0.62, 1],
                  ease: [0.22, 1, 0.36, 1]
                }}
              />
            </motion.div>

            {/* Left flap */}
            <motion.div
              className="envelope-flap flap-left"
              initial={{ rotateY: 0 }}
              animate={isOpening ? { rotateY: -158 } : { rotateY: 0 }}
              transition={{
                duration: 0.92,
                delay: 0.78,
                ease: [0.32, 0.02, 0.2, 1]
              }}
            >
              <div className="flap-face flap-front flap-clip-left">
                <EnvelopeFlapArt />
              </div>
              <div className="flap-face flap-back flap-clip-left">
                <DamaskLining />
              </div>
            </motion.div>

            {/* Right flap */}
            <motion.div
              className="envelope-flap flap-right"
              initial={{ rotateY: 0 }}
              animate={isOpening ? { rotateY: 158 } : { rotateY: 0 }}
              transition={{
                duration: 0.92,
                delay: 0.78,
                ease: [0.32, 0.02, 0.2, 1]
              }}
            >
              <div className="flap-face flap-front flap-clip-right">
                <EnvelopeFlapArt />
              </div>
              <div className="flap-face flap-back flap-clip-right">
                <DamaskLining />
              </div>
            </motion.div>

            {/* Bottom flap */}
            <motion.div
              className="envelope-flap flap-bottom"
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: -156 } : { rotateX: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.86,
                ease: [0.32, 0.02, 0.2, 1]
              }}
            >
              <div className="flap-face flap-front flap-clip-bottom">
                <EnvelopeFlapArt />
              </div>
              <div className="flap-face flap-back flap-clip-bottom">
                <DamaskLining />
              </div>
            </motion.div>

            {/* Top flap opens first, letting golden rays shoot upward */}
            <motion.div
              className="envelope-flap flap-top"
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: 168 } : { rotateX: 0 }}
              transition={{
                duration: 0.92,
                delay: 0.22,
                ease: [0.32, 0.02, 0.2, 1]
              }}
            >
              <div className="flap-face flap-front flap-clip-top">
                <EnvelopeFlapArt />
              </div>
              <div className="flap-face flap-back flap-clip-top">
                <DamaskLining />
              </div>
            </motion.div>
          </div>

          {/* Untying velvet ribbon halves */}
          <UntyingRibbon opening={isOpening} />

          {/* Golden volumetric light rays bursting straight out of the envelope */}
          {isOpening && (
            <motion.div
              className="envelope-god-rays"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.22, rotate: -6 }}
              animate={{
                opacity: [0, 0.92, 1, 0.85, 0],
                scale: [0.22, 0.95, 1.38, 1.65, 1.9],
                rotate: [-6, 0, 8, 14, 18]
              }}
              transition={{
                duration: 2.35,
                delay: 0.34,
                times: [0, 0.2, 0.48, 0.78, 1],
                ease: [0.22, 1, 0.36, 1]
              }}
            />
          )}

          {/* Bright white-gold center flash pop as the brooch unlocks & flaps open */}
          {isOpening && (
            <motion.div
              className="envelope-flash-bloom"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.15 }}
              animate={{
                opacity: [0, 0.95, 0.78, 1, 0],
                scale: [0.15, 0.9, 1.25, 2.2, 2.8]
              }}
              transition={{
                duration: 2.4,
                delay: 0.16,
                times: [0, 0.12, 0.38, 0.78, 1],
                ease: [0.22, 1, 0.36, 1]
              }}
            />
          )}

          {/* Subtle shimmering glints across the jeweled brooch while idle */}
          {!isOpening && (
            <>
              <span className="brooch-glint glint-one" aria-hidden="true" />
              <span className="brooch-glint glint-two" aria-hidden="true" />
              <span className="brooch-glint glint-three" aria-hidden="true" />
            </>
          )}

          {/* Interactive tap cue & button below the crimson bow */}
          <motion.div
            className="envelope-cta"
            animate={
              isOpening
                ? { opacity: 0, y: 18, scale: 0.92, pointerEvents: 'none' }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="envelope-tap-orb"
              onClick={e => {
                e.stopPropagation();
                triggerOpen();
              }}
              aria-label="Tap to begin invitation"
            >
              <span className="tap-ripple ripple-one" aria-hidden="true" />
              <span className="tap-ripple ripple-two" aria-hidden="true" />
              <motion.svg
                className="tap-hand"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                animate={{ y: [0, -3.5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <path
                  d="M11 3.5a1.6 1.6 0 0 1 3.2 0v6.6l.8-.4a1.6 1.6 0 0 1 2.2 1l.2-.1a1.5 1.5 0 0 1 2 1l.5 1.5a6.2 6.2 0 0 1-.8 5.2l-.7 1.1a3 3 0 0 1-2.5 1.4H11a3.2 3.2 0 0 1-2.5-1.2l-3.1-3.8a1.5 1.5 0 0 1 2.1-2.1l1.9 1.6V5a1.6 1.6 0 0 1 1.6-1.5Z"
                  fill="#f6cf78"
                  stroke="#6b2e10"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </button>

            <motion.button
              type="button"
              className="envelope-begin-btn"
              onClick={e => {
                e.stopPropagation();
                triggerOpen();
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              TAP TO BEGIN INVITATION
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Full-viewport canvas for 3D tumbling crimson rose petals & golden embers */}
      <RosePetalBurstCanvas active={isOpening} />

      {/* Warm golden transition veil near the end to blend into the Rajasthani invitation */}
      {isOpening && (
        <motion.div
          className="envelope-reveal-veil"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 0.42, 0] }}
          transition={{
            duration: 3.15,
            times: [0, 0.62, 0.84, 1],
            ease: 'easeInOut'
          }}
        />
      )}
    </motion.div>
  );
}
