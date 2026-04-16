const Footer = () => (
  <footer className="bg-espresso py-16 text-cream/70">
    <div className="container">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-display text-4xl text-cream">Dolce Vita</div>
          <p className="mt-4 max-w-sm text-sm">
            Gelateria artigianale. Made by hand in Bologna since 1962. Solo amore, solo
            ingredienti veri.
          </p>
        </div>
        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-widest text-saffron">Esplora</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#flavors" className="hover:text-cream">Flavors</a></li>
            <li><a href="#visit" className="hover:text-cream">Visit us</a></li>
            <li><a href="#" className="hover:text-cream">Catering</a></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-widest text-saffron">Seguici</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="hover:text-cream">Instagram</a></li>
            <li><a href="#" className="hover:text-cream">TikTok</a></li>
            <li><a href="mailto:ciao@dolcevita.it" className="hover:text-cream">ciao@dolcevita.it</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6 text-xs uppercase tracking-widest">
        <div>© 2025 Dolce Vita Gelateria</div>
        <div className="italic">Fatto a mano · Bologna</div>
      </div>
    </div>
  </footer>
);

export default Footer;
