import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const RAAG_NOTES = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];

const MusicToggle = forwardRef(function MusicToggle(_props, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const useSynthRef = useRef(false);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const chimeTimerRef = useRef(null);
  const playingRef = useRef(false);

  playingRef.current = isPlaying;

  function startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Gentle Indian tanpura-inspired drone (D3, A3, D4)
      [146.83, 220.0, 293.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        filter.type = 'lowpass';
        filter.frequency.value = 620;
        g.gain.value = idx === 0 ? 0.065 : idx === 1 ? 0.04 : 0.025;
        osc.connect(filter);
        filter.connect(g);
        g.connect(master);
        osc.start();
      });

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(0.25, now, 0.8);

    if (!chimeTimerRef.current) {
      chimeTimerRef.current = setInterval(() => {
        if (!playingRef.current || !audioCtxRef.current) return;
        const c = audioCtxRef.current;
        const note = RAAG_NOTES[Math.floor(Math.random() * RAAG_NOTES.length)];
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.value = note;
        const t = c.currentTime;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.025, t + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
        osc.connect(g);
        g.connect(masterGainRef.current);
        osc.start(t);
        osc.stop(t + 2.8);
      }, 2400);
    }

    return true;
  }

  function stopSynth() {
    if (audioCtxRef.current && masterGainRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.3);
    }
    if (chimeTimerRef.current) {
      clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
  }

  function tryStart() {
    if (playingRef.current) return;
    if (!useSynthRef.current && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          useSynthRef.current = true;
          if (startSynth()) setIsPlaying(true);
        });
    } else if (startSynth()) {
      setIsPlaying(true);
    }
  }

  function toggle() {
    if (playingRef.current) {
      if (!useSynthRef.current && audioRef.current) {
        audioRef.current.pause();
      } else {
        stopSynth();
      }
      setIsPlaying(false);
    } else {
      tryStart();
    }
  }

  useImperativeHandle(ref, () => ({ tryStart }));

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.18;
    }

    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <>
      {/* Optional custom MP3 slot: place your file at public/assets/music.mp3 to override the ambient synth */}
      <audio ref={audioRef} src="/assets/music.mp3" loop preload="none" />
      <button
        type="button"
        className={`music-toggle ${isPlaying ? 'playing' : ''}`}
        onClick={toggle}
        aria-label="Toggle wedding music"
        aria-pressed={isPlaying}
        title="Play / Pause Music"
      >
        <span className="music-ring" aria-hidden="true" />
        <i
          className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-music'}`}
          aria-hidden="true"
        />
      </button>
    </>
  );
});

export default MusicToggle;
