import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

import archFrame from "./assets/haveli-arch-frame.webp";
import leftDoor from "./assets/haveli-door-left.webp";
import rightDoor from "./assets/haveli-door-right.webp";
import courtyard from "./assets/haveli-courtyard.webp";

const OPEN_DURATION_MS = 6400;
const REDUCED_DURATION_MS = 700;

// Heavy carved wood swing curve: slow inertia at start, steady regal swing, soft settle
const DOOR_SWING_EASE = [0.32, 0.04, 0.22, 1];
const ARCH_PASS_EASE = [0.42, 0.02, 0.26, 1];
const COURTYARD_DOLLY_EASE = [0.24, 0.04, 0.2, 1];

// Subtle drifting rose petals once inside the sunlit courtyard
const COURTYARD_PETALS = [
  { left: "14%", size: 11, delay: 3.1, duration: 4.0, drift: "24px", rot: "210deg" },
  { left: "28%", size: 9, delay: 3.4, duration: 3.7, drift: "-18px", rot: "-180deg" },
  { left: "44%", size: 12, delay: 3.2, duration: 4.2, drift: "28px", rot: "260deg" },
  { left: "61%", size: 10, delay: 3.6, duration: 3.8, drift: "-26px", rot: "-220deg" },
  { left: "76%", size: 11, delay: 3.3, duration: 4.1, drift: "20px", rot: "190deg" },
  { left: "87%", size: 9, delay: 3.8, duration: 3.6, drift: "-22px", rot: "-240deg" },
  { left: "22%", size: 8, delay: 3.9, duration: 3.8, drift: "16px", rot: "170deg" },
  { left: "54%", size: 10, delay: 3.7, duration: 3.9, drift: "-14px", rot: "200deg" },
  { left: "69%", size: 9, delay: 4.0, duration: 3.5, drift: "19px", rot: "-165deg" },
];

