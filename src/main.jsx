import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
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
  CalendarDays,
  Loader2,
  AlertCircle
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
import EnvelopeOpening from './EnvelopeOpening.jsx';
import { useWeddingMusic } from './useWeddingMusic.js';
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

const MUSIC_VIDEO_ID = '';
const MUSIC_START_SECONDS = 25;
// Optional: place a compressed MP3/M4A in /public (e.g. '/wedding-music.mp3')
// and set this path for 100%-reliable instant mobile playback with zero YouTube overhead.
const LOCAL_MUSIC_URL = '/Kesariya Balam.mp3';

const easeCurve = [0.22, 1, 0.36, 1];
const INITIAL_AUTO_SCROLL_MS = 5000;
const PAGE_HOLD_MS = 5000;
const AUTO_SCROLL_DURATION_MS = 2400;
const MANUAL_SCROLL_DURATION_MS = 900;
const ACTIVITY_THROTTLE_MS = 180;

const easeInOutSine = t => -(Math.cos(Math.PI * t) - 1) / 2;

const revealContainer = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: easeCurve,
      staggerChildren: 0.06,
      delayChildren: 0.04
    }
  }
};

const revealItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: easeCurve }
  }
};

const CardFrame = memo(function CardFrame() {
  return (
    <>
      <MandanaCorner position="tl" />
      <MandanaCorner position="tr" />
      <MandanaCorner position="bl" />
      <MandanaCorner position="br" />
    </>
  );
});

const Floral = memo(function Floral({ className = '' }) {
  return (
    <div className={`floral ${className}`} aria-hidden="true">
      <span>✿</span>
      <i>❧</i>
      <b>✥</b>
      <i>❧</i>
      <span>✿</span>
    </div>
  );
});

const Ornament = memo(function Ornament({ children }) {
  return (
    <motion.div className="ornament" variants={revealItem}>
      <span>❧</span>
      <span>{children}</span>
      <span>❧</span>
    </motion.div>
  );
});

const MapLink = memo(function MapLink({ href, children = 'View venue on map' }) {
  return (
    <a className="map-link" href={href} target="_blank" rel="noopener noreferrer">
      <MapPin size={15} />
      {children}
    </a>
  );
});

const ScrollCue = memo(function ScrollCue({ label = 'Scroll down', targetLabel, onClick }) {
  return (
    <motion.div className="scroll-cue-wrap" variants={revealItem}>
      <button
        type="button"
        className="scroll-cue cue-bounce"
        onClick={onClick}
        aria-label={`Scroll down to ${targetLabel || label}`}
      >
        <span>{label}</span>
        <ChevronDown size={18} />
      </button>
    </motion.div>
  );
});

const SectionDivider = memo(function SectionDivider() {
  return (
    <motion.div
      className="scroll-divider"
      aria-hidden="true"
      initial={{ opacity: 0, scaleY: 0.65 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: easeCurve }}
    >
      <span className="divider-line" />
      <span className="divider-gem">
        <span className="dot" /> ✿ <span className="dot" />
      </span>
      <span className="divider-line" />
    </motion.div>
  );
});

const ScrollSection = memo(function ScrollSection({
  id,
  index,
  registerRef,
  isHero = false,
  children
}) {
  const animationProps = isHero
    ? {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.72, ease: easeCurve }
    }
    : {
      variants: revealContainer,
      initial: 'hidden',
      whileInView: 'visible',
      viewport: { once: true, amount: 0.14 }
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
});

