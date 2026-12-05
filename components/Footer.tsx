
export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap foot">
        <div>
          <p className="eyebrow">Omotech Creative Portfolio</p>
          <h2>Omojola Ajibade</h2>
          <p>
            Creative design, professional branding and visual
            communication for businesses and organisations.
          </p>
        </div>

        <div className="foot-links">
          <p className="eyebrow">Contact & Enquiries</p>

          <a href="https://wa.me/2348162879275" target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>

          <a href="mailto:omojola.ajibade@gmail.com">
            omojola.ajibade@gmail.com
          </a>

          <a href="tel:+2348162879275">
            +234 816 287 9275
          </a>

          <p>Nigeria</p>
        </div>
      </div>

      <div className="wrap">
        <p>
          © {new Date().getFullYear()} Omotech. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
