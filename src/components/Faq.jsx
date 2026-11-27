import { FAQ } from "../config.js";

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container faq">
        <div className="section__head"><h2>Common questions</h2></div>
        <div>
          {FAQ.map((x) => (
            <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
