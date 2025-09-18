import "./index.css";

function Navigation({ links, className = "" }) {
  return (
    <nav className={['navigation', className].join(' ')}>
      <ul className="navigation__list">
        {links.map((link) => (
          <li key={link.name} className="navigation__item">
            <a className="navigation__link" href={link.href}>{link.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
