import { REVIEWS } from "../config.js";

export default function Reviews() {
  if (!REVIEWS.length) return null;
  return (
    <section className="section">
      <div className="container">
        <div className="section__head"><h2>What customers say</h2></div>
        <div className="grid grid--3">
          {REVIEWS.map((r) => (
            <figure className="review" key={r.name}>
              <blockquote>{r.text}</blockquote>
              <figcaption><b>{r.name}</b>{r.item ? `, ${r.item}` : ""}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
