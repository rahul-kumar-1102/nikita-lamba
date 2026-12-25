import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  Music2,
  VolumeX,
  MapPin,
  Phone,
  ChevronDown,
  Heart,
  CalendarDays
} from 'lucide-react';
import {
  ToranGarland,
  MandanaCorner,
  MandanaWatermark,
  JharokhaArch,
  GaneshMandana,
  EventEmblem,
  DiyaMark,
  FloatingPetals
} from './FolkArt.jsx';
import envelopeCover from './assets/envelope-cover.jpg';
import './style.css';

const events = {
  haldi: 'https://maps.app.goo.gl/bmQqgTzJindu6HZA9',
  sangeet: 'https://maps.app.goo.gl/UPMRRk14Uz3CUgih6',
  wedding: 'https://maps.app.goo.gl/r2A1gvSAc3fefScX9'
};

const sectionLabels = [
  'Cover',
  'Blessings',
  'Haldi & Mehndi',
  'Sangeet',
  'Varmala',
  'Phere',
  'RSVP & Blessings'
];

const easeCurve = [0.22, 1, 0.36, 1];
const INITIAL_AUTO_SCROLL_MS = 5000;
const PAGE_HOLD_MS = 5000;
const AUTO_SCROLL_DURATION_MS = 2600;
const MANUAL_SCROLL_DURATION_MS = 1000;

const easeInOutSine = t => -(Math.cos(Math.PI * t) - 1) / 2;

const revealContainer = {
  hidden: { opacity: 0, y: 42, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: easeCurve,
      staggerChildren: 0.08,
      delayChildren: 0.06
    }
  }
};

const revealItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeCurve }
  }
};

function CardFrame() {
  return (
    <>
      <MandanaCorner position="tl" />
      <MandanaCorner position="tr" />
      <MandanaCorner position="bl" />
      <MandanaCorner position="br" />
    </>
  );
}

function Floral({ className = '' }) {
  return (
    <div className={`floral ${className}`} aria-hidden="true">
      <span>✿</span>
      <i>❧</i>
      <b>✥</b>
      <i>❧</i>
      <span>✿</span>
    </div>
  );
}

function Ornament({ children }) {
  return (
    <motion.div className="ornament" variants={revealItem}>
      <span>❧</span>
      <span>{children}</span>
      <span>❧</span>
    </motion.div>
  );
}

function MapLink({ href, children = 'View venue on map' }) {
  return (
    <a className="map-link" href={href} target="_blank" rel="noreferrer">
      <MapPin size={15} />
      {children}
    </a>
  );
}

