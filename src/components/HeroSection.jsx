import { useState } from 'react';
import { weddingData } from '../data/weddingData';
import ScratchCard from './ScratchCard';
import CountdownTimer from './CountdownTimer';

export default function HeroSection({ onConfettiBurst, isInvitationOpen }) {
  const [scratchRevealed, setScratchRevealed] = useState(false);

  return (
    <header id="home" className="hero-section">
      {/* Mirrored Hanging Gold Chandeliers from the printed card */}
      <img
        src="/assets/chandelier-left.png"
        alt=""
        className="hero-chandelier chandelier-left"
        aria-hidden="true"
      />
      <img
        src="/assets/chandelier-right.png"
        alt=""
        className="hero-chandelier chandelier-right"
        aria-hidden="true"
      />

      {/* Double ornamental border rails */}
      <div className="hero-frame" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="ganesh-wrap">
          <img
            src="/assets/ganesh-emblem.png"
            alt="Lord Ganesha auspicious emblem"
            className="ganesh-emblem"
          />
        </div>

        <div className="invocations hindi-text">
          {weddingData.invocations.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="mini-ornament" aria-hidden="true">
          <span />
          <i className="fa-solid fa-diamond" />
          <span />
        </div>

        <div className="blessings-block">
          <p className="blessings-lead">
            {weddingData.blessingsLead}
            <br />
            <em>{weddingData.blessingsDeity}</em>
          </p>

          <div className="elders-names">
            {weddingData.elders.map((elder) => (
              <p key={elder.name}>
                <strong>{elder.name}</strong> <span>{elder.relation}</span>
              </p>
            ))}
          </div>

          <p className="formal-invite-line">{weddingData.inviteLine}</p>
        </div>

        <div className="hero-couple">
          <div className="hero-person">
            <h1 className="couple-script-name">{weddingData.groom.firstName}</h1>
            <p className="parentage">
              {weddingData.groom.parentLineShort}
              <br />
              <span className="residence">({weddingData.groom.address})</span>
            </p>
          </div>

          <div className="hero-with-wrap" aria-hidden="true">
            <span className="with-line" />
            <span className="with-script">with</span>
            <span className="with-line" />
          </div>

          <div className="hero-person">
            <h1 className="couple-script-name">{weddingData.bride.firstName}</h1>
            <p className="parentage">
              {weddingData.bride.parentLineShort}
              <br />
              <span className="residence">({weddingData.bride.address})</span>
            </p>
          </div>
        </div>

        <ScratchCard
          onRevealBurst={onConfettiBurst}
          onCardRevealed={() => setScratchRevealed(true)}
          ready={isInvitationOpen}
        />

        {scratchRevealed && (
          <CountdownTimer targetISO={weddingData.weddingDateISO} />
        )}

        <a href="#couple" className="scroll-cue" aria-label="Scroll to The Groom & Bride section">
          <span>SCROLL TO EXPLORE</span>
          <i className="fa-solid fa-chevron-down" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
