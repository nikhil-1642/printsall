const WORDS = ["Xerox", "Colour prints", "T-shirts", "Mugs", "Caps", "Flex banners", "3D LED boards", "Visiting cards", "Photo frames", "ID cards", "Number plates", "Radium stickers"];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (<span key={i}>{w}</span>))}
      </div>
    </div>
  );
}
