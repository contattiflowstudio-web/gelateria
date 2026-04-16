import { motion } from "framer-motion";
import artisan from "@/assets/story-artisan.jpg";

const Story = () => (
  <section className="relative overflow-hidden bg-espresso py-24 text-cream md:py-32">
    <div className="pointer-events-none absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-raspberry/40 blur-3xl" />

    <div className="container grid gap-16 lg:grid-cols-12 lg:gap-12">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative lg:col-span-5"
      >
        <div className="relative overflow-hidden rounded-[2.5rem]">
          <img
            src={artisan}
            alt="Italian artisan crafting gelato by hand in the bottega"
            loading="lazy"
            width={1080}
            height={1500}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-saffron px-5 py-4 text-espresso shadow-glow md:block">
          <div className="font-display text-3xl">Marco</div>
          <div className="text-[10px] uppercase tracking-widest">Maestro gelatiere</div>
        </div>
      </motion.div>

      <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
        <div className="mb-4 text-xs uppercase tracking-[0.3em] text-saffron">— La nostra storia</div>
        <h2 className="font-display text-5xl font-medium leading-[1] tracking-tight md:text-6xl">
          Three generations.<br />
          <span className="italic text-saffron">One recipe</span> book.
        </h2>

        <div className="mt-8 space-y-6 text-base text-cream/75 md:text-lg">
          <p>
            In 1962, Nonna Lucia opened a tiny window on Via Belmeloro. She served
            three flavors. People queued around the corner.
          </p>
          <p>
            Sixty‑two years later we still churn each batch by hand, in small drums,
            using her notebook — sticky pages, faded ink, and all.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/15 pt-8">
          {[
            { k: "1962", v: "Nonna's window opens" },
            { k: "1989", v: "Marco joins the bottega" },
            { k: "2024", v: "Still hand-churned" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-display text-2xl text-saffron md:text-3xl">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-cream/60">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Story;
