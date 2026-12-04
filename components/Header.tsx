
export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a href="/" className="name">
          OMOTECH
          <span className="nav-meta">
            Creative Design Portfolio
          </span>
        </a>

        <nav aria-label="Main navigation">
          <a href="/#portfolio">Portfolio</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>

        <a href="mailto:omojola.ajibade@gmail.com" className="btn main">
          Hire Me
        </a>
      </div>
    </header>
  );
}
