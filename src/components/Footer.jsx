export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <span className="footer__copy">© 2025 Emma Glein</span>
          <ul className="footer__links" role="list">
            <li>
              <a
                href="mailto:emmamtg99@gmail.com"
                aria-label="Send email to Emma"
              >
                emmamtg99@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/emma-glein-594aa82b6/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Emma Glein on LinkedIn"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
