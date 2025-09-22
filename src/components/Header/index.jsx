import { useState } from "react";
import { Link } from 'react-router-dom'

import Navigation from "../Navigation";
import logo from './assets/logo.png';
import menu from './assets/menu.svg';
import x from './assets/x.svg';

import "./index.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function openMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <Link className="header__logo" to="/">
            <img className="header__logo-image" src={logo} width="250" height="69" alt="Little Lemon" />
          </Link>
          <Navigation className={`navigation--header ${isMenuOpen ? 'active' : ''}`} />
          <button className="header__menu-btn">
            <img src={isMenuOpen ? x : menu} alt="Menu" onClick={openMenu}/>
          </button>
        </div>
      </div>
    </header>);
}

export default Header;
