import { weddingData } from '../data/weddingData';

function CeremonyCard({ event }) {
  return (
    <article className={`function-card ${event.theme} reveal-on-scroll`}>
      <div className="function-card-art">
        <img src={event.image} alt={event.imageAlt} loading="lazy" />
      </div>
      <div className="function-card-details">
        <span className="event-pill hindi-text">{event.hindiBadge}</span>
        <h4 className="event-title">{event.title}</h4>
        <p className="event-tagline">{event.tagline}</p>

        <div className="event-meta">
          <div className="meta-row">
            <span className="meta-label">DATE</span>
            <span className="meta-value">{event.date}</span>
          </div>
          <div className="meta-row">
            <span className="meta-label">TIME</span>
            <span className="meta-value">{event.time}</span>
          </div>
          <div className="meta-row">
            <span className="meta-label">VENUE</span>
            <span className="meta-value">{event.venue}</span>
          </div>
        </div>

        <p className="event-desc">{event.description}</p>

        <a
          href={`https://maps.google.com/?q=${event.mapQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="card-map-link"
        >
          <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
          View Directions
        </a>
      </div>
    </article>
  );
}

export default function CelebrationsTimeline() {
  return (
    <section id="celebrations" className="timeline-section section-padding">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <p className="section-kicker">THREE DAYS OF JOY &amp; TRADITION</p>
          <h2 className="section-title">Wedding Celebrations</h2>
          <div className="section-subtitle-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>
        </div>

        {weddingData.days.map((day) => (
          <div className="day-group" key={day.id}>
            <div className="day-banner reveal-on-scroll">
              <span className={`day-pill ${day.pillClass}`}>{day.pill}</span>
              <h3 className="day-heading">{day.heading}</h3>
              <p className="day-sub">{day.sub}</p>
            </div>

            <div
              className={`functions-grid ${day.singleCard ? 'single-card-grid' : ''}`}
            >
              {day.events.map((event) => (
                <CeremonyCard key={event.id} event={event} />
              ))}
            </div>

            {day.finaleEvent && (
              <div className="functions-grid single-card-grid reception-spacer">
                <CeremonyCard event={day.finaleEvent} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
