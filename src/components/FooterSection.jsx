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
          Made with love by <strong>Rishika</strong> for <strong>Abhijit </strong> &amp; <strong>Srishti</strong> &bull; 
        </p>
      </div>
    </footer>
  );
}
