import Hero from './Hero';
import Specials from './Specials';
import Testimonials from './Testimonials';
import Story from './Story';

import './index.css';

function HomePage() {
  return (
    <div className="home-page">
      <Hero/>
      <Specials/>
      <Testimonials/>
      <Story/>
    </div>
  )
}

export default HomePage;