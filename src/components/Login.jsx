import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import icon from '../assets/images/icon.jpg';
import '../assets/style/style.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-in-out' });

    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      setMousePosition({ x: x * 3, y: y * 3 });
    };

    const handleMouseLeave = () => setMousePosition({ x: 0, y: 0 });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      console.log('Login attempt:', { email, password });
    }, 2000);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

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

      {/* Login Content */}
      <main className="login-main-content" style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '20px',
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a0033 50%, #0f172a 100%)'
      }}>
        <div className="login-3d-container" style={{
          width: '100%',
          maxWidth: '500px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="background-3d" style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0
          }}>
            <div className="gradient-orb orb-1"></div>
            <div className="gradient-orb orb-2"></div>
            <div className="gradient-orb orb-3"></div>
            <div className="particles-3d">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`particle-3d particle-${i}`}></div>
              ))}
            </div>
          </div>

          <div className="login-3d-wrapper" style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <div 
              ref={cardRef}
              className="login-card-3d"
              style={{
                transform: `perspective(800px) rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg) translateZ(30px)`,
                transition: 'transform 0.15s ease-out',
                width: '100%',
                maxWidth: '400px'
              }}
              data-aos="zoom-in"
              data-aos-duration="1500"
            >
              <div className="glass-card-3d mt-4">
                <div className="card-layer layer-1"></div>
                <div className="card-layer layer-2"></div>
                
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
                }}>Login 3DHUB</h3>

                  <form className="form-3d" onSubmit={handleLogin}>
                    <div className="input-group-3d">
                      <div className="input-wrapper-3d">
                        <input
                          type="email"
                          className="input-3d"
                          placeholder="Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                        <div className="input-border-3d"></div>
                      </div>
                    </div>

                    <div className="input-group-3d">
                      <div className="input-wrapper-3d">
                        <input
                          type="password"
                          className="input-3d"
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                        <div className="input-border-3d"></div>
                      </div>
                    </div>

                    <div className="forgot-3d">
                      <Link to="/forgot-password" className="forgot-link-3d">
                        Forgot Password?
                      </Link>
                    </div>

                    <div className="button-wrapper-3d">
                      <button 
                        type="submit" 
                        className={`login-button-3d btn-sm ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                      >
                        <span className="button-content-3d">
                          {isLoading ? (
                            <div className="loader-3d"></div>
                          ) : (
                            <span className="button-text-3d">LOGIN</span>
                          )}
                        </span>
                        <div className="button-glow-3d"></div>
                        <div className="button-shine-3d"></div>
                      </button>
                    </div>
                  </form>

                  <div className="signup-3d">
                    <p className="signup-text-3d">
                      Don't have an account?{' '}
                       <Link to="/Sign">Sign up</Link>
                    </p>
                  </div>

                  
                </div>
              </div>
            </div>
          </div>
       </main>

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

export default Login;