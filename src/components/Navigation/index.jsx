import { useLocation, Link } from 'react-router-dom'

import "./index.css";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Menu", href: "/menu" },
  { name: "Reservations", href: "/reservation" },
  { name: "Order Online", href: "/order" },
  { name: "Login", href: "/login" },
];

function Navigation({ className = "" }) {
  const { pathname } = useLocation();

  return (
    <nav className={['navigation', className].join(' ')}>
      <ul className="navigation__list">
        {navigationLinks.map((link) => (
          <li key={link.name} className="navigation__item">
            <Link className={`navigation__link ${pathname === link.href ? 'active' : ''}`} to={link.href}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
