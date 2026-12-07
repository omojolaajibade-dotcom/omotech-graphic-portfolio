const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Header() {
  return (
    <header className="premium-header">
      <div className="wrap nav">
        <a href={`${basePath}/`} className="name" aria-label="Omotech portfolio home">
          <span className="brand-symbol">O<span>.</span></span>
          <span className="brand-word">OMOTECH<span className="nav-meta">CREATIVE STUDIO</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href={`${basePath}/#portfolio`}>Work</a>
          <a href={`${basePath}/#contact`}>Contact</a>
        </nav>
        <a href="https://wa.me/2348162879275" target="_blank" rel="noopener noreferrer" className="btn header-cta">Let’s talk ↗</a>
      </div>
    </header>
  );
}
