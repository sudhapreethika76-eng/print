import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import icon from '../assets/images/icon.jpg';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Contact() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* 3D Futuristic Navbar */}
      <nav className="navbar-3d">
        <div className="navbar-container">
          <Link className="navbar-brand-3d" to="/">
            <div className="logo-3d">
              <img
                src={icon}
                alt="logo"
                className="logo-img"
              />
              <span className="logo-text">3DHUB</span>
            </div>
          </Link>

          <button
            className="navbar-toggle-3d"
            type="button"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
          >
            <span className="toggle-line"></span>
            <span className="toggle-line"></span>
            <span className="toggle-line"></span>
          </button>

          <div className={`navbar-collapse-3d ${isMenuOpen ? 'active' : ''}`} id="mainNavbar">
            <ul className="navbar-nav-3d">
              <li className="nav-item-3d">
                <Link to="/" className="nav-link-3d" onClick={() => setIsMenuOpen(false)}>
                  <span className="nav-text">Home</span>
                  <span className="nav-glow"></span>
                </Link>
              </li>
              <li className="nav-item-3d">
                <Link to="/Services" className="nav-link-3d" onClick={() => setIsMenuOpen(false)}>
                  <span className="nav-text">Services</span>
                  <span className="nav-glow"></span>
                </Link>
              </li>
              <li className="nav-item-3d">
                <Link to="/about" className="nav-link-3d" onClick={() => setIsMenuOpen(false)}>
                  <span className="nav-text">About Us</span>
                  <span className="nav-glow"></span>
                </Link>
              </li>
              <li className="nav-item-3d">
                <Link to="/contact" className="nav-link-3d" onClick={() => setIsMenuOpen(false)}>
                  <span className="nav-text">Contact</span>
                  <span className="nav-glow"></span>
                </Link>
              </li>

              {/* 3D Search Bar */}
              <li className="nav-item-3d nav-search">
                <div className="search-container-3d">
                  <input
                    type="search"
                    className="search-input-3d"
                    placeholder="Search 3D models..."
                    aria-label="Search"
                  />
                  <button type="button" className="search-btn-3d">
                    <span className="search-icon">🔍</span>
                  </button>
                </div>
              </li>

              {/* User Profile Button */}
              <div
                aria-label="User Login Button"
                tabIndex="0"
                role="button"
                className="user-profile"
              >
                <div className="user-profile-inner">
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g data-name="Layer 2" id="Layer_2">
                      <path
                        d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z"
                      />
                    </g>
                  </svg>
                <Link to="/Login">Log In</Link>
                </div>
              </div>







            </ul>
          </div>
        </div>
      </nav>

      
                




      {/* Hero Section */}
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          height: '50vh',
          background:
            'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://via.placeholder.com/1200x600) center/cover no-repeat'
        }}
      >
         <div className="container text-center mt-4">
          <h4 className="simple-animated-title">CONNECT WITH US</h4>
          <p className="services-lead" data-aos="fade-up" data-aos-delay="200">Reach out for quotes, support, or collaboration.</p>
        </div>
      </section>

      {/* Split Contact Section */}
      <section className="py-5">
        <div className="container-fluid">
          <div className="row g-0 min-vh-100">
            
            {/* Left Side - Contact Form */}
            <div className="col-lg-6 d-flex align-items-center justify-content-center p-4">
              <div className="w-100" style={{ maxWidth: '500px' }}>
                <div className="glassmorphism-container" data-aos="fade-right">
                  <h3 className="text-center mb-4 futuristic-title">Get In Touch</h3>
                  <form className="futuristic-form">
                    <div className="form-group-floating mb-4">
                      <input
                        type="text"
                        className="futuristic-input"
                        id="name"
                        required
                      />
                      <label htmlFor="name" className="floating-label">Your Name</label>
                      <div className="input-border-glow"></div>
                    </div>

                    <div className="form-group-floating mb-4">
                      <input
                        type="email"
                        className="futuristic-input"
                        id="email"
                        required
                      />
                      <label htmlFor="email" className="floating-label">Your Email</label>
                      <div className="input-border-glow"></div>
                    </div>

                    <div className="form-group-floating mb-4">
                      <input
                        type="tel"
                        className="futuristic-input"
                        id="phone"
                        required
                      />
                      <label htmlFor="phone" className="floating-label">Phone Number</label>
                      <div className="input-border-glow"></div>
                    </div>

                    <div className="form-group-floating mb-4">
                      <textarea
                        className="futuristic-input futuristic-textarea"
                        id="message"
                        rows="5"
                        required
                      ></textarea>
                      <label htmlFor="message" className="floating-label">Your Message</label>
                      <div className="input-border-glow"></div>
                    </div>

                    <button type="submit" className="futuristic-submit-btn">
                      <span className="btn-text">Send Message</span>
                      <div className="btn-glow"></div>
                      <div className="btn-particles"></div>
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Info */}
            <div className="col-lg-6 d-flex align-items-center justify-content-center p-4">
              <div className="w-100" style={{ maxWidth: '500px' }}>
                <div className="contact-info-section" data-aos="fade-left">
                  <h3 className="futuristic-title mb-5">Contact Information</h3>
                  
                  {/* Contact Items */}
                  <div className="contact-item mb-4">
                    <div className="neon-icon-wrapper mb-3">
                      <div className="neon-icon location-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="contact-content">
                      <h4 className="neon-text">Address</h4>
                      <p className="contact-text">2/342, Valluvar Street, Padi<br />Chennai, Tamil Nadu, India</p>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="neon-icon-wrapper mb-3">
                      <div className="neon-icon phone-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="contact-content">
                      <h4 className="neon-text">Phone</h4>
                      <p className="contact-text">+91 98423 65882<br />+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="neon-icon-wrapper mb-3">
                      <div className="neon-icon email-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="contact-content">
                      <h4 className="neon-text">Email</h4>
                      <p className="contact-text">3dhub@gmail.com<br />support@3dhub.com</p>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="neon-icon-wrapper mb-3">
                      <div className="neon-icon time-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="contact-content">
                      <h4 className="neon-text">Working Hours</h4>
                      <p className="contact-text">Monday - Saturday: 9:00 AM - 7:00 PM<br />Sunday: Closed</p>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="social-links-section mt-5">
                    <h4 className="neon-text mb-4">Follow Us</h4>
                    <div className="neon-social-links">
                      <a href="#" className="neon-social-link" aria-label="Twitter">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </a>
                      <a href="#" className="neon-social-link" aria-label="LinkedIn">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                      <a href="#" className="neon-social-link" aria-label="Instagram">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>












          
      
            
            

      {/* Modern 3D Futuristic Footer */}
      <footer className="footer-3d-modern">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-brand mb-4">
              <div className="footer-logo-3d">
                <img src={icon} alt="3DHUB Logo" className="footer-logo-img" />
                <span className="footer-logo-text neon-text-small">3DHUB</span>
              </div>
              <p className="footer-description">
                Elevating your ideas with state-of-the-art 3D printing technology. Precision, Innovation, and Speed.
              </p>
            </div>

            {/* Quick Links */}
            <div className="footer-links-section mb-4">
              <h4 className="footer-title">Explore</h4>
              <ul className="footer-links">
                <li><Link to="/" className="footer-link-glow">Home</Link></li>
                <li><Link to="/products" className="footer-link-glow">Gallery</Link></li>
                <li><Link to="/about" className="footer-link-glow">About Us</Link></li>
                <li><Link to="/contact" className="footer-link-glow">Services</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-contact-section mb-4">
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-contact-info">
                <li>
                  <span className="contact-icon">📍</span>
                  <span>2/342,Valluvar Street,Padi,Chennai</span>
                </li>
                <li>
                  <span className="contact-icon">📞</span>
                  <span>+91 9842365882</span>
                </li>
                <li>
                  <span className="contact-icon">✉️</span>
                  <span>3dhub@gmail.com</span>
                </li>
              </ul>
            </div>

            {/* Newsletter & Socials */}
            <div className="footer-newsletter-section mb-4">
              <h4 className="footer-title">Stay Updated</h4>
              <form className="newsletter-form-3d" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input-3d"
                  required
                />
                <button type="submit" className="btn-neon-submit">Subscribe</button>
              </form>
              
              <div className="social-icons-3d mt-4">
                <a href="#" className="social-icon-wrapper" aria-label="Twitter" onClick={(e)=>e.preventDefault()}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="social-icon-wrapper" aria-label="LinkedIn" onClick={(e)=>e.preventDefault()}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="social-icon-wrapper" aria-label="Instagram" onClick={(e)=>e.preventDefault()}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
              </div>
            </div>
          </div>
          
          {/* Bottom Copyright */}
          <div className="footer-bottom-3d" style={{ borderTop: 'none', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <p className="footer-copyright" style={{ margin: 0, textAlign: 'center' }}>
              &copy; {new Date().getFullYear()} 3DHUB. All rights reserved. | <a href="#" className="privacy-link" onClick={() => window.scrollTo(0,0)}>Privacy Policy</a>
            </p>
          </div>
        </div>
      </footer>

    </>
  );
}

export default Contact;