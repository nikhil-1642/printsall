const STEPS = [
  ["Send your design", "Share a file or just your idea on WhatsApp."],
  ["Get the price", "We confirm size, quantity, price and timing."],
  ["We print", "Your order is printed and checked before handover."],
  ["Pick up", "Collect from our Bannerughatta shop. We are open 24 hours."],
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section__head">
          <h2>How ordering works</h2>
          <p>Four simple steps, all from your phone.</p>
        </div>
        <ol className="steps">
          {STEPS.map(([t, d], i) => (
            <li key={t}><span className="steps__n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
