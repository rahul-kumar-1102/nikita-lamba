import { useState, useEffect, useRef, useCallback } from 'react';

let ytApiPromise = null;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise((resolve, reject) => {
    const existing = document.getElementById('yt-iframe-api');
    const previousReady = window.onYouTubeIframeAPIReady;
    const timeoutId = setTimeout(() => {
      ytApiPromise = null;
      reject(new Error('YouTube IFrame API timed out'));
    }, 15000);

    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeoutId);
      if (typeof previousReady === 'function') {
        try {
          previousReady();
        } catch {
          // Ignore errors from any prior handler
        }
      }
      resolve(window.YT);
    };

    if (!existing) {
      const script = document.createElement('script');
      script.id = 'yt-iframe-api';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        clearTimeout(timeoutId);
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

/**
 * Manages background wedding music.
 * - If `localAudioSrc` is provided (e.g. '/wedding-music.mp3' in /public), uses
 *   native HTML5 <audio loop> for instant, reliable iOS/Android playback.
 * - Otherwise uses the official YouTube IFrame Player API with persistent
 *   player mounting, explicit looping, real playback state tracking, and
 *   safe gesture retries.
 *
 * status: 'off' | 'loading' | 'playing' | 'blocked' | 'error'
 */
export function useWeddingMusic({
  videoId = '',
  startSeconds = 0,
  localAudioSrc = ''
}) {
  const useLocalAudio = Boolean(localAudioSrc);

  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const audioRef = useRef(null);
  const readyRef = useRef(false);
  const creatingRef = useRef(false);
  const wantedRef = useRef(false);
  const userPausedRef = useRef(false);
  const blockedTimerRef = useRef(null);
  const errorCodeRef = useRef(null);
  const mountedRef = useRef(true);

  const [status, setStatus] = useState('off');

  const clearBlockedTimer = useCallback(() => {
    if (blockedTimerRef.current) {
      clearTimeout(blockedTimerRef.current);
      blockedTimerRef.current = null;
    }
  }, []);

  /* -------------------- Local HTML5 Audio path -------------------- */
  useEffect(() => {
    if (!useLocalAudio) return undefined;

    const audio = new Audio(localAudioSrc);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.playsInline = true;
    audioRef.current = audio;

    const onPlay = () => {
      if (!mountedRef.current) return;
      clearBlockedTimer();
      setStatus('playing');
    };
    const onPause = () => {
      if (!mountedRef.current) return;
      if (userPausedRef.current || !wantedRef.current) {
        setStatus('off');
      } else {
        setStatus('blocked');
      }
    };
    const onWaiting = () => {
      if (!mountedRef.current || !wantedRef.current || userPausedRef.current) return;
      setStatus('loading');
    };
    const onError = () => {
      if (!mountedRef.current) return;
      console.warn('[wedding-music] Local audio failed to load:', localAudioSrc);
      setStatus('error');
    };

    audio.addEventListener('playing', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('playing', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('error', onError);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [useLocalAudio, localAudioSrc, clearBlockedTimer]);


  const attemptLocalPlay = useCallback(() => {
    const audio = audioRef.current;

    if (!audio || !wantedRef.current || userPausedRef.current) {
      return false;
    }

    setStatus('loading');

    // Start MP3 from 25 seconds when it hasn't started before
    if (audio.currentTime < startSeconds) {
      if (audio.readyState >= 1) {
        audio.currentTime = startSeconds;
      } else {
        audio.addEventListener(
          'loadedmetadata',
          () => {
            if (wantedRef.current && !userPausedRef.current) {
              audio.currentTime = startSeconds;
              audio.play().catch(() => setStatus('blocked'));
            }
          },
          { once: true }
        );
        return true;
      }
    }

    const playPromise = audio.play();

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (mountedRef.current && wantedRef.current && !userPausedRef.current) {
            setStatus('playing');
          }
        })
        .catch(() => {
          if (mountedRef.current && wantedRef.current && !userPausedRef.current) {
            setStatus('blocked');
          }
        });
    }

    return true;
  }, [startSeconds]);

  /* -------------------- YouTube IFrame API path -------------------- */
  const attemptYouTubePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current || !wantedRef.current || userPausedRef.current) {
      return false;
    }

    try {
      player.unMute?.();
      player.setVolume?.(100);
      player.playVideo?.();
    } catch {
      return false;
    }

    clearBlockedTimer();
    blockedTimerRef.current = setTimeout(() => {
      if (!mountedRef.current || !wantedRef.current || userPausedRef.current) return;
      try {
        const state = playerRef.current?.getPlayerState?.();
        // 1 = PLAYING, 3 = BUFFERING
        if (state !== 1 && state !== 3) {
          setStatus('blocked');
        }
      } catch {
        setStatus('blocked');
      }
    }, 2200);

    return true;
  }, [clearBlockedTimer]);

  const ensureYouTubePlayer = useCallback(() => {
    if (useLocalAudio || playerRef.current || creatingRef.current) {
      return;
    }
    if (!hostRef.current) return;

    creatingRef.current = true;
    errorCodeRef.current = null;
    setStatus('loading');

    loadYouTubeIframeApi()
      .then(YT => {
        if (!mountedRef.current || !hostRef.current || playerRef.current) {
          creatingRef.current = false;
          return;
        }

        const mountEl = document.createElement('div');
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(mountEl);

        const origin = window.location.origin;
        const player = new YT.Player(mountEl, {
          host: 'https://www.youtube-nocookie.com',
          videoId,
          width: '200',
          height: '113',
          playerVars: {
            autoplay: wantedRef.current && !userPausedRef.current ? 1 : 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            start: startSeconds,
            origin
          },
          events: {
            onReady: event => {
              if (!mountedRef.current) return;
              readyRef.current = true;
              creatingRef.current = false;
              const iframe = event.target?.getIframe?.();
              if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
                iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                iframe.setAttribute('title', 'Wedding music');
                iframe.setAttribute('tabindex', '-1');
              }
              if (wantedRef.current && !userPausedRef.current) {
                attemptYouTubePlay();
              } else {
                setStatus('off');
              }
            },
            onStateChange: event => {
              if (!mountedRef.current) return;
              const ytState = event.data;
              // YT.PlayerState: -1 UNSTARTED, 0 ENDED, 1 PLAYING, 2 PAUSED, 3 BUFFERING, 5 CUED
              if (ytState === 1) {
                clearBlockedTimer();
                if (!userPausedRef.current && wantedRef.current) {
                  setStatus('playing');
                } else {
                  event.target?.pauseVideo?.();
                }
              } else if (ytState === 0) {
                // Explicit loop back to startSeconds avoids YouTube playlist loop stalls
                if (wantedRef.current && !userPausedRef.current) {
                  event.target?.seekTo?.(startSeconds, true);
                  event.target?.playVideo?.();
                }
              } else if (ytState === 3) {
                if (wantedRef.current && !userPausedRef.current) {
                  setStatus('loading');
                }
              } else if (ytState === 2) {
                clearBlockedTimer();
                if (userPausedRef.current || !wantedRef.current) {
                  setStatus('off');
                } else {
                  setStatus('blocked');
                }
              }
            },
            onError: event => {
              if (!mountedRef.current) return;
              clearBlockedTimer();
              creatingRef.current = false;
              errorCodeRef.current = event.data;
              console.warn(
                `[wedding-music] YouTube player error ${event.data} for video ${videoId}. ` +
                '(Codes 101/150/153 mean embedding is restricted on this domain.)'
              );
              setStatus('error');
            }
          }
        });

        playerRef.current = player;
      })
      .catch(err => {
        creatingRef.current = false;
        if (!mountedRef.current) return;
        console.warn('[wedding-music] Failed to initialize YouTube player:', err);
        setStatus('error');
      });
  }, [useLocalAudio, attemptYouTubePlay, clearBlockedTimer, startSeconds, videoId]);

  // Preload the tiny (~1.5 KB) YouTube API loader during browser idle time
  // when using YouTube playback so it is ready before the visitor taps.
  useEffect(() => {
    mountedRef.current = true;
    let idleId = null;
    let timerId = null;

    if (!useLocalAudio) {
      const warmApi = () => {
        loadYouTubeIframeApi().catch(() => {
          // Retry happens cleanly when the user taps music
        });
      };
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(warmApi, { timeout: 2500 });
      } else {
        timerId = setTimeout(warmApi, 1200);
      }
    }

    return () => {
      mountedRef.current = false;
      clearBlockedTimer();
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      if (playerRef.current) {
        try {
          playerRef.current.destroy?.();
        } catch {
          // Ignore teardown errors
        }
        playerRef.current = null;
      }
      readyRef.current = false;
      creatingRef.current = false;
    };
  }, [useLocalAudio, clearBlockedTimer]);

  // Retry unmuted playback on subsequent user gestures (click/touchend/keydown
  // for reliable iOS Safari media activation) only while music is wanted.
  useEffect(() => {
    if (status !== 'blocked' && status !== 'loading') return undefined;

    const resume = event => {
      if (!wantedRef.current || userPausedRef.current) return;
      if (event.target?.closest?.('.music-button')) return;

      if (useLocalAudio) {
        attemptLocalPlay();
      } else if (readyRef.current) {
        attemptYouTubePlay();
      }
    };

    window.addEventListener('click', resume, true);
    window.addEventListener('touchend', resume, true);
    window.addEventListener('keydown', resume, true);

    return () => {
      window.removeEventListener('click', resume, true);
      window.removeEventListener('touchend', resume, true);
      window.removeEventListener('keydown', resume, true);
    };
  }, [status, useLocalAudio, attemptLocalPlay, attemptYouTubePlay]);

  // Keep status accurate if mobile OS pauses media while switching tabs.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden || !wantedRef.current || userPausedRef.current) return;
      if (useLocalAudio) {
        if (audioRef.current?.paused) {
          attemptLocalPlay();
        }
      } else if (readyRef.current && playerRef.current) {
        try {
          const state = playerRef.current.getPlayerState?.();
          if (state !== 1 && state !== 3) {
            setStatus('blocked');
          }
        } catch {
          // Ignore player query errors
        }
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [useLocalAudio, attemptLocalPlay]);

  const startMusic = useCallback(() => {
    wantedRef.current = true;
    userPausedRef.current = false;

    if (useLocalAudio) {
      attemptLocalPlay();
      return;
    }

    if (errorCodeRef.current !== null && playerRef.current) {
      try {
        playerRef.current.destroy?.();
      } catch {
        // Ignore teardown errors
      }
      playerRef.current = null;
      readyRef.current = false;
      creatingRef.current = false;
      errorCodeRef.current = null;
    }

    if (readyRef.current && playerRef.current) {
      setStatus('loading');
      attemptYouTubePlay();
    } else {
      setStatus('loading');
      ensureYouTubePlayer();
    }
  }, [useLocalAudio, attemptLocalPlay, attemptYouTubePlay, ensureYouTubePlayer]);

  const pauseMusic = useCallback(() => {
    wantedRef.current = false;
    userPausedRef.current = true;
    clearBlockedTimer();

    if (useLocalAudio) {
      audioRef.current?.pause();
    } else {
      try {
        playerRef.current?.pauseVideo?.();
      } catch {
        // Ignore pause errors
      }
    }
    setStatus('off');
  }, [useLocalAudio, clearBlockedTimer]);

  const toggleMusic = useCallback(() => {
    if (status === 'playing' || status === 'loading') {
      pauseMusic();
    } else {
      startMusic();
    }
  }, [status, pauseMusic, startMusic]);

  return {
    hostRef,
    status,
    isMusicActive: status === 'playing' || status === 'loading',
    startMusic,
    toggleMusic
  };
}
