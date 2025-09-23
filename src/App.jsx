import { lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

import "./App.css";

const HomePage = lazy(() => import("./components/Pages/HomePage"));
const BookingPage = lazy(() => import("./components/Pages/BookingPage"));
const ConfirmedBooking = lazy(() => import("./components/Pages/ConfirmedBooking"));
const Page404 = lazy(() => import("./components/Pages/Page404.jsx"));

function App() {
  return (
    <Router>
      <Header />
      <Main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
          <Route path="/about" element={<Page404 />} />
          <Route path="/menu" element={<Page404 />} />
          <Route path="/order" element={<Page404 />} />
          <Route path="/login" element={<Page404 />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </Main>
      <Footer />
    </Router>);
}

export default App;
