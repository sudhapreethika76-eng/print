import React, { useState, useEffect } from 'react';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide preloader after 5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (onComplete) onComplete();
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [onComplete]);

  if (!isLoading) return null;

  return (
    <div className="preloader-container">
      <div className="preloader-content">
        {/* 3D Rotating Cube */}
        <div className="prism-container">
          <div className="prism">
            <div className="prism-face prism-front"></div>
            <div className="prism-face prism-back"></div>
            <div className="prism-face prism-left"></div>
            <div className="prism-face prism-right"></div>
            <div className="prism-face prism-top"></div>
            <div className="prism-face prism-bottom"></div>
          </div>
        </div>

        {/* 3D Icon */}
        <div className="icon-3d">
          <span className="icon-3d-text">3D</span>
          <span className="icon-3d-text-alt">HUB</span>
        </div>

        {/* Floating Particles */}
        <div className="particles">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
          <div className="particle particle-5"></div>
          <div className="particle particle-6"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
