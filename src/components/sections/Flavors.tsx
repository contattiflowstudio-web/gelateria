import { motion } from "framer-motion";
import pistachio from "@/assets/flavor-pistachio.jpg";
import raspberry from "@/assets/flavor-raspberry.jpg";
import stracciatella from "@/assets/flavor-stracciatella.jpg";
import lemon from "@/assets/flavor-lemon.jpg";

const flavors = [
  { num: "01", name: "Pistacchio", origin: "Bronte, Sicilia", note: "Roasted slow, ground fine. Earthy, intense, unforgettable.", img: pistachio, color: "bg-pistachio" },
  { num: "02", name: "Lampone", origin: "Trentino", note: "Wild raspberries, no cream. A sorbet that bites back.", img: raspberry, color: "bg-raspberry" },
  { num: "03", name: "Stracciatella", origin: "Bergamo", note: "Cold milk meets hot chocolate. The original shatter.", img: stracciatella, color: "bg-espresso" },
  { num: "04", name: "Limone", origin: "Costiera Amalfitana", note: "Sun-soaked, sharp, and bright as morning.", img: lemon, color: "bg-saffron" },
];

const Flavors = () => (
  <section id="flavors" className="relative bg-cream py-24 md:py-32">
    <div className="container">
      <div className="mb-16 grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="mb-4 text-xs uppercase tracking-[0.3em] text-raspberry">— Il menu del giorno</div>
          <h2 className="font-display text-5xl font-medium leading-[0.95] tracking-tight text-espresso md:text-7xl">
            Four flavors,<br />
            <span className="italic text-raspberry">infinite</span> stories.
          </h2>
        </div>
        <p className="text-espresso/70 md:col-span-4 md:col-start-9">
          Each flavor begins with one ingredient, sourced from the region that does it
          best. The rest is patience.
        </p>
      </div>

      <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
        {flavors.map((f, i) => (
          <motion.article
            key={f.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.1 }}
            className={`group relative ${i % 2 === 1 ? "md:mt-24" : ""}`}
          >
            <div className="relative overflow-hidden rounded-[2.5rem] bg-cream-deep shadow-soft">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={f.img}
                  alt={`${f.name} gelato — ${f.origin}`}
                  loading="lazy"
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <div className={`absolute left-6 top-6 rounded-full ${f.color} px-3 py-1 font-display text-xs text-cream`}>
                {f.num}
              </div>
            </div>

            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-display text-3xl font-medium text-espresso md:text-4xl">{f.name}</h3>
                <div className="mt-1 text-xs uppercase tracking-widest text-espresso/50">{f.origin}</div>
              </div>
              <p className="max-w-xs text-sm text-espresso/70">{f.note}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Flavors;
