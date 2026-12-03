export default function Footer() {
  return (
    <footer className="bg-blue-950 px-5 py-12 text-white">
      <div className="container grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-extrabold">
            OMO<span className="text-amber-400">TECH</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Creative design, professional branding and digital
            solutions that help businesses communicate,
            connect and grow.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-amber-400">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><a href="/">Home</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#portfolio">Portfolio</a></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-amber-400">
            Contact
          </h3>
          <p className="text-sm text-slate-300">
            Omojola Ajibade
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Email: omojola.ajibade@gmail.com
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Phone: 08162879275
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Location: Nigeria
          </p>
        </div>
      </div>

      <div className="container mt-10 border-t border-slate-700 pt-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Omotech.
        All rights reserved.
      </div>
    </footer>
  );
}
