import { motion } from "framer-motion";

const quotes = [
  { q: "The pistachio is so intense it almost hurts. In the best possible way.", a: "Gambero Rosso", r: "★★★ Tre Coni" },
  { q: "A pilgrimage stop. The kind of gelato that ruins all others for you.", a: "Condé Nast Traveler", r: "Best in Bologna" },
  { q: "Old‑world technique, almost no compromises. Texture is sublime.", a: "Slow Food Italia", r: "Presidio member" },
];

const Press = () => (
  <section className="bg-cream py-24 md:py-32">
    <div className="container">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-5xl font-medium leading-[1] tracking-tight text-espresso md:text-6xl">
          Kind words<br />
          <span className="italic text-raspberry">from kind palates.</span>
        </h2>
        <div className="text-xs uppercase tracking-[0.3em] text-espresso/50">— La stampa</div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {quotes.map((q, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            className="flex flex-col justify-between rounded-[2rem] border border-espresso/10 bg-cream-deep p-8 shadow-soft transition-transform duration-500 hover:-translate-y-2 md:p-10"
          >
            <blockquote className="font-display text-2xl leading-snug text-espresso md:text-3xl">
              <span className="text-raspberry">"</span>
              {q.q}
              <span className="text-raspberry">"</span>
            </blockquote>
            <figcaption className="mt-8 border-t border-espresso/10 pt-5">
              <div className="font-medium text-espresso">{q.a}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-espresso/50">{q.r}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);

export default Press;
