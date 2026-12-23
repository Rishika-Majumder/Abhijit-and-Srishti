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
              src="/assets/Everyday-Love-by-the-Lake.jpeg"
              alt="Temporary illustration of Abhijit and Srishti together beneath a floral wedding arch"
              className="couple-artwork"
              loading="lazy"
            />
          </div>
        </figure>

      </div>
    </section>
  );
}
