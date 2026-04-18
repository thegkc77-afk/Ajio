import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: 'https://assets-jiocdn.ajio.com/cms/AJIO/WEB/D-AM-1.0-UHP-Z1-S3-MainBanner-P1-Extension-40to80-17042026-r.jpg',
    title: '40 to 80 Percent Off',
    link: 'https://www.ajio.com/s/40to80percentoff-207033'
  },
  {
    id: 2,
    image: 'https://assets-jiocdn.ajio.com/cms/AJIO/WEB/D-AM-1.0-UHP-Z1-S3-Mainbanner-P4-Flyingmachine-Min40-180426.jpg',
    title: 'Min 40 Percent Off',
    link: 'https://www.ajio.com/s/min40percentoff-210289'
  },
  {
    id: 3,
    image: 'https://assets-jiocdn.ajio.com/cms/AJIO/WEB/D-am-1.0-uhp-z1-s3-mainbanner-p5-kuchipoo-trampoline-min70-180426.jpg',
    title: 'Min 70 Percent Off',
    link: 'https://www.ajio.com/s/min70percentoff-210290'
  },
  {
    id: 4,
    image: 'https://assets-jiocdn.ajio.com/cms/AJIO/WEB/D-AM-1.0-UHP-Z1-S3-Mainbanner-P9-AX-Superdry-Min45-180426.jpg',
    title: 'Min 45 Percent Off',
    link: 'https://www.ajio.com/s/min45percentoff-210291'
  }
];


const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);


  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const handlePrev = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));


  return (
    <div className="hero-wrapper">
      <div className="hero-carousel">
        {slides.map((slide, index) => (
          <div key={slide.id} className={`hero-slide ${index === currentSlide ? 'active' : ''}`}>
            <a href={slide.link} target="_blank" rel="noopener noreferrer" style={{ width: '100%', height: '100%', display: 'block' }}>
              <img src={slide.image} alt={slide.title} className="hero-image" />
            </a>
          </div>
        ))}
        
        <div className="hero-controls">
          <div style={{ position: 'absolute', left: '20px' }}>
            <div className="nav-arr" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </div>
          </div>

          <div className="carousel-indicators">
            {slides.map((_, index) => (
              <button 
                key={index} 
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="carousel-nav">
            <div className="nav-arr" onClick={handlePrev}><ChevronLeft size={20} /></div>
            <div className="nav-arr" onClick={handleNext}><ChevronRight size={20} /></div>
          </div>
        </div>
      </div>



    </div>
  );
};

export default HeroCarousel;
