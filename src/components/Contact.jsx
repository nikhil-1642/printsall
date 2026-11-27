import { BUSINESS, callLink, waLink } from "../config.js";
import { ClockIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons.jsx";

export default function Contact() {
  return (
    <section className="section section--ink" id="contact">
      <div className="container contact">
        <div>
          <h2>Visit or message us</h2>
          <ul className="info">
            <li><PinIcon /><a href={BUSINESS.mapsLink} target="_blank" rel="noopener noreferrer">{BUSINESS.address}</a></li>
            <li><ClockIcon /><span>{BUSINESS.hours}</span></li>
            <li><PhoneIcon /><a href={callLink()}>{BUSINESS.phoneDisplay}</a></li>
            <li><MailIcon /><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li><InstagramIcon /><a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer">{BUSINESS.instagramHandle}</a></li>
            <li><FacebookIcon /><a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer">Facebook page</a></li>
          </ul>
          <div className="hero__cta">
            <a className="btn btn--wa" href={waLink("Hi Printsall!")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
            <a className="btn btn--ghost" href={callLink()}><PhoneIcon /> Call now</a>
          </div>
        </div>
        <div className="map">
          <iframe title="Printsall location on Google Maps" src={BUSINESS.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
