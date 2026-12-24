import { Link } from 'react-router-dom';
import { FiPhone, FiMapPin, FiMail, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo-title">AL RASHEED</div>
            <div className="footer-logo-sub">- Pure Herbs -</div>
            <p className="footer-desc">
              Your trusted source for 100% pure, organic herbs and natural remedies. 
              Bringing the wisdom of nature to your doorstep since 2010.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" className="footer-social" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className="footer-social" aria-label="Twitter"><FiTwitter /></a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=essential-oils">Essential Oils</Link></li>
              <li><Link to="/shop?category=herbal-powders">Herbal Powders</Link></li>
              <li><Link to="/shop?category=seeds-spices">Seeds &amp; Spices</Link></li>
              <li><Link to="/shop?category=organic-honey">Organic Honey</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact Info</h4>
            <div className="footer-contact-item">
              <FiPhone className="footer-contact-icon" />
              <span>+92-300-0000000</span>
            </div>
            <div className="footer-contact-item">
              <FiMapPin className="footer-contact-icon" />
              <span>2223 Sample Address,<br />Pakistani Fatown</span>
            </div>
            <div className="footer-contact-item">
              <FiMail className="footer-contact-icon" />
              <span>info@alrasheedherbals.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-text">
          &copy; {new Date().getFullYear()} Al Rasheed Pure Herbs. All rights reserved. | Made with 💚 in Pakistan
        </div>
      </div>
    </footer>
  );
}
