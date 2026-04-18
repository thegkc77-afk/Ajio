import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

import promo1 from '../assets/promo1.png';
import promo2 from '../assets/promo2.png';
import promo3 from '../assets/promo3.png';

const promoSlides = [
    { id: 1, image: promo1, alt: 'Promo 1' },
    { id: 2, image: promo2, alt: 'Promo 2' },
    { id: 3, image: promo3, alt: 'Promo 3' }
];

const SecondHero = () => {
    const [currentPromoSlide, setCurrentPromoSlide] = useState(0);
    const [isPromoPlaying, setIsPromoPlaying] = useState(true);

    useEffect(() => {
        let promoTimer;
        if (isPromoPlaying) {
            promoTimer = setInterval(() => {
                setCurrentPromoSlide((prev) => (prev + 1) % promoSlides.length);
            }, 6000);
        }
        return () => clearInterval(promoTimer);
    }, [isPromoPlaying]);

    const handlePromoNext = () => setCurrentPromoSlide((prev) => (prev + 1) % promoSlides.length);
    const handlePromoPrev = () => setCurrentPromoSlide((prev) => (prev === 0 ? promoSlides.length - 1 : prev - 1));

    return (
        <div className="hero-wrapper" style={{ marginTop: '20px' }}>
            <div className="hero-carousel">
                {promoSlides.map((slide, index) => (
                    <div key={slide.id} className={`hero-slide ${index === currentPromoSlide ? 'active' : ''}`} style={{ overflow: 'hidden' }}>
                        <img 
                            src={slide.image} 
                            alt={slide.alt} 
                            className="hero-image" 
                            style={{ 
                                width: '104%', 
                                height: '112%', 
                                objectFit: 'cover',
                                objectPosition: 'center top',
                                transform: 'translateX(-2%)'
                            }} 
                        />
                    </div>
                ))}
                
                <div className="hero-controls">
                    <div style={{ position: 'absolute', left: '20px' }}>
                        <div className="nav-arr" onClick={() => setIsPromoPlaying(!isPromoPlaying)}>
                            {isPromoPlaying ? <Pause size={16} /> : <Play size={16} />}
                        </div>
                    </div>

                    <div className="carousel-indicators">
                        {promoSlides.map((_, index) => (
                            <button 
                                key={index} 
                                className={`indicator ${index === currentPromoSlide ? 'active' : ''}`}
                                onClick={() => setCurrentPromoSlide(index)}
                            />
                        ))}
                    </div>

                    <div className="carousel-nav">
                        <div className="nav-arr" onClick={handlePromoPrev}><ChevronLeft size={20} /></div>
                        <div className="nav-arr" onClick={handlePromoNext}><ChevronRight size={20} /></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecondHero;
