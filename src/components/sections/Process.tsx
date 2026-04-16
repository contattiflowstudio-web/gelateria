import { motion } from "framer-motion";

const steps = [
  { n: "I.", t: "Sourcing", d: "Pistachios from Bronte. Hazelnuts from Piedmont. Lemons from Amalfi. Nothing travels far without reason." },
  { n: "II.", t: "Slow base", d: "Whole milk and a touch of cream warmed gently overnight. No stabilizers, no shortcuts." },
  { n: "III.", t: "Hand churn", d: "Small batches in copper drums, watched by eye, finished by feel. Texture is everything." },
  { n: "IV.", t: "Served fresh", d: "From drum to spoon in under twelve hours. What we don't sell, we don't keep." },
];

const Process = () => (
  <section className="relative bg-cream-deep py-24 md:py-32">
    <div className="container">
      <div className="mx-auto mb-20 max-w-3xl text-center">
        <div className="mb-4 text-xs uppercase tracking-[0.3em] text-raspberry">— Il metodo</div>
        <h2 className="font-display text-5xl font-medium leading-[1] tracking-tight text-espresso md:text-7xl text-balance">
          The slow way <span className="italic">is the only way.</span>
        </h2>
      </div>

      <div className="relative grid gap-px overflow-hidden rounded-[2rem] border border-espresso/10 bg-espresso/10 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative bg-cream p-8 transition-colors duration-500 hover:bg-saffron md:p-10"
          >
            <div className="font-display text-5xl italic text-raspberry md:text-6xl">{s.n}</div>
            <h3 className="mt-6 font-display text-2xl font-medium text-espresso">{s.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-espresso/70">{s.d}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