const EventPage = memo(function EventPage({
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
});

function MusicButton({ status, onToggle }) {
  let label = 'Music off';
  let Icon = VolumeX;
  let extraClass = '';

  if (status === 'playing') {
    label = 'Music on';
    Icon = Music2;
    extraClass = 'is-playing';
  } else if (status === 'loading') {
    label = 'Starting…';
    Icon = Loader2;
    extraClass = 'is-loading';
  } else if (status === 'blocked') {
    label = 'Tap for music';
    Icon = VolumeX;
    extraClass = 'is-blocked';
  } else if (status === 'error') {
    label = 'Music unavailable';
    Icon = AlertCircle;
    extraClass = 'is-error';
  }

  return (
    <button
      type="button"
      className={`music-button ${extraClass}`}
      onClick={onToggle}
      aria-label={label}
      title={
        status === 'error'
          ? 'YouTube playback unavailable on this device/domain. Tap to retry.'
          : label
      }
    >
      <Icon size={17} className={status === 'loading' ? 'icon-spin' : undefined} />
      <span>{label}</span>
    </button>
  );
}

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const sectionRefs = useRef([]);
  const activePageRef = useRef(0);
  const invitationOpenedRef = useRef(false);
  const autoScrollTimerRef = useRef(null);
  const scrollAnimationRef = useRef(null);
  const isInitialLoadRef = useRef(true);
  const programmaticScrollUntilRef = useRef(0);
  const lastActivityScheduleRef = useRef(0);
  const totalPages = sectionLabels.length;

  const music = useWeddingMusic({
    videoId: MUSIC_VIDEO_ID,
    startSeconds: MUSIC_START_SECONDS,
    localAudioSrc: LOCAL_MUSIC_URL
  });

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001
  });
  const ambientOneY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const ambientTwoY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const ambientRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const registerRef = useCallback((index, el) => {
    sectionRefs.current[index] = el;
  }, []);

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

      programmaticScrollUntilRef.current = Date.now() + duration + 250;
      let startTime = null;

      const step = timestamp => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeInOutSine(progress);

        window.scrollTo(0, startY + distance * eased);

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
    const handleActivity = event => {
      if (!invitationOpenedRef.current) return;
      const now = Date.now();
      if (event.type === 'scroll' && now < programmaticScrollUntilRef.current) {
        return;
      }

      if (scrollAnimationRef.current) {
        cancelScrollAnimation();
      }
      isInitialLoadRef.current = false;

      // Throttle timer churn during continuous scroll/touchmove gestures
      if (now - lastActivityScheduleRef.current < ACTIVITY_THROTTLE_MS) {
        return;
      }
      lastActivityScheduleRef.current = now;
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

    const activityEvents = [
      'wheel',
      'touchstart',
      'touchmove',
      'pointerdown',
      'keydown',
      'scroll'
    ];
    activityEvents.forEach(type =>
      window.addEventListener(type, handleActivity, {
        passive: true,
        capture: true
      })
    );
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelScrollAnimation();
      clearAutoScroll();
      activityEvents.forEach(type =>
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

        let bestIdx = activePageRef.current;
        let bestRatio = -1;
        ratios.forEach((ratio, idx) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        });

        if (bestRatio > 0 && bestIdx !== activePageRef.current) {
          activePageRef.current = bestIdx;
          setActivePage(bestIdx);
        }
      },
      {
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0, 0.25, 0.5, 0.75]
      }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenInvitation = useCallback(() => {
    if (invitationOpenedRef.current) return;
    window.scrollTo(0, 0);
    activePageRef.current = 0;
    setActivePage(0);
    isInitialLoadRef.current = true;
    invitationOpenedRef.current = true;
    setInvitationOpened(true);
  }, []);

  const goCover = useCallback(() => scrollToSection(0), [scrollToSection]);
  const goBlessings = useCallback(() => scrollToSection(1), [scrollToSection]);
  const goHaldi = useCallback(() => scrollToSection(2), [scrollToSection]);
  const goSangeet = useCallback(() => scrollToSection(3), [scrollToSection]);
  const goVarmala = useCallback(() => scrollToSection(4), [scrollToSection]);
  const goPhere = useCallback(() => scrollToSection(5), [scrollToSection]);
  const goClosing = useCallback(() => scrollToSection(6), [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <main className={`app-shell ${invitationOpened ? '' : 'is-locked'}`}>
        <AnimatePresence>
          {!invitationOpened && (
            <EnvelopeOpening
              key="envelope-gate"
              onStartMusic={music.startMusic}
              onComplete={handleOpenInvitation}
            />
          )}
        </AnimatePresence>

        {/* Kept persistently mounted once initialized so music toggle pauses/resumes instantly */}
        <div
          ref={music.hostRef}
          className="music-player-host"
          aria-hidden="true"
        />

        <div className="mud-wall-pattern" aria-hidden="true" />
        <FloatingPetals active={invitationOpened} />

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

        <div className="topbar-wrap">
          <header className="topbar">
            <button
              type="button"
              className="mini-brand"
              onClick={goCover}
              aria-label="Scroll to top"
            >
              N <span>&amp;</span> D
            </button>
            <div className="page-count">
              {String(activePage + 1).padStart(2, '0')} <i>/</i>{' '}
              {String(totalPages).padStart(2, '0')}
            </div>
            <MusicButton status={music.status} onToggle={music.toggleMusic} />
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
                <p className="eyebrow">॥ शुभ विवाह ॥ </p>
                <p className="cover-kicker">
                  With the blessings of Lord Ganesha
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
                {/* <p className="cover-place">
                  A ROYAL CELEBRATION WITH VILLAGE SOUL · JAIPUR
                </p> */}
                {/*<button
                  type="button"
                  className="open-invite"
                  onClick={goBlessings}
                >
                  <span>Open Invitation</span>
                  <span className="arrow">↓</span>
                </button>   */}
                <p className="tap-note">
                  A celebration of love, traditions &amp; togetherness
                </p>
                <button
                  type="button"
                  className="scroll-cue cue-bounce"
                  onClick={goBlessings}
                  aria-label="Scroll down to view invitation"
                >
                  <span>Scroll down</span>
                  <ChevronDown size={18} />
                </button>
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
                onClick={goHaldi}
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
              onNext={goSangeet}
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
              onNext={goVarmala}
            />
          </ScrollSection>

          <SectionDivider />

          <ScrollSection id="varmala" index={4} registerRef={registerRef}>
            <EventPage
              eyebrow="The auspicious wedding day"
              title="Varmala"
              date="Tuesday, 2 February 2027"
              time="08:15 PM"
              venue="Siyaram Marriage Garden, Jaipur"
              href={events.wedding}
              emblemType="varmala"
              nextLabel="Phere"
              onNext={goPhere}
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
              onNext={goClosing}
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
                With heartfelt joy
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
                <a href="tel:9001030565">
                  <Phone size={16} /> 9001030565
                </a>
                <span className="contact-separator">|</span>
                <a href="tel:8949725268">
                  <Phone size={16} /> 8949725268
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
                onClick={goCover}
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
            <Heart size={12} /> With blessings ·{' '}
            <span className="couple-name">Nikita</span> &amp;{' '}
            <span className="couple-name">Deependra</span>
          </p>
        </footer>
      </main>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
