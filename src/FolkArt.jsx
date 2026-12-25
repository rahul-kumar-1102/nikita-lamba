import React from 'react';
import { motion } from 'framer-motion';

/* Traditional Rajasthani Toran: mango leaves (aam ke patte), marigolds & tassels */
export function ToranGarland() {
  const swags = [0, 1, 2, 3, 4];
  return (
    <div className="toran-garland" aria-hidden="true">
      <svg
        viewBox="0 0 600 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin meet"
      >
        {/* Top woven string */}
        <path
          d="M0 7 Q150 11 300 7 Q450 3 600 7"
          stroke="#c88a2e"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {swags.map(i => {
          const x = i * 120;
          const cx = x + 60;
          return (
            <g key={i}>
              {/* Hanging marigold drape */}
              <path
                d={`M${x} 7 Q${cx} 36 ${x + 120} 7`}
                stroke="#d98b24"
                strokeWidth="3.5"
                strokeDasharray="2 9"
                strokeLinecap="round"
              />
              {/* Mango leaves along swag */}
              <path
                d={`M${x + 26} 13 C${x + 18} 25 ${x + 22} 36 ${x + 28} 41 C${x + 34} 34 ${x + 36} 23 ${x + 26} 13 Z`}
                fill="#526b34"
                stroke="#384c22"
                strokeWidth="0.9"
              />
              <path
                d={`M${x + 94} 13 C${x + 84} 23 ${x + 86} 34 ${x + 92} 41 C${x + 98} 36 ${x + 102} 25 ${x + 94} 13 Z`}
                fill="#4a632e"
                stroke="#384c22"
                strokeWidth="0.9"
              />
              {/* Center mango leaf */}
              <path
                d={`M${cx} 20 C${cx - 8} 30 ${cx - 6} 42 ${cx} 48 C${cx + 6} 42 ${cx + 8} 30 ${cx} 20 Z`}
                fill="#5e7839"
                stroke="#384c22"
                strokeWidth="0.9"
              />
              <path
                d={`M${cx} 22 L${cx} 44`}
                stroke="#91ad5d"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
              {/* Center marigold flower */}
              <circle cx={cx} cy="22" r="7.5" fill="#e68a1e" />
              <circle cx={cx} cy="22" r="5" fill="#f7be42" />
              <circle cx={cx} cy="22" r="2" fill="#9c2f23" />
              {/* Knot flower between swags */}
              {i > 0 && (
                <g>
                  <line
                    x1={x}
                    y1="7"
                    x2={x}
                    y2="34"
                    stroke="#b8762a"
                    strokeWidth="1.2"
                  />
                  <circle cx={x} cy="11" r="6" fill="#d97b1c" />
                  <circle cx={x} cy="11" r="3.4" fill="#f6c44f" />
                  <circle cx={x} cy="23" r="3.5" fill="#9f2f25" />
                  {/* Small crimson tassel */}
                  <path
                    d={`M${x} 26 L${x - 4.5} 40 Q${x} 43 ${x + 4.5} 40 Z`}
                    fill="#9f2f25"
                    stroke="#e8b64f"
                    strokeWidth="0.8"
                  />
                </g>
              )}
            </g>
          );
        })}
        {/* End tassels */}
        {[8, 592].map(ex => (
          <g key={ex}>
            <line x1={ex} y1="7" x2={ex} y2="30" stroke="#c88a2e" strokeWidth="1.4" />
            <circle cx={ex} cy="12" r="5" fill="#e68a1e" />
            <path
              d={`M${ex} 17 L${ex - 4} 32 Q${ex} 35 ${ex + 4} 32 Z`}
              fill="#9f2f25"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Rural Mandana geometric corner motif (drawn in geru red & ochre) */
export function MandanaCorner({ position = 'tl' }) {
  return (
    <svg
      className={`mandana-corner mandana-${position}`}
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 66 V20 Q6 6 20 6 H66"
        stroke="#8f3425"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 58 V24 Q12 12 24 12 H58"
        stroke="#c08030"
        strokeWidth="1"
        strokeDasharray="2.5 3.5"
      />
      {/* Folk lotus / diamond cluster */}
      <path
        d="M18 18 L34 18 L26 26 L18 34 Z"
        fill="rgba(143, 52, 37, 0.14)"
        stroke="#8f3425"
        strokeWidth="1.2"
      />
      <path
        d="M18 18 L27 12 L26 26 L12 27 Z"
        fill="rgba(216, 147, 40, 0.22)"
        stroke="#b47126"
        strokeWidth="0.9"
      />
      <circle cx="18" cy="18" r="2.6" fill="#8f3425" />
      <circle cx="38" cy="14" r="1.7" fill="#c08030" />
      <circle cx="14" cy="38" r="1.7" fill="#c08030" />
      <circle cx="31" cy="31" r="1.8" fill="#526b34" />
      <circle cx="48" cy="11" r="1.2" fill="#8f3425" />
      <circle cx="11" cy="48" r="1.2" fill="#8f3425" />
    </svg>
  );
}

/* Faint rotating Mandana chakra watermark in the warm terracotta background */
export function MandanaWatermark() {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div className="mandana-watermark" aria-hidden="true">
      <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="180" cy="180" r="168" stroke="currentColor" strokeWidth="1" strokeDasharray="4 7" />
        <circle cx="180" cy="180" r="142" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="180" cy="180" r="98" stroke="currentColor" strokeWidth="0.8" />
        {petals.map(deg => (
          <g key={deg} transform={`rotate(${deg} 180 180)`}>
            <path
              d="M180 38 C194 64 196 90 180 116 C164 90 166 64 180 38 Z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M180 18 L187 30 L180 42 L173 30 Z"
              fill="currentColor"
              fillOpacity="0.25"
            />
            <circle cx="180" cy="24" r="2.2" fill="currentColor" />
          </g>
        ))}
        <circle cx="180" cy="180" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
      </svg>
    </div>
  );
}

/* Subtle Rajasthani Jharokha / Haveli cusped arch crowning the cover */
export function JharokhaArch() {
  return (
    <svg
      className="jharokha-arch"
      viewBox="0 0 420 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 60 C14 38 42 36 62 38 C76 22 104 20 126 28 C148 12 182 8 210 4 C238 8 272 12 294 28 C316 20 344 22 358 38 C378 36 406 38 406 60"
        stroke="#9b3a28"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M28 58 C28 43 50 42 68 43 C82 29 108 28 128 34 C148 20 182 16 210 12 C238 16 272 20 292 34 C312 28 338 29 352 43 C370 42 392 43 392 58"
        stroke="#c88d36"
        strokeWidth="1.1"
        strokeDasharray="3 4"
      />
      {/* Top finial */}
      <circle cx="210" cy="4" r="3" fill="#b8762a" />
      <circle cx="210" cy="18" r="2.2" fill="#8f3425" />
      <circle cx="126" cy="28" r="2" fill="#526b34" />
      <circle cx="294" cy="28" r="2" fill="#526b34" />
      <circle cx="62" cy="38" r="2" fill="#c88d36" />
      <circle cx="358" cy="38" r="2" fill="#c88d36" />
    </svg>
  );
}

/* Sacred Ganesh & Lotus Mandana seal */
export function GaneshMandana() {
  const dots = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <div className="ganesh-mark" aria-label="Shri Ganesh">
      <div className="ganesh-halo-wrap">
        <svg className="halo-ring" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="43" stroke="#be8232" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="48" cy="48" r="36" stroke="#963928" strokeWidth="1.2" />
          {dots.map(deg => (
            <circle
              key={deg}
              cx="48"
              cy="8"
              r="2.2"
              fill={deg % 60 === 0 ? '#963928' : '#d89328'}
              transform={`rotate(${deg} 48 48)`}
            />
          ))}
        </svg>
        <div className="ganesh-halo">ॐ</div>
      </div>
      <div className="ganesh-symbol">॥ श्री गणेशाय नमः ॥</div>
    </div>
  );
}

/* Custom Rajasthani rural folk-art medallions for the 4 wedding ceremonies */
export function EventEmblem({ type }) {
  return (
    <div className="event-emblem" aria-hidden="true">
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Terracotta scalloped clay medallion frame */}
        <circle cx="48" cy="48" r="42" fill="#f7e3b6" stroke="#a64b2a" strokeWidth="1.8" />
        <circle cx="48" cy="48" r="36" stroke="#c88d36" strokeWidth="1.1" strokeDasharray="3 4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
          <circle
            key={deg}
            cx="48"
            cy="6"
            r="2"
            fill={deg % 90 === 0 ? '#983526' : '#d89328'}
            transform={`rotate(${deg} 48 48)`}
          />
        ))}

        {type === 'haldi' && (
          <g>
            {/* Mango leaves behind earthen Haldi matki */}
            <path d="M48 40 C38 28 31 27 28 28 C30 37 36 44 48 44 Z" fill="#526b34" />
            <path d="M48 40 C58 28 65 27 68 28 C66 37 60 44 48 44 Z" fill="#4a632e" />
            {/* Turmeric heap */}
            <path d="M36 44 Q48 26 60 44 Z" fill="#eab326" stroke="#b87618" strokeWidth="1" />
            {/* Earthen Haldi clay pot / matki */}
            <path
              d="M32 45 C26 52 27 68 48 69 C69 68 70 52 64 45 Z"
              fill="#b85b30"
              stroke="#742c1a"
              strokeWidth="1.4"
            />
            <ellipse cx="48" cy="45" rx="16.5" ry="4" fill="#d97d3f" stroke="#742c1a" strokeWidth="1.2" />
            {/* Painted folk stripe on matki */}
            <path
              d="M31 56 Q48 62 65 56"
              stroke="#fce4a6"
              strokeWidth="1.6"
              strokeDasharray="2 5"
              strokeLinecap="round"
            />
            <path d="M36 62 L40 59 L44 62 L48 59 L52 62 L56 59 L60 62" stroke="#f5cb64" strokeWidth="1.1" />
            {/* Small marigold petals beside pot */}
            <circle cx="29" cy="67" r="3" fill="#e68a1e" />
            <circle cx="67" cy="67" r="3" fill="#f5b832" />
          </g>
        )}

        {type === 'sangeet' && (
          <g>
            {/* Traditional tilted Dholak */}
            <g transform="rotate(-18 48 50)">
              <path
                d="M27 38 C38 30 58 30 69 38 L69 60 C58 68 38 68 27 60 Z"
                fill="#9e3c27"
                stroke="#5d1e15"
                strokeWidth="1.4"
              />
              {/* Rope lacing (dori) */}
              <path
                d="M30 39 L40 62 L48 34 L56 62 L66 39"
                stroke="#f5cb64"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Wooden drumheads */}
              <ellipse cx="27" cy="49" rx="5.5" ry="12" fill="#f3dfb5" stroke="#5d1e15" strokeWidth="1.2" />
              <ellipse cx="69" cy="49" rx="5.5" ry="12" fill="#f3dfb5" stroke="#5d1e15" strokeWidth="1.2" />
              <circle cx="27" cy="49" r="2.8" fill="#5d1e15" />
            </g>
            {/* Floating folk music sparkles */}
            <path d="M62 24 v9 m0-9 l6-2 v9" stroke="#8f3425" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="60" cy="33" r="2.1" fill="#8f3425" />
            <circle cx="66" cy="31" r="2.1" fill="#8f3425" />
            <circle cx="30" cy="28" r="2" fill="#d89328" />
          </g>
        )}

        {type === 'varmala' && (
          <g>
            {/* Dual interlocking Jaimala garlands */}
            <path
              d="M24 30 C22 52 33 67 48 67 C63 67 74 52 72 30"
              stroke="#e3821c"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray="1 8"
            />
            <path
              d="M24 30 C22 52 33 67 48 67 C63 67 74 52 72 30"
              stroke="#f9c84e"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 8"
            />
            {/* Inner crimson rose strand */}
            <path
              d="M32 32 C31 48 39 58 48 58 C57 58 65 48 64 32"
              stroke="#9e2f2b"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeDasharray="1 7.5"
            />
            {/* Center lotus medallion */}
            <path
              d="M48 48 C43 56 44 65 48 72 C52 65 53 56 48 48 Z"
              fill="#b8342d"
              stroke="#f6c75a"
              strokeWidth="0.9"
            />
            <path d="M48 52 C41 54 37 59 38 64 C43 65 47 61 48 52 Z" fill="#d97b1c" />
            <path d="M48 52 C55 54 59 59 58 64 C53 65 49 61 48 52 Z" fill="#d97b1c" />
            {/* Mango leaf accents at top */}
            <circle cx="24" cy="29" r="3" fill="#526b34" />
            <circle cx="72" cy="29" r="3" fill="#526b34" />
          </g>
        )}

        {type === 'phere' && (
          <g>
            {/* Sacred fire (Agni) */}
            <motion.g
              animate={{ scaleY: [1, 1.08, 0.96, 1], y: [0, -1, 0.5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '48px', originY: '56px' }}
            >
              <path
                d="M48 22 C54 32 61 39 56 51 C54 56 42 56 40 51 C35 39 42 32 48 22 Z"
                fill="#e26e1d"
              />
              <path
                d="M48 31 C52 38 55 43 52 50 C50 54 46 54 44 50 C41 43 44 38 48 31 Z"
                fill="#f8c241"
              />
              <path
                d="M48 39 C50 43 51 47 48 51 C45 47 46 43 48 39 Z"
                fill="#fff2be"
              />
            </motion.g>
            {/* Brick-red stepped Havan Kund */}
            <path d="M30 51 H66 L61 60 H35 Z" fill="#a8492a" stroke="#6c2516" strokeWidth="1.2" />
            <path d="M25 60 H71 L66 69 H30 Z" fill="#8b3322" stroke="#5d1d12" strokeWidth="1.2" />
            {/* Samidha (sacred wood sticks) */}
            <line x1="35" y1="50" x2="61" y2="54" stroke="#5d2d18" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="61" y1="50" x2="35" y2="54" stroke="#5d2d18" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

/* Warm clay Diya (earthen lamp) for the closing blessings card */
export function DiyaMark() {
  return (
    <div className="diya-mark" aria-hidden="true">
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="34" r="24" fill="rgba(247, 188, 66, 0.2)" />
        {/* Flickering golden flame */}
        <motion.g
          animate={{ scaleY: [1, 1.1, 0.94, 1], scaleX: [1, 0.96, 1.04, 1] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '44px', originY: '42px' }}
        >
          <path
            d="M44 12 C50 22 54 30 49 38 C46 42 42 42 39 38 C34 30 38 22 44 12 Z"
            fill="#e57d1e"
          />
          <path
            d="M44 21 C47 28 49 33 46 37 C45 39 43 39 42 37 C39 33 41 28 44 21 Z"
            fill="#fbd35a"
          />
          <circle cx="44" cy="34" r="2.2" fill="#fff6d4" />
        </motion.g>
        {/* Clay diya bowl */}
        <path
          d="M17 44 Q44 50 71 44 C69 59 58 67 44 67 C30 67 19 59 17 44 Z"
          fill="#a94a29"
          stroke="#6b2517"
          strokeWidth="1.4"
        />
        <ellipse cx="44" cy="44" rx="27" ry="4.5" fill="#d27335" stroke="#6b2517" strokeWidth="1.2" />
        {/* Traditional white/gold mandana dots on clay bowl */}
        <path
          d="M25 54 Q44 61 63 54"
          stroke="#fce6ad"
          strokeWidth="1.8"
          strokeDasharray="1.5 6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* Subtle floating marigold petals for rural wedding warmth */
export function FloatingPetals() {
  const petals = [
    { left: '6%', delay: 0, duration: 18, size: 12, color: '#e89324' },
    { left: '18%', delay: 5, duration: 22, size: 10, color: '#f3be49' },
    { left: '78%', delay: 2, duration: 20, size: 13, color: '#d9721e' },
    { left: '91%', delay: 8, duration: 24, size: 11, color: '#f2ba45' },
    { left: '44%', delay: 11, duration: 26, size: 9, color: '#c44b2b' },
    { left: '64%', delay: 6, duration: 21, size: 11, color: '#e89324' }
  ];

  return (
    <div className="floating-petals" aria-hidden="true">
      {petals.map((p, i) => (
        <motion.span
          key={i}
          className="petal"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.72,
            background: p.color
          }}
          initial={{ y: '-8vh', rotate: 0, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, i % 2 === 0 ? 22 : -22, i % 2 === 0 ? -12 : 12, 0],
            rotate: i % 2 === 0 ? 260 : -240,
            opacity: [0, 0.42, 0.42, 0]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
}
