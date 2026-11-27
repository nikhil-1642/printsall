import { callLink, waLink } from "../config.js";
import { PhoneIcon, WhatsAppIcon } from "./Icons.jsx";

export default function ProductCard({ product }) {
  const message = `Hi Printsall, I want to order "${product.name}" (${product.price} ${product.unit}). Please share details.`;
  return (
    <article className="card">
      <div className="card__img">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="card__price"><b>{product.price}</b> {product.unit}</span>
      </div>
      <div className="card__body">
        <h3>{product.name}</h3>
        <p>{product.note}</p>
        <div className="card__actions">
          <a className="btn btn--wa btn--sm" href={waLink(message)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Buy on WhatsApp</a>
          <a className="btn btn--line btn--icon" href={callLink()} aria-label={`Call to order ${product.name}`}><PhoneIcon /></a>
        </div>
      </div>
    </article>
  );
}
