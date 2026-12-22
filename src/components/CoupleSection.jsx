import { weddingData } from '../data/weddingData';

function PersonCard({ person, className }) {
  return (
    <article className={`profile-card ${className} reveal-on-scroll`}>
      <div className="profile-badge">{person.roleBadge}</div>
      <div
        className="profile-portrait"
        role="img"
        aria-label={person.portraitAlt}
      />
      <h3 className="profile-name">{person.firstName}</h3>
      <p className="profile-fullname">{person.fullName}</p>
      <div className="profile-rule" aria-hidden="true" />
      {person.description ? (
        <p className="profile-story">{person.description}</p>
      ) : (
        <>
          <p className="profile-lineage">
            {person.relationLabel}
            <br />
            <strong>{person.parents}</strong>
          </p>
          <p className="profile-grandparents">{person.note}</p>
        </>
      )}
    </article>
  );
}

export default function CoupleSection() {
  return (
    <section id="couple" className="couple-section section-padding">
      <div className="container couple-container">
        <div className="section-header reveal-on-scroll">
          <p className="section-kicker">TWO FAMILIES, ONE PROMISE</p>
          <h2 className="section-title">The Groom &amp; Bride</h2>
          <div className="section-subtitle-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>
        </div>

        <figure className="couple-artwork-frame reveal-on-scroll">
          <div className="artwork-inner-border">
            <img
              src="/assets/Everyday-Love-by-the-Lake.png"
              alt="Temporary illustration of Abhijit and Srishti together beneath a floral wedding arch"
              className="couple-artwork"
              loading="lazy"
            />
          </div>
        </figure>

        <div className="couple-cards-grid">
          <PersonCard person={weddingData.groom} className="groom-card fade-left" />
          <div className="couple-connector reveal-on-scroll" aria-hidden="true">
            <span>&amp;</span>
          </div>
          <PersonCard person={weddingData.bride} className="bride-card fade-right" />
        </div>
      </div>
    </section>
  );
}
