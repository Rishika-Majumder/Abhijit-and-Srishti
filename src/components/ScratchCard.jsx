import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';

export default function ScratchCard({ onRevealBurst, onCardRevealed, ready }) {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const scratchingRef = useRef(false);
  const lastPointRef = useRef(null);
  const moveCountRef = useRef(0);
  const [hintHidden, setHintHidden] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;

    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#464903');
    grad.addColorStop(0.32, '#7D8C0D');
    grad.addColorStop(0.6, '#C89B2D');
    grad.addColorStop(0.84, '#6A780B');
    grad.addColorStop(1, '#3F4202');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = 'rgba(255, 244, 198, 0.16)';
    for (let i = 0; i < 65; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * rect.width,
        Math.random() * rect.height,
        1 + Math.random() * 2.2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(255, 236, 179, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, rect.width - 20, rect.height - 20);
  }, [revealed]);

  useEffect(() => {
    paintFoil();
  }, [paintFoil, ready]);

  const reveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    setHintHidden(true);
    onCardRevealed();
    const frame = frameRef.current;
    if (frame && onRevealBurst) {
      const rect = frame.getBoundingClientRect();
      onRevealBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  }, [revealed, onCardRevealed, onRevealBurst]);

  function checkProgress() {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width || !canvas.height) return;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    let total = 0;
    const step = 32;
    for (let i = 3; i < data.length; i += 4 * step) {
      total++;
      if (data[i] < 120) transparent++;
    }
    if (total > 0 && transparent / total > 0.35) {
      reveal();
    }
  }

  function scratchAt(clientX, clientY) {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    setHintHidden(true);
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 54;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(x, y);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
    lastPointRef.current = { x, y };

    moveCountRef.current += 1;
    if (moveCountRef.current % 3 === 0) {
      checkProgress();
    }
  }

  return (
    <section
      className="scratch-section reveal-on-scroll"
      aria-label="Save the Date scratch card"
    >
      <div className="scratch-card-frame" ref={frameRef}>
        <div className="scratch-reveal-content">
          <p className="save-label">SAVE THE DATE</p>
          <p className="save-date-script">{weddingData.weddingDateDisplay}</p>
        </div>

        <canvas
          ref={canvasRef}
          className={`scratch-canvas ${revealed ? 'cleared' : ''}`}
          aria-label="Scratch to reveal the wedding date"
          onPointerDown={(e) => {
            scratchingRef.current = true;
            lastPointRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (scratchingRef.current) scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            scratchingRef.current = false;
            lastPointRef.current = null;
          }}
          onPointerCancel={() => {
            scratchingRef.current = false;
            lastPointRef.current = null;
          }}
        />

        <div
          className={`scratch-overlay-hint ${hintHidden ? 'hidden' : ''}`}
          aria-hidden="true"
        >
          <span className="scratch-script">Scratch Here</span>
          <span className="scratch-sub">TO REVEAL THE DATE</span>
        </div>
      </div>

    </section>
  );
}
