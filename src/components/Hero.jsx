import { waLink } from "../config.js";
import { WhatsAppIcon } from "./Icons.jsx";
import { PRODUCTS } from "../data/products.js";
import { IMAGE_OVERRIDES as O } from "../data/images.js";

const byName = (n) => PRODUCTS.find((p) => p.name.startsWith(n)).image;
const main = O.heroMain || byName("Full T-shirt");
const second = O.heroSecond || byName("Custom Mug");
const third = O.heroThird || byName("3D LED");

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__pill">Print shop in Bannerughatta, Bengaluru</p>
          <h1 className="misprint" data-text="Your idea, printed perfectly.">Your idea, printed perfectly.</h1>
          <p className="hero__lead">
            T-shirts, mugs, caps, banners, 3D LED boards, number plates and everyday xerox. Send your design on WhatsApp and get a quote on WhatsApp.
          </p>
          <div className="hero__cta">
            <a className="btn btn--wa btn--lg" href={waLink("Hi Printsall, I want to place a print order.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Order on WhatsApp
            </a>
            <a className="btn btn--ghost btn--lg" href="#products">Browse products</a>
          </div>
          <ul className="hero__facts">
            <li><strong>24/7</strong><span>always open</span></li>
            <li><strong>20+</strong><span>print services</span></li>
            <li><strong>From ₹70</strong><span>ID card sets</span></li>
          </ul>
        </div>
        <div className="hero__art" aria-hidden="true">
          <img src={main} alt="" className="art art--main" />
          <img src={second} alt="" className="art art--b" />
          <img src={third} alt="" className="art art--c" />
          <span className="swatch swatch--c" /><span className="swatch swatch--m" /><span className="swatch swatch--y" />
        </div>
      </div>
    </section>
  );
}
