
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container flex min-h-20 items-center justify-between gap-6">
        <a href="/" className="text-2xl font-extrabold tracking-tight text-blue-950">
          OMO<span className="text-amber-500">TECH</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex">
          <a href="/" className="hover:text-amber-600">Home</a>
          <a href="/#about" className="hover:text-amber-600">About</a>
          <a href="/#portfolio" className="hover:text-amber-600">Portfolio</a>
          <a href="/#services" className="hover:text-amber-600">Services</a>
          <a href="/#contact" className="hover:text-amber-600">Contact</a>
        </nav>

        <a
          href="/#contact"
          className="rounded-full bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-500"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
}
