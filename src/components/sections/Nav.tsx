const Nav = () => (
  <header className="fixed inset-x-0 top-0 z-50">
    <div className="container mt-4">
      <nav className="flex items-center justify-between rounded-full border border-espresso/10 bg-cream/80 px-5 py-3 shadow-soft backdrop-blur-md md:px-7">
        <a href="#" className="flex items-center gap-2 font-display text-xl font-medium text-espresso">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-raspberry" />
          Dolce Vita
        </a>
        <div className="hidden items-center gap-8 text-sm text-espresso/75 md:flex">
          <a href="#flavors" className="hover:text-raspberry">Flavors</a>
          <a href="#visit" className="hover:text-raspberry">Visit</a>
          <a href="#" className="hover:text-raspberry">Story</a>
        </div>
        <a
          href="#visit"
          className="rounded-full bg-espresso px-5 py-2 text-xs font-medium uppercase tracking-widest text-cream transition-colors hover:bg-raspberry"
        >
          Order ahead
        </a>
      </nav>
    </div>
  </header>
);

export default Nav;
