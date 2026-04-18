import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import Refer from './components/Refer';
import SecondHero from './components/SecondHero';
import FashionHeadlinear from './components/FashionHeadlinear';
import TopTrends from './components/TopTrends';
import Westernwear from './components/Westernwear';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <HeroCarousel />
        <Refer className="refer-banner" />
        <SecondHero />
        <FashionHeadlinear />
        <TopTrends />
        <Westernwear />

      </main>
      <Footer />
    </div>
  );
}

export default App;
