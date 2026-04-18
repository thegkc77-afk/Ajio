import React from 'react';
import menswear from '../assets/menswear_headliner.png';
import womenswear from '../assets/womenswear_headliner.png';

const FashionHeadlinear = () => {
    return (
        <div style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div style={{ borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <img src={menswear} alt="Exclusive Menswear" style={{ width: '100%', display: 'block' }} />
            </div>

            <div style={{ borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <img src={womenswear} alt="Dreamy Womenswear" style={{ width: '100%', display: 'block' }} />
            </div>
        </div>
    );
};

export default FashionHeadlinear;