export default function EnvelopeOpening({ onStartMusic, onComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef(null);
  const startedRef = useRef(false);

  const triggerOpen = useCallback(() => {
    if (startedRef.current) return;

    startedRef.current = true;
    onStartMusic?.();
    setIsOpening(true);

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    timerRef.current = window.setTimeout(() => {
      onComplete?.();
    }, reducedMotion ? REDUCED_DURATION_MS : OPEN_DURATION_MS);
  }, [onStartMusic, onComplete]);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <motion.div
      className={`haveli-gate ${isOpening ? "is-opening" : ""}`}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.9, ease: "easeInOut" },
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Nikita and Deependra wedding invitation"
    >
      {/* Ambient blurred side glow for wide desktop/landscape screens (reuses archFrame to save 125 KB) */}
      <img
        src={archFrame}
        alt=""
        className="haveli-ambient-backdrop"
        aria-hidden="true"
        draggable="false"
        decoding="async"
      />
      <motion.img
        src={courtyard}
        alt=""
        className="haveli-ambient-backdrop haveli-ambient-backdrop--warm"
        aria-hidden="true"
        draggable="false"
        decoding="async"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? 1 : 0 }}
        transition={{ duration: 3.4, delay: 2.2, ease: "easeInOut" }}
      />

      {/* Exact 676:1200 aligned stage — one continuous shot with real foreground/background parallax */}
      <div className="haveli-stage-shell">
        {/* Background: THE ONE & ONLY courtyard (never swapped or duplicated!) */}
        <motion.img
          src={courtyard}
          alt="Celebration courtyard inside the haveli"
          className="haveli-stage-courtyard"
          draggable="false"
          initial={{ scale: 1.0, filter: "brightness(0.86) saturate(0.95)" }}
          animate={
            isOpening
              ? { scale: 1.13, filter: "brightness(1.03) saturate(1.06)" }
              : { scale: 1.0, filter: "brightness(0.86) saturate(0.95)" }
          }
          transition={{
            scale: { duration: 5.8, delay: 0.6, ease: COURTYARD_DOLLY_EASE },
            filter: { duration: 3.8, delay: 0.5, ease: "easeOut" },
          }}
        />

        {/* Warm sunlight pouring gently down from the marigold courtyard sky once inside */}
        {isOpening && (
          <>
            <motion.div
              className="haveli-courtyard-sunrays"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.55, 0.35] }}
              transition={{
                duration: 3.4,
                delay: 2.8,
                times: [0, 0.5, 1],
                ease: "easeInOut",
              }}
            />

            {/* Floating rose petals drifting gently in the open courtyard air */}
            <div className="haveli-courtyard-petals" aria-hidden="true">
              {COURTYARD_PETALS.map((petal, idx) => (
                <span
                  key={idx}
                  className="haveli-petal"
                  style={{
                    left: petal.left,
                    width: `${petal.size}px`,
                    height: `${Math.round(petal.size * 0.78)}px`,
                    animationDelay: `${petal.delay}s`,
                    animationDuration: `${petal.duration}s`,
                    "--petal-drift": petal.drift,
                    "--petal-rot": petal.rot,
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* Foreground: Archway frame + swinging wooden doors zoom PAST the camera (pure GPU scale + opacity) */}
        <motion.div
          className="haveli-gate-foreground"
          initial={{ scale: 1, opacity: 1 }}
          animate={
            isOpening
              ? { scale: 2.95, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{
            scale: { duration: 2.6, delay: 2.4, ease: ARCH_PASS_EASE },
            opacity: { duration: 0.85, delay: 4.05, ease: "easeInOut" },
          }}
        >
          {/* Dimmed interior shadow that lifts as warm sunlight floods through the opening gap */}
          <motion.div
            className="haveli-interior-shadow"
            aria-hidden="true"
            initial={{ opacity: 0.65 }}
            animate={{ opacity: isOpening ? 0 : 0.65 }}
            transition={{ duration: 3.4, delay: 0.3, ease: "easeOut" }}
          />

          {/* Soft golden sunlight pouring between the parting wooden doors */}
          <motion.div
            className="haveli-seam-glow"
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0.08 }}
            animate={
              isOpening
                ? { opacity: [0, 0.88, 0.5, 0], scaleX: [0.08, 0.75, 1.4, 2] }
                : { opacity: 0, scaleX: 0.08 }
            }
            transition={{
              duration: 4.2,
              delay: 0.32,
              times: [0, 0.25, 0.68, 1],
              ease: "easeOut",
            }}
          />

          {/* Hairline dark seam backing so there is zero subpixel leak before opening */}
          <motion.div
            className="haveli-seam-blocker"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.28, delay: 0.22, ease: "easeOut" }}
          />

          {/* Real 3D perspective container sharing one vanishing point centered in the arch */}
          <div className="haveli-door-perspective">
            {/* Left heavy carved wooden door */}
            <motion.div
              className="haveli-door-leaf haveli-door-leaf--left"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpening ? 104 : 0 }}
              transition={{
                duration: 4.1,
                delay: 0.2,
                ease: DOOR_SWING_EASE,
              }}
            >
              <motion.img
                src={leftDoor}
                alt=""
                className="haveli-door-img"
                draggable="false"
                initial={{ filter: "brightness(1) contrast(1)" }}
                animate={{
                  filter: isOpening
                    ? "brightness(0.56) contrast(1.06)"
                    : "brightness(1) contrast(1)",
                }}
                transition={{ duration: 3.9, delay: 0.3, ease: "easeInOut" }}
              />
              <motion.span
                className="haveli-door-rim haveli-door-rim--left"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpening ? [0, 0.85, 0.3, 0] : 0 }}
                transition={{
                  duration: 4.1,
                  delay: 0.28,
                  times: [0, 0.22, 0.72, 1],
                  ease: "easeOut",
                }}
              />
              <span
                className="haveli-door-thickness haveli-door-thickness--left"
                aria-hidden="true"
              />
            </motion.div>

            {/* Right heavy carved wooden door (trails slightly for human realism) */}
            <motion.div
              className="haveli-door-leaf haveli-door-leaf--right"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpening ? -104 : 0 }}
              transition={{
                duration: 4.1,
                delay: 0.32,
                ease: DOOR_SWING_EASE,
              }}
            >
              <motion.img
                src={rightDoor}
                alt=""
                className="haveli-door-img"
                draggable="false"
                initial={{ filter: "brightness(1) contrast(1)" }}
                animate={{
                  filter: isOpening
                    ? "brightness(0.56) contrast(1.06)"
                    : "brightness(1) contrast(1)",
                }}
                transition={{ duration: 3.9, delay: 0.42, ease: "easeInOut" }}
              />
              <motion.span
                className="haveli-door-rim haveli-door-rim--right"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpening ? [0, 0.85, 0.3, 0] : 0 }}
                transition={{
                  duration: 4.1,
                  delay: 0.4,
                  times: [0, 0.22, 0.72, 1],
                  ease: "easeOut",
                }}
              />
              <span
                className="haveli-door-thickness haveli-door-thickness--right"
                aria-hidden="true"
              />
            </motion.div>
          </div>

          {/* Fixed outer scalloped marble arch facade sitting IN FRONT of the swinging doors */}
          <img
            src={archFrame}
            alt="Traditional Rajasthani haveli entrance"
            className="haveli-arch-frame"
            draggable="false"
            decoding="sync"
          />

          {/* Grounded shadow cast by the stone archway frame */}
          <motion.div
            className="haveli-arch-vignette"
            aria-hidden="true"
            initial={{ opacity: 0.35 }}
            animate={{ opacity: isOpening ? 0 : 0.35 }}
            transition={{ duration: 2.8, delay: 1.0, ease: "easeOut" }}
          />
        </motion.div>

        {/* Tap button anchored at exact geometric center of the wooden door (50%, 62.6%) */}
        <div className="haveli-enter-anchor">
          <motion.button
            type="button"
            className="haveli-enter-button"
            onClick={triggerOpen}
            aria-label="Tap to open the wedding invitation"
            disabled={isOpening}
            initial={{ opacity: 1, scale: 1 }}
            animate={
              isOpening
                ? { opacity: 0, scale: 0.88, pointerEvents: "none" }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.42, ease: "easeOut" }}
          >
            <span className="haveli-tap-circle">
              <span className="haveli-tap-wave wave-one" />
              <span className="haveli-tap-wave wave-two" />
              <span className="haveli-tap-hand" aria-hidden="true">
                ☝
              </span>
              <span className="haveli-tap-circle-text">TAP</span>
            </span>

            <span className="haveli-tap-caption">
              <span className="haveli-tap-title">TAP TO OPEN</span>
              <span className="haveli-tap-message">
                Open the doors to begin our celebration
              </span>
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
