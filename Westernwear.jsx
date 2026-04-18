import React from 'react';
import western1 from '../assets/western_1.png';
import western2 from '../assets/western_2.png';
import western3 from '../assets/western_3.png';

const westernAPI = [
    { id: 1, img: western1, title: 'Tees' },
    { id: 2, img: western2, title: 'Shirts' },
    { id: 3, img: western3, title: 'Jeans' }
];

const Westernwear = () => {
    return (
        <div style={{ padding: '0px 20px 40px', backgroundColor: '#fdfdfd' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {westernAPI.map((item) => (
                    <div 
                        key={item.id} 
                        style={{ 
                            borderRadius: '12px', 
                            overflow: 'hidden', 
                            cursor: 'pointer',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
                            transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <img 
                            src={item.img} 
                            alt={item.title} 
                            style={{ 
                                width: '100%', 
                                height: '100%', 
                                objectFit: 'cover',
                                display: 'block' 
                            }} 
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Westernwear;
