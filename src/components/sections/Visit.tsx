import { motion } from "framer-motion";
import storefront from "@/assets/storefront.jpg";

const Visit = () => (
  <section id="visit" className="relative bg-pistachio-deep py-24 text-cream md:py-32">
    <div className="container grid gap-12 lg:grid-cols-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="lg:col-span-5"
      >
        <div className="mb-4 text-xs uppercase tracking-[0.3em] text-saffron">— Vieni a trovarci</div>
        <h2 className="font-display text-5xl font-medium leading-[0.95] tracking-tight md:text-7xl">
          Find us on a<br />
          <span className="italic text-saffron">cobblestone</span> corner.
        </h2>

        <div className="mt-12 space-y-8 text-cream/85">
          <div>
            <div className="text-xs uppercase tracking-widest text-saffron">Address</div>
            <div className="mt-2 font-display text-2xl">Via Belmeloro 14<br />40126 Bologna, Italia</div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-xs uppercase tracking-widest text-saffron">Hours</div>
              <div className="mt-2 text-base">
                Mon — Fri · 11—23<br />
                Sat — Sun · 10—24
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-saffron">Contatti</div>
              <div className="mt-2 text-base">
                +39 051 555 0123<br />
                ciao@dolcevita.it
              </div>
            </div>
          </div>
        </div>

        <a
          href="#"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-saffron px-7 py-4 text-sm font-medium uppercase tracking-widest text-espresso transition-all hover:bg-cream hover:shadow-glow"
        >
          Get directions <span>→</span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative lg:col-span-7"
      >
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-card">
          <img
            src={storefront}
            alt="Dolce Vita gelateria storefront on a sunlit Italian cobblestone street"
            loading="lazy"
            width={1600}
            height={1100}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 rounded-2xl bg-cream px-6 py-4 text-espresso shadow-card md:-left-10">
          <div className="text-[10px] uppercase tracking-widest text-espresso/50">Open now</div>
          <div className="mt-1 flex items-center gap-2 font-display text-xl">
            <span className="h-2 w-2 animate-pulse rounded-full bg-pistachio-deep" />
            Until 23:00
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Visit;