function ScrollCue({ label = 'Scroll down', targetLabel, onClick }) {
  return (
    <motion.div className="scroll-cue-wrap" variants={revealItem}>
      <motion.button
        type="button"
        className="scroll-cue"
        onClick={onClick}
        aria-label={`Scroll down to ${targetLabel || label}`}
        animate={{ y: [0, 6, 0] }}
        transition={{
          duration: 2.1,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <span>{label}</span>
        <ChevronDown size={18} />
      </motion.button>
    </motion.div>
  );
}

function SectionDivider() {
  return (
    <motion.div
      className="scroll-divider"
      aria-hidden="true"
      initial={{ opacity: 0, scaleY: 0.6 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: easeCurve }}
    >
      <span className="divider-line" />
      <span className="divider-gem">
        <span className="dot" /> ✿ <span className="dot" />
      </span>
      <span className="divider-line" />
    </motion.div>
  );
}

function ScrollSection({ id, index, registerRef, isHero = false, children }) {
  const animationProps = isHero
    ? {
      initial: { opacity: 0, y: 24, scale: 0.99 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.85, ease: easeCurve }
    }
    : {
      variants: revealContainer,
      initial: 'hidden',
      whileInView: 'visible',
      viewport: { once: true, amount: 0.16 }
    };

  return (
    <motion.div
      id={id}
      ref={el => registerRef(index, el)}
      data-index={index}
      className="page-wrap"
      {...animationProps}
    >
      <ToranGarland />
      {children}
    </motion.div>
  );
}

function EventPage({
  eyebrow,
  title,
  date,
  time,
  venue,
  address,
  href,
  emblemType,
  nextLabel,
  onNext
}) {
  return (
    <section className="page event-page">
      <CardFrame />
      <motion.div variants={revealItem}>
        <EventEmblem type={emblemType} />
      </motion.div>
      <motion.p className="eyebrow" variants={revealItem}>
        {eyebrow}
      </motion.p>
      <motion.h2 variants={revealItem}>{title}</motion.h2>
      <Ornament>✧</Ornament>
      <motion.div className="event-date" variants={revealItem}>
        <CalendarDays size={17} />
        <span>{date}</span>
      </motion.div>
      <motion.div className="event-time" variants={revealItem}>
        {time}
      </motion.div>
      <motion.div className="venue-card" variants={revealItem}>
        <span className="venue-label">VENUE</span>
        <h3>{venue}</h3>
        {address && <p>{address}</p>}
        <MapLink href={href} />
      </motion.div>
      <motion.p className="event-blessing" variants={revealItem}>
        पधारो सा · Your presence will make our celebration more special.
      </motion.p>
      {onNext && (
        <ScrollCue
          label={nextLabel ? `Next · ${nextLabel}` : 'Scroll down'}
          targetLabel={nextLabel || 'next section'}
          onClick={onNext}
        />
      )}
      <Floral className="bottom-floral" />
    </section>
  );
}

function EnvelopeGate({ onOpen }) {
  return (
    <motion.div
      className="envelope-gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.07 }}
      transition={{ duration: 0.85, ease: easeCurve }}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
    >
      <div className="envelope-frame" onClick={onOpen}>
        <img
          className="envelope-art"
          src={envelopeCover}
          alt="Royal crimson velvet wedding invitation envelope with gold filigree and ruby bow"
          draggable="false"
        />
        <span className="brooch-glint glint-one" aria-hidden="true" />
        <span className="brooch-glint glint-two" aria-hidden="true" />
        <span className="brooch-glint glint-three" aria-hidden="true" />

        <div className="envelope-cta">
          <button
            type="button"
            className="envelope-tap-orb"
            onClick={e => {
              e.stopPropagation();
              onOpen();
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
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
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
              onOpen();
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            TAP TO BEGIN INVITATION
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [musicOn, setMusicOn] = useState(true);
  const sectionRefs = useRef([]);
  const playerRef = useRef(null);
  const userPausedRef = useRef(false);
  const playerLoadedRef = useRef(false);
  const activePageRef = useRef(0);
  const invitationOpenedRef = useRef(false);
  const autoScrollTimerRef = useRef(null);
  const scrollAnimationRef = useRef(null);
  const isInitialLoadRef = useRef(true);
  const programmaticScrollUntilRef = useRef(0);
  const totalPages = sectionLabels.length;
  const musicVideoId = 'IEiHE2XJBOY';
  const musicStartSeconds = 25;

  const sendPlayerCommand = (func, args = []) => {
    const frameWindow = playerRef.current?.contentWindow;
    if (!frameWindow) return false;
    frameWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube-nocookie.com'
    );
    return true;
  };

  useEffect(() => {
    if (!musicOn) {
      playerLoadedRef.current = false;
      return;
    }

    const cleanup = () => {
      window.removeEventListener('pointerdown', resumeOnFirstInteraction, true);
      window.removeEventListener('touchstart', resumeOnFirstInteraction, true);
      window.removeEventListener('click', resumeOnFirstInteraction, true);
      window.removeEventListener('keydown', resumeOnFirstInteraction, true);
    };

    const resumeOnFirstInteraction = event => {
      if (userPausedRef.current) return;
      if (event.target?.closest?.('.music-button')) return;
      const sent = sendPlayerCommand('unMute') && sendPlayerCommand('playVideo');
      if (sent && playerLoadedRef.current) {
        cleanup();
      }
    };

    window.addEventListener('pointerdown', resumeOnFirstInteraction, true);
    window.addEventListener('touchstart', resumeOnFirstInteraction, true);
    window.addEventListener('click', resumeOnFirstInteraction, true);
    window.addEventListener('keydown', resumeOnFirstInteraction, true);

    return cleanup;
  }, [musicOn]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001
  });
  const ambientOneY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const ambientTwoY = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const ambientRotate = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const registerRef = (index, el) => {
    sectionRefs.current[index] = el;
  };

  const cancelScrollAnimation = useCallback(() => {
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
      scrollAnimationRef.current = null;
    }
  }, []);

  const clearAutoScroll = useCallback(() => {
    if (autoScrollTimerRef.current) {
      clearTimeout(autoScrollTimerRef.current);
      autoScrollTimerRef.current = null;
    }
  }, []);

  const scheduleAutoScrollRef = useRef(null);

  const scrollToSection = useCallback(
    (index, { isAuto = false } = {}) => {
      const target = sectionRefs.current[index];
      if (!target) return;
      if (!isAuto) {
        isInitialLoadRef.current = false;
      }

      cancelScrollAnimation();
      clearAutoScroll();

      const duration = isAuto
        ? AUTO_SCROLL_DURATION_MS
        : MANUAL_SCROLL_DURATION_MS;
      const startY = window.scrollY;
      const scrollMarginTop =
        parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = Math.min(
        maxScroll,
        Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - scrollMarginTop
        )
      );
      const distance = targetY - startY;

      if (Math.abs(distance) < 2) {
        scheduleAutoScrollRef.current?.(PAGE_HOLD_MS);
        return;
      }

      programmaticScrollUntilRef.current = Date.now() + duration + 350;
      let startTime = null;

      const step = timestamp => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeInOutSine(progress);

        window.scrollTo({
          top: startY + distance * eased,
          behavior: 'instant'
        });

        if (progress < 1) {
          scrollAnimationRef.current = requestAnimationFrame(step);
        } else {
          scrollAnimationRef.current = null;
          activePageRef.current = index;
          scheduleAutoScrollRef.current?.(PAGE_HOLD_MS);
        }
      };

      scrollAnimationRef.current = requestAnimationFrame(step);
    },
    [cancelScrollAnimation, clearAutoScroll]
  );

  const scheduleAutoScroll = useCallback(
    delay => {
      clearAutoScroll();
      if (!invitationOpenedRef.current) return;
      if (document.hidden) return;
      if (activePageRef.current >= totalPages - 1) return;

      autoScrollTimerRef.current = setTimeout(() => {
        if (!invitationOpenedRef.current || document.hidden) return;
        const current = activePageRef.current;
        if (current >= totalPages - 1) return;
        isInitialLoadRef.current = false;
        scrollToSection(current + 1, { isAuto: true });
      }, delay);
    },
    [clearAutoScroll, scrollToSection, totalPages]
  );

  scheduleAutoScrollRef.current = scheduleAutoScroll;

  useEffect(() => {
    invitationOpenedRef.current = invitationOpened;
    if (!invitationOpened) {
      document.body.style.overflow = 'hidden';
      clearAutoScroll();
      return;
    }
    document.body.style.overflow = '';
    const delay =
      isInitialLoadRef.current && activePageRef.current === 0
        ? INITIAL_AUTO_SCROLL_MS
        : PAGE_HOLD_MS;
    scheduleAutoScroll(delay);
    return () => {
      document.body.style.overflow = '';
    };
  }, [invitationOpened, clearAutoScroll, scheduleAutoScroll]);

  useEffect(() => {
    activePageRef.current = activePage;
    if (!invitationOpenedRef.current) return;
    if (scrollAnimationRef.current) return;
    const delay =
      isInitialLoadRef.current && activePage === 0
        ? INITIAL_AUTO_SCROLL_MS
        : PAGE_HOLD_MS;
    scheduleAutoScroll(delay);
  }, [activePage, scheduleAutoScroll]);

  useEffect(() => {
    const handleActivity = event => {
      if (!invitationOpenedRef.current) return;
      if (
        event.type === 'scroll' &&
        Date.now() < programmaticScrollUntilRef.current
      ) {
        return;
      }
      cancelScrollAnimation();
      isInitialLoadRef.current = false;
      scheduleAutoScroll(PAGE_HOLD_MS);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelScrollAnimation();
        clearAutoScroll();
      } else if (invitationOpenedRef.current) {
        const delay =
          isInitialLoadRef.current && activePageRef.current === 0
            ? INITIAL_AUTO_SCROLL_MS
            : PAGE_HOLD_MS;
        scheduleAutoScroll(delay);
      }
    };

    const events = [
      'wheel',
      'touchstart',
      'touchmove',
      'pointerdown',
      'click',
      'keydown',
      'scroll'
    ];
    events.forEach(type =>
      window.addEventListener(type, handleActivity, {
        passive: true,
        capture: true
      })
    );
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelScrollAnimation();
      clearAutoScroll();
      events.forEach(type =>
        window.removeEventListener(type, handleActivity, { capture: true })
      );
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [cancelScrollAnimation, clearAutoScroll, scheduleAutoScroll]);

  useEffect(() => {
    const elements = sectionRefs.current.filter(Boolean);
    if (!elements.length) return;

    const ratios = new Map();
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const idx = Number(entry.target.dataset.index);
          ratios.set(idx, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestIdx = 0;
        let bestRatio = -1;
        ratios.forEach((ratio, idx) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        });

        if (bestRatio > 0) {
          setActivePage(bestIdx);
        }
      },
      {
        rootMargin: '-18% 0px -18% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1]
      }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenInvitation = () => {
    if (invitationOpenedRef.current) return;
    userPausedRef.current = false;
    setMusicOn(true);
    sendPlayerCommand('unMute');
    sendPlayerCommand('playVideo');
    window.scrollTo({ top: 0, behavior: 'instant' });
    activePageRef.current = 0;
    setActivePage(0);
    isInitialLoadRef.current = true;
    invitationOpenedRef.current = true;
    setInvitationOpened(true);
  };

  const toggleMusic = () =>
    setMusicOn(value => {
      const next = !value;
      userPausedRef.current = !next;
      return next;
    });

  return (
    <MotionConfig reducedMotion="user">
      <main className="app-shell">
        <AnimatePresence>
          {!invitationOpened && (
            <EnvelopeGate key="envelope-gate" onOpen={handleOpenInvitation} />
          )}
        </AnimatePresence>

        <div className="mud-wall-pattern" aria-hidden="true" />
        <FloatingPetals />

        <motion.div
          className="ambient ambient-one"
          style={{ y: ambientOneY, rotate: ambientRotate }}
          aria-hidden="true"
        >
          <MandanaWatermark />
        </motion.div>
        <motion.div
          className="ambient ambient-two"
          style={{ y: ambientTwoY, rotate: ambientRotate }}
          aria-hidden="true"
        >
          <MandanaWatermark />
        </motion.div>

        {musicOn && (
          <iframe
            ref={playerRef}
            className="music-player"
            title="Wedding music"
            src={`https://www.youtube-nocookie.com/embed/${musicVideoId}?autoplay=1&loop=1&playlist=${musicVideoId}&start=${musicStartSeconds}&playsinline=1&enablejsapi=1`}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => {
              playerLoadedRef.current = true;
              if (!userPausedRef.current) {
                sendPlayerCommand('unMute');
                sendPlayerCommand('playVideo');
              }
            }}
          />
        )}

        <div className="topbar-wrap">
          <header className="topbar">
            <button
              type="button"
              className="mini-brand"
              onClick={() => scrollToSection(0)}
              aria-label="Scroll to top"
            >
              N <span>&amp;</span> D
            </button>
            <div className="page-count">
              {String(activePage + 1).padStart(2, '0')} <i>/</i>{' '}
              {String(totalPages).padStart(2, '0')}
            </div>
            <button
              type="button"
              className="music-button"
              onClick={toggleMusic}
              aria-label="Toggle music"
            >
              {musicOn ? <Music2 size={17} /> : <VolumeX size={17} />}
              <span>{musicOn ? 'Music on' : 'Music off'}</span>
            </button>
          </header>
          <div className="progress" aria-hidden="true">
            <motion.span style={{ scaleX: smoothProgress }} />
          </div>
        </div>

        <nav className="vertical-dots" aria-label="Invitation sections">
          {sectionLabels.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => scrollToSection(i)}
              className={i === activePage ? 'active' : ''}
              aria-label={`Jump to ${label}`}
              aria-current={i === activePage ? 'true' : undefined}
              title={label}
            />
          ))}
        </nav>

        <div className="pages-stack">
          <ScrollSection id="cover" index={0} registerRef={registerRef} isHero>
            <section className="page cover-page">
              <CardFrame />
              <div className="cover-inner">
                <JharokhaArch />
                <div className="cover-seal">
                  <GaneshMandana />
                </div>
                <p className="eyebrow">॥ शुभ विवाह ॥ · राजस्थानी लोक रंग</p>
                <p className="cover-kicker">
                  पधारो म्हारे देश · With the blessings of Lord Ganesha
                </p>
                <h1>
                  <span>Nikita</span>
                  <small>weds</small>
                  <span>Deependra</span>
                </h1>
                <div className="ornament">
                  <span>❧</span>
                  <span>✧ ❀ ✧</span>
                  <span>❧</span>
                </div>
                <p className="cover-date">TUESDAY · 02 FEBRUARY 2027</p>
                <p className="cover-place">
                  A ROYAL CELEBRATION WITH VILLAGE SOUL · JAIPUR
                </p>
                <button
                  type="button"
                  className="open-invite"
                  onClick={() => scrollToSection(1)}
                >
                  <span>Open Invitation</span>
                  <span className="arrow">↓</span>
                </button>
                <p className="tap-note">
                  A celebration of love, traditions &amp; togetherness
                </p>
                <motion.button
                  type="button"
                  className="scroll-cue"
                  onClick={() => scrollToSection(1)}
                  aria-label="Scroll down to view invitation"
                  animate={{ y: [0, 6, 0] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  <span>Scroll down</span>
                  <ChevronDown size={18} />
                </motion.button>
              </div>
              <Floral className="bottom-floral" />
            </section>
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="blessings" index={1} registerRef={registerRef}>
            <section className="page invite-page">
              <CardFrame />
              <motion.div variants={revealItem}>
                <GaneshMandana />
              </motion.div>
              <motion.p className="invite-intro" variants={revealItem}>
                With the blessings of our families,
                <br />
                we cordially invite you to celebrate the wedding of
              </motion.p>
              <motion.div className="names-block" variants={revealItem}>
                <h2>Nikita</h2>
                <p className="relation">Daughter of</p>
                <p className="parents">
                  Smt. Vimla Devi &amp; Shri Ramesh Lamba
                </p>
                <div className="ampersand">&amp;</div>
                <h2>Deependra</h2>
                <p className="relation">Son of</p>
                <p className="parents">
                  Smt. Ratan Devi &amp; Shri Rajendra Chopra
                </p>
              </motion.div>
              <Ornament>❀</Ornament>
              <motion.p className="invite-foot" variants={revealItem}>
                Together with our families, we invite you to bless this
                beautiful beginning.
              </motion.p>
              <ScrollCue
                label="Next · Haldi & Mehndi"
                targetLabel="Haldi & Mehndi"
                onClick={() => scrollToSection(2)}
              />
              <Floral className="bottom-floral" />
            </section>
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="haldi" index={2} registerRef={registerRef}>
            <EventPage
              eyebrow="A day of colours & joy"
              title="Haldi & Mehndi"
              date="Monday, 1 February 2027"
              time="11:15 AM onwards"
              venue="At Our Residence"
              address="28, Kardhani Enclave Vistar, Kalwar Road, Jhotwara, Jaipur"
              href={events.haldi}
              emblemType="haldi"
              nextLabel="Sangeet"
              onNext={() => scrollToSection(3)}
            />
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="sangeet" index={3} registerRef={registerRef}>
            <EventPage
              eyebrow="An evening of music & celebration"
              title="Sangeet"
              date="Monday, 1 February 2027"
              time="5:15 PM onwards"
              venue="S.G. Banquet Hall"
              href={events.sangeet}
              emblemType="sangeet"
              nextLabel="Varmala"
              onNext={() => scrollToSection(4)}
            />
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="varmala" index={4} registerRef={registerRef}>
            <EventPage
              eyebrow="The auspicious wedding day"
              title="Varmala"
              date="Tuesday, 2 February 2027"
              time="10:15 PM"
              venue="Siyaram Marriage Garden, Jaipur"
              href={events.wedding}
              emblemType="varmala"
              nextLabel="Phere"
              onNext={() => scrollToSection(5)}
            />
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="phere" index={5} registerRef={registerRef}>
            <EventPage
              eyebrow="The sacred union"
              title="Phere"
              date="Tuesday, 2 February 2027"
              time="At night · Shubh Lagan"
              venue="Siyaram Marriage Garden, Jaipur"
              href={events.wedding}
              emblemType="phere"
              nextLabel="RSVP & Blessings"
              onNext={() => scrollToSection(6)}
            />
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="closing" index={6} registerRef={registerRef}>
            <section className="page closing-page">
              <CardFrame />
              <motion.div variants={revealItem}>
                <DiyaMark />
              </motion.div>
              <motion.p className="eyebrow" variants={revealItem}>
                पधारो म्हारे देश · With heartfelt joy
              </motion.p>
              <motion.h2 variants={revealItem}>
                We look forward to your gracious presence and blessings as we
                begin this new chapter of our lives together.
              </motion.h2>
              <Ornament>✧ ❀ ✧</Ornament>
              <motion.p className="with-love" variants={revealItem}>
                With love,
              </motion.p>
              <motion.h3 variants={revealItem}>The Lamba Family</motion.h3>
              <motion.div className="contact-row" variants={revealItem}>
                <a href="tel:9413646144">
                  <Phone size={16} /> 9413646144
                </a>
                <span className="contact-separator">|</span>
                <a href="tel:9001030565">
                  <Phone size={16} /> 9001030565
                </a>
              </motion.div>
              <motion.div className="final-names" variants={revealItem}>
                Nikita <span>&amp;</span> Deependra
              </motion.div>
              <motion.p className="cover-date" variants={revealItem}>
                02 · 02 · 2027 &nbsp; | &nbsp; JAIPUR
              </motion.p>
              <motion.button
                type="button"
                className="replay"
                onClick={() => scrollToSection(0)}
                variants={revealItem}
              >
                ↑ &nbsp; Back to top
              </motion.button>
              <Floral className="bottom-floral" />
            </section>
          </ScrollSection>
        </div>

        <footer className="scroll-footer">
          <p className="scroll-hint">
            <Heart size={12} /> With blessings · Nikita &amp; Deependra
          </p>
        </footer>
      </main>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
