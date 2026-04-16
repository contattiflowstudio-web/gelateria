const items = [
  "Pistacchio di Bronte",
  "Stracciatella",
  "Lampone",
  "Nocciola Piemonte",
  "Limone di Sicilia",
  "Cioccolato Fondente",
  "Fior di Latte",
  "Caffè",
  "Mandorla Tostata",
];

const Marquee = () => (
  <section className="relative overflow-hidden border-y border-espresso/10 bg-raspberry py-6">
    <div className="marquee whitespace-nowrap">
      {[...items, ...items].map((item, i) => (
        <span
          key={i}
          className="mx-8 inline-flex items-center gap-8 font-display text-3xl italic text-cream md:text-5xl"
        >
          {item}
          <span className="text-saffron">✦</span>
        </span>
      ))}
    </div>
  </section>
);

export default Marquee;
