import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Preloader from './Preloader';

import icon from '../assets/images/icon.jpg';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.navbar-3d')) {
        setIsMenuOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  return (
    <>
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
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
              <li className="nav-item-3d">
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
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Clean Hero Section */}
      <section className="hero-clean" id="home">
        {/* Background */}
        <div className="hero-background-clean">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
        </div>

        <div className="hero-container-clean">
          {/* Left Side - Text Content */}
          <div className="hero-text-clean mt-5">
            <h1 className="hero-title-clean">
              <span className="title-line">SHAPE THE</span>
              <span className="title-line title-gradient">FUTURE IN 3D</span>
            </h1>
            
            <p className="hero-subtitle-clean">
              Custom 3D printing, rapid prototyping, and high-precision models for innovators who dare to dream.
            </p>
            
            <div className="hero-buttons-clean">
              <Link to="/contact" className="btn-clean btn-primary">
                Start Creating
              </Link>
              
              <Link to="/products" className="btn-clean btn-secondary">
                Explore Gallery
              </Link>
            </div>
          </div>
          
          {/* Right Side - Modern 3D Glassmorphism Cube */}
          <div className="modern-cube-container">
            <div className="cube-scene">
              <div className="cube-3d">
                {/* Front Face - 3D Model */}
                <div className="cube-face face-front">
                  <div className="glass-effect">
                    <div className="face-content">
                      <div className="tech-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                          <path d="M2 17L12 22L22 17"/>
                          <path d="M2 12L12 17L22 12"/>
                        </svg>
                      </div>
                      <h3 className="face-title">3D MODEL</h3>
                      <div className="neon-line"></div>
                    </div>
                  </div>
                </div>
                
                {/* Back Face - Print */}
                <div className="cube-face face-back">
                  <div className="glass-effect">
                    <div className="face-content">
                      <div className="tech-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M9 12L12 15L15 12M12 15V3M12 15L9 18M12 15L15 18"/>
                          <circle cx="12" cy="9" r="3"/>
                        </svg>
                      </div>
                      <h3 className="face-title">PRINT</h3>
                      <div className="neon-line"></div>
                    </div>
                  </div>
                </div>
                
                {/* Right Face - Create */}
                <div className="cube-face face-right">
                  <div className="glass-effect">
                    <div className="face-content">
                      <div className="tech-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                          <path d="M2 17L12 22L22 17"/>
                          <path d="M2 12L12 17L22 12"/>
                        </svg>
                      </div>
                      <h3 className="face-title">CREATE</h3>
                      <div className="neon-line"></div>
                    </div>
                  </div>
                </div>
                
                {/* Left Face - Innovation */}
                <div className="cube-face face-left">
                  <div className="glass-effect">
                    <div className="face-content">
                      <div className="tech-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"/>
                        </svg>
                      </div>
                      <h3 className="face-title">INNOVATE</h3>
                      <div className="neon-line"></div>
                    </div>
                  </div>
                </div>
                
                {/* Top Face - Technology */}
                <div className="cube-face face-top">
                  <div className="glass-effect">
                    <div className="face-content">
                      <div className="tech-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="2" y="9" width="20" height="12" rx="2"/>
                          <path d="M9 22V18M15 22V18M9 6V2M15 6V2"/>
                        </svg>
                      </div>
                      <h3 className="face-title">TECH</h3>
                      <div className="neon-line"></div>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Face - Precision */}
                <div className="cube-face face-bottom">
                  <div className="glass-effect">
                    <div className="face-content">
                      <div className="tech-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M3 3H21V21H3V3Z"/>
                          <path d="M3 9H21M9 3V21M15 3V21"/>
                        </svg>
                      </div>
                      <h3 className="face-title">PRECISION</h3>
                      <div className="neon-line"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Ambient Lighting Effects */}
            <div className="ambient-lights">
              <div className="light-orb orb-cyan"></div>
              <div className="light-orb orb-purple"></div>
              <div className="light-orb orb-blue"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section py-5">
        <div className="container">
          <div className="services-header">
            <h2 className="services-title">Our Premium Services</h2>
            <p className="services-subtitle">Discover our comprehensive 3D printing solutions</p>
          </div>
          <div className="services-grid">
            <div className="service-card glass-card">
              <div className="service-icon">
                <span className="icon-3d">🖨️</span>
              </div>
              <h3 className="service-title">3D Printing</h3>
              <p className="service-description">
                High-precision 3D printing services with advanced materials and cutting-edge technology for rapid prototyping and production.
              </p>
              <div className="service-features">
                <span className="feature-tag">Fast Turnaround</span>
                <span className="feature-tag">High Quality</span>
              </div>
            </div>

            <div className="service-card glass-card">
              <div className="service-icon">
                <span className="icon-design">🎨</span>
              </div>
              <h3 className="service-title">Custom Design</h3>
              <p className="service-description">
                Professional 3D modeling and design services tailored to your specific requirements and creative vision.
              </p>
              <div className="service-features">
                <span className="feature-tag">Expert Designers</span>
                <span className="feature-tag">Custom Solutions</span>
              </div>
            </div>

            <div className="service-card glass-card">
              <div className="service-icon">
                <span className="icon-prototype">⚡</span>
              </div>
              <h3 className="service-title">Prototyping</h3>
              <p className="service-description">
                Rapid prototyping solutions to test and validate your designs before moving to full-scale production.
              </p>
              <div className="service-features">
                <span className="feature-tag">Quick Iteration</span>
                <span className="feature-tag">Cost Effective</span>
              </div>
            </div>

          
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works py-5">
        <div className="container">
          <div className="section-header text-center" data-aos="flip-down" data-aos-duration="1200">
            <h2 className="section-title neon-text">How It Works</h2>
            <p className="section-subtitle">Your journey from idea to reality in 4 simple steps</p>
          </div>
          <div className="steps-container">
            <div className="step-card glass-card" data-aos="flip-left" data-aos-delay="100">
              <div className="step-number">1</div>
              <div className="step-icon">💡</div>
              <h3 className="step-title">Submit Your Design</h3>
              <p className="step-description">Upload your 3D model or describe your idea to our expert team</p>
            </div>
            <div className="step-connector" data-aos="zoom-in" data-aos-delay="200"></div>
            <div className="step-card glass-card" data-aos="flip-right" data-aos-delay="300">
              <div className="step-number">2</div>
              <div className="step-icon">⚙️</div>
              <h3 className="step-title">Review & Optimize</h3>
              <p className="step-description">We analyze and optimize your design for the best printing results</p>
            </div>
            <div className="step-connector" data-aos="zoom-in" data-aos-delay="400"></div>
            <div className="step-card glass-card" data-aos="flip-left" data-aos-delay="500">
              <div className="step-number">3</div>
              <div className="step-icon">🖨️</div>
              <h3 className="step-title">Precision Printing</h3>
              <p className="step-description">Your design comes to life using advanced 3D printing technology</p>
            </div>
            <div className="step-connector" data-aos="zoom-in" data-aos-delay="600"></div>
            <div className="step-card glass-card" data-aos="flip-right" data-aos-delay="700">
              <div className="step-number">4</div>
              <div className="step-icon">📦</div>
              <h3 className="step-title">Fast Delivery</h3>
              <p className="step-description">Receive your finished product with quality assurance guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us py-5">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title neon-text">Why Choose <span className="highlight-3dhub">3DHUB</span></h2>
            <p className="section-subtitle">Experience the difference with industry-leading expertise</p>
          </div>
          <div className="features-grid">
            
            <div className="feature-card glass-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">⚡</span>
              </div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-description">Rapid turnaround times without compromising on quality standards</p>
              <div className="feature-stats">
                <span className="stat-value">24H</span>
                <span className="stat-label">Average Delivery</span>
              </div>
            </div>
            <div className="feature-card glass-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">🔬</span>
              </div>
              <h3 className="feature-title">Advanced Materials</h3>
              <p className="feature-description">Wide range of premium materials for every application and need</p>
              <div className="feature-stats">
                <span className="stat-value">50+</span>
                <span className="stat-label">Material Options</span>
              </div>
            </div>
            
            <div className="feature-card glass-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">💰</span>
              </div>
              <h3 className="feature-title">Competitive Pricing</h3>
              <p className="feature-description">Transparent pricing with no hidden fees and excellent value</p>
              <div className="feature-stats">
                <span className="stat-value">30%</span>
                <span className="stat-label">Cost Savings</span>
              </div>
            </div>
            <div className="feature-card glass-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">🌍</span>
              </div>
              <h3 className="feature-title">Eco-Friendly</h3>
              <p className="feature-description">Sustainable practices with recyclable materials and minimal waste</p>
              <div className="feature-stats">
                <span className="stat-value">100%</span>
                <span className="stat-label">Sustainable</span>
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

export default Home;