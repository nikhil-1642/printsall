import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

export default function Products() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);
  return (
    <section className="section" id="products">
      <div className="container">
        <div className="section__head">
          <h2>Popular products</h2>
          <p>Prices start from the amount shown. The final price depends on size and quantity.</p>
        </div>
        <div className="chips" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={active === c} className={`chip ${active === c ? "is-on" : ""}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>
        <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </div>
    </section>
  );
}
