import { motion } from "framer-motion";
import heroCone from "@/assets/hero-cone.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-cream pt-28 pb-16 md:pt-32 md:pb-24">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-saffron/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-pistachio/30 blur-3xl" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-12">
        {/* Left: type */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-cream-deep/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-espresso/70 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-raspberry" />
            Est. 1962 · Bologna, Italia
          </motion.div>

          <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.92] tracking-tight text-espresso">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="block"
            >
              La dolce
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="block italic text-raspberry"
            >
              vita,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="block"
            >
              one scoop.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 max-w-md text-lg text-espresso/70 text-balance"
          >
            Hand‑churned every dawn from Sicilian pistachios, Piedmont hazelnuts and
            fruit picked at peak. No shortcuts. No powders. Solo amore.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#flavors"
              className="group inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-sm font-medium uppercase tracking-widest text-cream transition-all hover:bg-raspberry hover:shadow-card"
            >
              Today's flavors
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#visit"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-espresso/80 underline-offset-8 hover:underline"
            >
              Visit the bottega
            </a>
          </motion.div>
        </div>

        {/* Right: image */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.2 }}
            className="relative mx-auto aspect-[3/4] w-full max-w-md"
          >
            {/* spinning badge */}
            <div className="absolute -left-10 -top-10 z-20 hidden h-32 w-32 animate-spin-slow md:block">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <path id="circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-espresso font-display text-[10px] uppercase tracking-[0.3em]">
                  <textPath href="#circle">fatto a mano · since 1962 · fatto a mano · </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-raspberry" />
              </div>
            </div>

            <div className="absolute -right-6 top-1/4 z-20 rounded-2xl bg-cream px-4 py-3 shadow-card">
              <div className="font-display text-2xl text-raspberry">12</div>
              <div className="text-[10px] uppercase tracking-widest text-espresso/60">flavors today</div>
            </div>

            <div className="relative h-full w-full overflow-hidden rounded-[3rem] bg-gradient-pistachio shadow-card">
              <img
                src={heroCone}
                alt="Three scoops of artisan Italian gelato — pistachio, raspberry sorbet and stracciatella — on a waffle cone"
                className="h-full w-full object-cover"
                width={1080}
                height={1440}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* meta strip */}
      <div className="container mt-20 grid grid-cols-2 gap-8 border-t border-espresso/10 pt-8 text-xs uppercase tracking-widest text-espresso/60 md:grid-cols-4">
        <div><span className="block font-display text-2xl text-espresso normal-case tracking-normal">62 yrs</span>family recipes</div>
        <div><span className="block font-display text-2xl text-espresso normal-case tracking-normal">100%</span>natural ingredients</div>
        <div><span className="block font-display text-2xl text-espresso normal-case tracking-normal">12+</span>daily rotating flavors</div>
        <div><span className="block font-display text-2xl text-espresso normal-case tracking-normal">04:30</span>made fresh each morning</div>
      </div>
    </section>
  );
};

export default Hero;
