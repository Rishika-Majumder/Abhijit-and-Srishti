import { weddingData } from '../data/weddingData';

export default function FooterSection() {
  return (
    <footer className="main-footer">
      <div className="footer-gold-border" aria-hidden="true" />
      <div className="container footer-inner">
        <p className="footer-note">
          Your gracious presence and heartfelt blessings will make our celebration truly memorable.
        </p>

        <div className="footer-regards-card">
          <p className="regards-label">WITH REGARDS</p>
          <p className="regards-family">All Family Members &amp; Relatives</p>
          <p className="regards-sub">
            For any assistance or directions, please reach out:
          </p>

          <div className="contact-pills">
            {weddingData.contacts.map((c) => (
              <a key={c.tel} href={`tel:${c.tel}`} className="contact-pill">
                <i className="fa-solid fa-phone" aria-hidden="true" />
                <span>{c.display}</span>
              </a>
            ))}
          </div>
        </div>

        <p className="footer-copyright">
          Made with love by <strong>Rishika</strong> for <strong>Abhijit &amp; Srishti</strong>
        </p>

        <div className="footer-designer-details">
          <h2 className="footer-love-title">Loved this invitation?</h2>
          <p className="footer-message">
            Let's create something beautiful for your special day.
          </p>

          <div className="footer-contact-row">
            <a href="tel:+919851003871" className="footer-contact">
              <i className="fa-solid fa-phone" aria-hidden="true" />
              <span>+91 98510 03871</span>
            </a>
            <span className="footer-contact-divider" aria-hidden="true">|</span>
            <a href="tel:+919667604850" className="footer-contact">
              <span>+91 89103 03245</span>
            </a>
          </div>

          <a href="mailto:rishika27majumder@gmail.com" className="footer-email">
            <i className="fa-regular fa-envelope" aria-hidden="true" />
            <span>rishika27majumder@gmail.com</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
