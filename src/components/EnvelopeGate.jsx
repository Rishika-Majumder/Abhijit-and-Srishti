import { weddingData } from '../data/weddingData';

export default function EnvelopeGate({ visible, opened, onOpenSeal, onEnter }) {
  return (
    <div
      id="envelope-overlay"
      className={`envelope-overlay ${visible ? '' : 'hidden'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      aria-hidden={!visible}
    >
      <div className="envelope-backdrop-pattern" aria-hidden="true" />

      <div className="envelope-stage">
        <div className="envelope-invocation hindi-text">
          {weddingData.invocations[0]}
        </div>

        <div className={`envelope-wrapper ${opened ? 'opened' : ''}`}>
          <div className="env-back" />

          {/* Inner sliding invitation card */}
          <div className="env-letter">
            <div className="env-letter-inner">
              <div className="env-monogram">
                <span className="monogram-letter">{weddingData.monogram.first}</span>
                <span className="monogram-amp">&amp;</span>
                <span className="monogram-letter">{weddingData.monogram.second}</span>
              </div>
              <p className="env-card-subtitle">THE WEDDING INVITATION</p>
              <div className="env-card-rule" aria-hidden="true">
                <span />
                <i />
                <span />
              </div>
              <h2 className="env-card-names">
                {weddingData.groom.firstName} &amp; {weddingData.bride.firstName}
              </h2>
              <button type="button" className="env-view-btn" onClick={onEnter}>
                <i className="fa-regular fa-envelope-open" aria-hidden="true" />
                <span>VIEW INVITATION</span>
              </button>
            </div>
          </div>

          <div className="env-flap-left" />
          <div className="env-flap-right" />
          <div className="env-flap-bottom" />
          <div className="env-flap-top" />

          <button
            type="button"
            className="wax-seal-btn"
            onClick={onOpenSeal}
            aria-label="Open wedding invitation envelope"
          >
            <span className="wax-seal-outer" />
            <span className="wax-seal-inner">
              <span className="wax-seal-label">OPEN</span>
            </span>
          </button>
        </div>

        <p className={`envelope-hint ${opened ? 'fade-out' : ''}`}>
          Taaaaap on the seal to open invitation
        </p>
      </div>
    </div>
  );
}
