import { Link } from 'react-router-dom';
import Image from './assets/restaurant-food.jpg';
import './index.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__information">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family owned Mediterranean restaurant,
            focused on traditional recipes served with a modern twist.
          </p>
          <Link className="button-primary" to="/reservation">
            Reserve a table
          </Link>
        </div>
        <img
          className="hero__image"
          src={Image}
          alt="Restaurant food"
        />
      </div>
    </section>
  );
};

export default Hero;