import { SERVICE_GROUPS } from "../data/products.js";
import { ServiceIcon } from "./Icons.jsx";

export default function Services() {
  return (
    <section className="section section--ink" id="services">
      <div className="container">
        <div className="section__head">
          <h2>Everything under one roof</h2>
          <p>From a single photocopy to a full shop signboard. Ask us if you don't see your job here.</p>
        </div>
        <div className="svc">
          {SERVICE_GROUPS.map((g) => (
            <div className="svc__card" key={g.title}>
              <span className="svc__icon"><ServiceIcon name={g.icon} /></span>
              <h3>{g.title}</h3>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
