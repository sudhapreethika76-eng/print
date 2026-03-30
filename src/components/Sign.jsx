import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import icon from '../assets/images/icon.jpg';
import '../assets/style/style.css';

function Sign() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Signup successful!');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-in-out' });
    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      setMousePosition({ x: x * 15, y: y * 15 });
    };

    const handleMouseLeave = () => setMousePosition({ x: 0, y: 0 });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar-3d">
        <div className="navbar-container">
          <Link className="navbar-brand-3d" to="/">
            <div className="logo-3d">
              <img src={icon} alt="logo" className="logo-img" />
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

              <div className="user-profile">
                <div className="user-profile-inner">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g data-name="Layer 2" id="Layer_2">
                      <path d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z"/>
                    </g>
                  </svg>
                  <Link to="/Login">Log In</Link>
                </div>
              </div>
            </ul>
          </div>
        </div>
      </nav>

      

      {/* Enhanced Signup Form */}
      <section className="py-5" style={{
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a0033 50%, #0f172a 100%)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh'
      }}>
        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="signup-card" ref={cardRef} data-aos="flip-left" data-aos-duration="1000" data-aos-easing="ease-out-cubic" style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '30px',
                padding: '40px 30px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3), 0 0 50px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(255, 255, 255, 0.05)',
                transform: `rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
                transition: 'transform 0.1s ease-out',
                animation: 'floatUpDown 4s ease-in-out infinite',
                position: 'relative',
                zIndex: '10',
                maxWidth: '400px',
                width: '100%',
                margin: '20px auto'
              }}>
                <div style={{
                  content: '',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '100px',
                  height: '100px',
                  transform: 'translate(-50%, -50%)',
                  background: 'linear-gradient(45deg, rgba(0, 255, 255, 0.05), rgba(255, 0, 255, 0.05), rgba(0, 255, 136, 0.05))',
                  borderRadius: '50%',
                  zIndex: '-1',
                  opacity: '0.6'
                }}></div>

                <h3 style={{
                  color: '#ffffff',
                  fontSize: '28px',
                  fontWeight: '700',
                  textAlign: 'center',
                  marginBottom: '30px',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  background: 'linear-gradient(45deg, #00ffff, #ff00ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 30px rgba(0, 255, 255, 0.5)'
                }}>Sign Up 3DHUB</h3>

                <form onSubmit={handleSignup}>
                  <div className="mb-3">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '18px 20px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '15px',
                        color: '#ffffff',
                        fontSize: '16px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#00ffff';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.12)';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '18px 20px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '15px',
                        color: '#ffffff',
                        fontSize: '16px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#00ffff';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.12)';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '18px 20px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '15px',
                        color: '#ffffff',
                        fontSize: '16px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#00ffff';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.12)';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '18px 20px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '15px',
                        color: '#ffffff',
                        fontSize: '16px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#00ffff';
                        e.target.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.12)';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    />
                  </div>

                  <button type="submit" className="btn w-100" style={{
                    width: '100%',
                    padding: '20px',
                    background: 'linear-gradient(45deg, #00ffff, #ff00ff)',
                    border: 'none',
                    borderRadius: '15px',
                    color: '#ffffff',
                    fontSize: '18px',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    marginTop: '30px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 15px 30px rgba(0, 255, 255, 0.4), 0 0 50px rgba(255, 0, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}>
                    Create Account
                  </button>
                </form>

                <p className="mt-3 text-center" style={{
                  textAlign: 'center',
                  marginTop: '25px',
                  color: 'rgba(255, 255, 255, 0.7)'
                }}>
                  Already have an account? <Link to="/login" style={{
                    color: '#00ffff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#ff00ff';
                    e.target.style.textShadow = '0 0 10px rgba(255, 0, 255, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#00ffff';
                    e.target.style.textShadow = 'none';
                  }}>Login</Link>
                </p>

              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes floatUpDown {
            0%, 100% {
              transform: translateY(0) translateZ(50px);
            }
            50% {
              transform: translateY(-10px) translateZ(50px);
            }
          }
        `}</style>
      </section>

      {/* Footer */}
      <footer className="footer-3d-modern">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand mb-4">
              <div className="footer-logo-3d">
                <img src={icon} alt="3DHUB Logo" className="footer-logo-img" />
                <span className="footer-logo-text neon-text-small">3DHUB</span>
              </div>
              <p className="footer-description">
                Elevating your ideas with state-of-the-art 3D printing technology. Precision, Innovation, and Speed.
              </p>
            </div>

            <div className="footer-links-section mb-4">
              <h4 className="footer-title">Explore</h4>
              <ul className="footer-links">
                <li><Link to="/" className="footer-link-glow">Home</Link></li>
                <li><Link to="/products" className="footer-link-glow">Gallery</Link></li>
                <li><Link to="/about" className="footer-link-glow">About Us</Link></li>
                <li><Link to="/contact" className="footer-link-glow">Services</Link></li>
              </ul>
            </div>

            <div className="footer-contact-section mb-4">
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-contact-info">
                <li><span className="contact-icon">📍</span><span>2/342,Valluvar Street,Padi,Chennai</span></li>
                <li><span className="contact-icon">📞</span><span>+91 9842365882</span></li>
                <li><span className="contact-icon">✉️</span><span>3dhub@gmail.com</span></li>
              </ul>
            </div>

            <div className="footer-newsletter-section mb-4">
              <h4 className="footer-title">Stay Updated</h4>
              <form className="newsletter-form-3d" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email" className="newsletter-input-3d" required />
                <button type="submit" className="btn-neon-submit">Subscribe</button>
              </form>
              
              <div className="social-icons-3d mt-4">
                <a href="#" className="social-icon-wrapper" aria-label="Twitter" onClick={(e)=>e.preventDefault()}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon-wrapper" aria-label="LinkedIn" onClick={(e)=>e.preventDefault()}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon-wrapper" aria-label="Instagram" onClick={(e)=>e.preventDefault()}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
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

export default Sign;