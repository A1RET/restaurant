import Navigation from "../Navigation/index.jsx";

import "./index.css";

function Footer({ navigationLinks }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__col footer__logo">
            <a href="/">
              <img className="footer__logo-image" src="/Logo.svg" width="148" height="40" alt="Little Lemon" />
            </a>
          </div>
          <div className="footer__col">
            <h4 className="h4">Navigation</h4>
            <Navigation links={navigationLinks} />
          </div>
          <div className="footer__col contacts">
            <h4 className="h4">Contacts</h4>
            <ul>
              <li>Address</li>
              <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
              <li><a href="mailto:test@test.test">test@test.test</a></li>
            </ul>
          </div>
          <div className="footer__col contacts">
            <h4 className="h4">Social media</h4>
            <ul>
              <li><a>Facebook</a></li>
              <li><a>Instagram</a></li>
              <li><a>Twitter</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
