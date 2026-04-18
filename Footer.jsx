import React from 'react';


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h4>Ajio</h4>
          <div className="footer-links">
            <a href="#">Who We Are</a>
            <a href="#">Join Our Team</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">We Respect Your Privacy</a>
            <a href="#">Fees & Payments</a>
            <a href="#">Returns & Refunds Policy</a>
            <a href="#">Promotions Terms & Conditions</a>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Help</h4>
          <div className="footer-links">
            <a href="#">Track Your Order</a>
            <a href="#">Frequently Asked Questions</a>
            <a href="#">Returns</a>
            <a href="#">Cancellations</a>
            <a href="#">Payments</a>
            <a href="#">Customer Care</a>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Shop by</h4>
          <div className="footer-links">
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Kids</a>
            <a href="#">Indie</a>
            <a href="#">Stores</a>
            <a href="#">New Arrivals</a>
            <a href="#">Brand Directory</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon" aria-label="Facebook">
              <span style={{ fontWeight: 'bold' }}>FB</span>
            </a>
            <a href="#" className="social-icon" aria-label="Twitter">
              <span style={{ fontWeight: 'bold' }}>X</span>
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <span style={{ fontWeight: 'bold' }}>IG</span>
            </a>
            <a href="#" className="social-icon" aria-label="Youtube">
              <span style={{ fontWeight: 'bold' }}>YT</span>
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div>© 2026 AJIO clone. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>Payment Methods:</span>
          <strong>VISA</strong>
          <strong>MasterCard</strong>
          <strong>RuPay</strong>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
