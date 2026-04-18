import React from 'react';
import trend1 from '../assets/trend_1.png';
import trend2 from '../assets/trend_2.png';
import trend3 from '../assets/trend_3.png';
import trend4 from '../assets/trend_4.png';

// Fake API Data returning our sliced images
const topTrendsAPI = [
    { id: 1, img: trend1, title: 'DNMX & Netplay' },
    { id: 2, img: trend2, title: 'Yousta' },
    { id: 3, img: trend3, title: 'Avaasa Fusion' },
    { id: 4, img: trend4, title: 'Azorte' }
];

const TopTrends = () => {
    return (
        <div style={{ padding: '0px 20px 40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
                {topTrendsAPI.map((trend) => (
                    <div 
                        key={trend.id} 
                        className="trend-card" 
                        style={{ 
                            borderRadius: '10px', 
                            overflow: 'hidden', 
                            cursor: 'pointer',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                            transition: 'transform 0.3s ease'
                        }}
                    >
                        <img 
                            src={trend.img} 
                            alt={trend.title} 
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

export default TopTrends;
