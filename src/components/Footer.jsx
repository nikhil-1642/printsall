import { BUSINESS } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <p>&copy; {new Date().getFullYear()} {BUSINESS.name}. Bannerughatta, Bengaluru.</p>
        <p>{BUSINESS.tagline}</p>
      </div>
    </footer>
  );
}
