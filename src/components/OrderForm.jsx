import { useState } from "react";
import { PRODUCTS } from "../data/products.js";
import { waLink } from "../config.js";
import { SendIcon } from "./Icons.jsx";

export default function OrderForm() {
  const [f, setF] = useState({ name: "", item: PRODUCTS[0].name, qty: "1", note: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const msg = [
      "Hi Printsall, new order request:",
      `Name: ${f.name}`,
      `Product: ${f.item}`,
      `Quantity: ${f.qty}`,
      f.note ? `Details: ${f.note}` : "",
      "I will send the design here.",
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <section className="section section--tint" id="order">
      <div className="container order">
        <div className="order__copy">
          <h2>Get a quote in one message</h2>
          <p>Fill this in and it opens WhatsApp with your order ready to send. Then just attach your design.</p>
          <ul className="ticks">
            <li>No sign-up, no payment on this page</li>
            <li>Bulk and team orders welcome</li>
            <li>Open 24 hours for urgent jobs</li>
          </ul>
        </div>
        <form className="form" onSubmit={submit}>
          <label>Your name
            <input required value={f.name} onChange={set("name")} placeholder="e.g. Ravi" autoComplete="name" />
          </label>
          <label>Product
            <select value={f.item} onChange={set("item")}>
              {PRODUCTS.map((p) => <option key={p.id}>{p.name}</option>)}
              <option>Something else</option>
            </select>
          </label>
          <label>Quantity
            <input type="number" min="1" inputMode="numeric" required value={f.qty} onChange={set("qty")} />
          </label>
          <label>Size, colour or other details
            <textarea rows="3" value={f.note} onChange={set("note")} placeholder="e.g. 20 polos, size M and L, logo on chest" />
          </label>
          <button className="btn btn--wa btn--lg" type="submit"><SendIcon /> Send order on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
