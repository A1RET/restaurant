import "./index.css";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "#" },
  { name: "Menu", href: "#" },
  { name: "Reservations", href: "#" },
  { name: "Order Online", href: "#" },
  { name: "Login", href: "#" },
];

function Navigation({ className = "" }) {
  return (
    <nav className={['navigation', className].join(' ')}>
      <ul className="navigation__list">
        {navigationLinks.map((link) => (
          <li key={link.name} className="navigation__item">
            <a className="navigation__link" href={link.href}>{link.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
