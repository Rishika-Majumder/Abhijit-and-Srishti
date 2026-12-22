import { useState } from 'react';
import { weddingData } from '../data/weddingData';

export default function VenueGuide() {
  const [activeId, setActiveId] = useState(weddingData.venues[0].id);
  const activeVenue =
    weddingData.venues.find((v) => v.id === activeId) || weddingData.venues[0];

  return (
    <section id="venues" className="venue-section section-padding">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <p className="section-kicker">FIND YOUR WAY</p>
          <h2 className="section-title">Wedding Venues</h2>
          <div className="section-subtitle-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-dot" />
            <span className="divider-line" />
          </div>
          <p className="section-lead">
            Tap any venue below to preview it on the map or launch Google Maps navigation.
          </p>
        </div>

        <div
          className="venue-selector-grid reveal-on-scroll"
          role="tablist"
          aria-label="Wedding venues"
        >
          {weddingData.venues.map((venue) => {
            const isActive = venue.id === activeVenue.id;
            return (
              <button
                key={venue.id}
                type="button"
                className={`venue-mini-card ${isActive ? 'active' : ''}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(venue.id)}
              >
                <div className="venue-mini-icon">
                  <i className={venue.icon} aria-hidden="true" />
                </div>
                <div className="venue-mini-text">
                  <span className="venue-mini-tag">{venue.tag}</span>
                  <h3 className="venue-mini-name">{venue.name}</h3>
                  <p className="venue-mini-addr">{venue.shortAddr}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="venue-active-panel glass-card reveal-on-scroll">
          <div className="venue-active-info">
            <p className="venue-active-events">{activeVenue.eventsLabel}</p>
            <h3 className="venue-active-name">{activeVenue.name}</h3>
            <p className="venue-active-address">{activeVenue.fullAddr}</p>
            <a
              href={`https://maps.google.com/?q=${activeVenue.query}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-olive"
            >
              <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
              Open in Google Maps
            </a>
          </div>

          <div className="venue-map-wrap">
            <iframe
              key={activeVenue.id}
              title={`${activeVenue.name} on Google Maps`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(activeVenue.query.replace(/\+/g, ' '))}&z=15&output=embed`}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
