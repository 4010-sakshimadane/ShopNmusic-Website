import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="footer-back-to-top" onClick={scrollToTop}>
        Back to top
      </div>
      
      <div className="footer-content">
        <div className="footer-section">
          <h3>Get to Know Us</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/press">Press Releases</Link></li>
            <li><Link to="/science">ShopNFood Science</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Connect with Us</h3>
          <ul>
            <li><a href="https://facebook.com">Facebook</a></li>
            <li><a href="https://twitter.com">Twitter</a></li>
            <li><a href="https://instagram.com">Instagram</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Make Money with Us</h3>
          <ul>
            <li><Link to="/sell">Sell on ShopNFood</Link></li>
            <li><Link to="/affiliate">Become an Affiliate</Link></li>
            <li><Link to="/advertise">Advertise Your Products</Link></li>
            <li><Link to="/restaurants">Partner with Restaurants</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Let Us Help You</h3>
          <ul>
            <li><Link to="/account">Your Account</Link></li>
            <li><Link to="/orders">Returns Centre</Link></li>
            <li><Link to="/help">100% Purchase Protection</Link></li>
            <li><Link to="/help">Help</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-separator"></div>

      <div className="footer-bottom">
        <div className="footer-logo">ShopNFood</div>
        <div className="footer-legal">
            <ul>
                <li><Link to="/conditions">Conditions of Use & Sale</Link></li>
                <li><Link to="/privacy">Privacy Notice</Link></li>
                <li><Link to="/ads">Interest-Based Ads</Link></li>
            </ul>
            <p>&copy; 1996-{new Date().getFullYear()}, ShopNFood.com, Inc. or its affiliates</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
