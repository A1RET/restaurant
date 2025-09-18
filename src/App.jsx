import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Main from "./components/Main";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#" },
    { name: "Menu", href: "#" },
    { name: "Reservations", href: "#" },
    { name: "Order Online", href: "#" },
    { name: "Login", href: "#" },
  ];

  return (
    <>
      <Header>
        <a className="logo" href="/">
          <img
            className="logo__image"
            src="/Logo.svg"
            width="148"
            height="40"
            alt="Little Lemon"
          />
        </a>
        <Navigation links={navigationLinks} className="navigation--header" />
      </Header>
      <Main>Main</Main>
      <Footer navigationLinks={navigationLinks}/>
    </>);
}

export default App;
