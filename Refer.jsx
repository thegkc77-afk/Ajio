import React, { useState, useEffect } from 'react';
import referImage from '../assets/refer_banner.png';
import bankBanner from '../assets/bank_banner.png';

const slides = [
    { id: 1, image: bankBanner, alt: "AU Bank Discount" },
    { id: 2, image: referImage, alt: "Refer and Earn" }
];

const Refer = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div 
                style={{ 
                    width: '100%', 
                    aspectRatio: '1024 / 96', 
                    overflow: 'hidden', 
                    position: 'relative',
                    borderRadius: '10px'
                }}
            >
                <div 
                    style={{ 
                        display: 'flex', 
                        width: '100%', 
                        height: '100%',
                        transition: 'transform 0.5s ease-in-out',
                        transform: `translateX(-${currentSlide * 100}%)`
                    }}
                >
                    {slides.map((slide) => (
                        <div 
                            key={slide.id} 
                            style={{ 
                                flex: '0 0 100%', 
                                width: '100%', 
                                height: '100%' 
                            }}
                        >
                            <img
                                src={slide.image}
                                alt={slide.alt}
                                style={{
                                    width: '104%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    marginLeft: '-2%',
                                    display: 'block'
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Seamless Dots directly underneath */}
            <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                {slides.map((_, idx) => (
                    <div 
                        key={idx} 
                        style={{ 
                            width: '8px', 
                            height: '8px', 
                            borderRadius: '50%', 
                            backgroundColor: currentSlide === idx ? '#333' : '#ccc',
                            transition: 'background-color 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onClick={() => setCurrentSlide(idx)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Refer;
