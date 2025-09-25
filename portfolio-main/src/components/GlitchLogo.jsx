import React, { useState, useEffect } from 'react';

const GlitchLogo = () => {
  const [glitchActive, setGlitchActive] = useState(false);
  const [displayText, setDisplayText] = useState('TOMISIN2K');

  useEffect(() => {
    // Random glitch effect
    const glitchInterval = setInterval(() => {
      if (Math.random() < 0.3) {
        triggerGlitch();
      }
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  const triggerGlitch = () => {
    setGlitchActive(true);
    
    // First glitch
    setTimeout(() => {
      setDisplayText(generateGlitchText('TOMISIN2K'));
    }, 100);
    
    // Second glitch
    setTimeout(() => {
      setDisplayText(generateGlitchText('TOMISIN2K'));
    }, 200);
    
    // Third glitch
    setTimeout(() => {
      setDisplayText(generateGlitchText('TOMISIN2K'));
    }, 300);
    
    // Return to normal
    setTimeout(() => {
      setDisplayText('TOMISIN2K');
      setGlitchActive(false);
    }, 400);
  };

  const generateGlitchText = (text) => {
    const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?/';
    const textArray = text.split('');
    
    // Change 2-4 random characters
    const numChanges = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < numChanges; i++) {
      const randomIndex = Math.floor(Math.random() * textArray.length);
      const randomChar = chars[Math.floor(Math.random() * chars.length)];
      textArray[randomIndex] = randomChar;
    }
    
    return textArray.join('');
  };

  const logoStyle = {
    fontSize: '30px',
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: '2px',
    fontFamily: '"Orbitron", monospace',
    position: 'relative',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textShadow: glitchActive 
      ? '2px 0 #ff00de, -2px 0 #00ffff' 
      : '0 0 10px rgba(0, 255, 136, 0.3), 0 0 20px rgba(0, 255, 136, 0.2)',
    transform: glitchActive ? 'skew(5deg)' : 'none',
    animation: glitchActive ? 'glitch 0.3s infinite' : 'none'
  };

  const keyframes = `
    @keyframes glitch {
      0% {
        text-shadow: 2px 0 #ff00de, -2px 0 #00ffff;
        transform: skew(5deg);
      }
      33% {
        text-shadow: -2px 0 #ff00de, 2px 0 #00ffff;
        transform: skew(-5deg);
      }
      66% {
        text-shadow: 2px 0 #00ffff, -2px 0 #ff00de;
        transform: skew(3deg);
      }
      100% {
        text-shadow: -2px 0 #00ffff, 2px 0 #ff00de;
        transform: skew(-3deg);
      }
    }

    @keyframes glitch-bg {
      0% {
        background-position: 0 0;
        filter: hue-rotate(0deg);
      }
      10% {
        background-position: 5px 0;
      }
      20% {
        background-position: -5px 0;
      }
      30% {
        background-position: 15px 0;
      }
      40% {
        background-position: -5px 0;
        filter: hue-rotate(90deg);
      }
      50% {
        background-position: -15px 0;
      }
      60% {
        background-position: 5px 0;
        filter: hue-rotate(180deg);
      }
      70% {
        background-position: -5px 0;
      }
      80% {
        background-position: 15px 0;
        filter: hue-rotate(270deg);
      }
      90% {
        background-position: -5px 0;
      }
      100% {
        background-position: 0 0;
        filter: hue-rotate(360deg);
      }
    }

    .glitch-bg::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, #ff00de, #00ffff, #ff00de);
      background-size: 200% 200%;
      z-index: -1;
      opacity: 0;
      transition: opacity 0.3s ease;
      animation: glitch-bg 0.5s infinite;
    }

    .glitch-active .glitch-bg::before {
      opacity: 0.1;
    }

    .logo-container {
      position: relative;
      display: inline-block;
    }

    .logo-glitch {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .glitch-active .logo-glitch {
      opacity: 0.7;
    }

    .glitch-red {
      color: #ff00de;
      clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
      transform: translate(-2px, -1px);
    }

    .glitch-blue {
      color: #00ffff;
      clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
      transform: translate(2px, 1px);
    }
  `;

  return (
    <div 
      className={`logo-container ${glitchActive ? 'glitch-active' : ''}`}
      onMouseEnter={triggerGlitch}
      onClick={triggerGlitch}
      style={{ display: 'inline-block', position: 'relative' }}
    >
      <style>{keyframes}</style>
      <div className="glitch-bg"></div>
      
      {/* Main text */}
      <div style={logoStyle}>
        {displayText}
      </div>
      
      {/* Glitch layers */}
      <div className="logo-glitch" style={{ pointerEvents: 'none' }}>
        <div style={{ ...logoStyle, position: 'absolute', top: 0, left: 0 }} className="glitch-red">
          {displayText}
        </div>
        <div style={{ ...logoStyle, position: 'absolute', top: 0, left: 0 }} className="glitch-blue">
          {displayText}
        </div>
      </div>
    </div>
  );
};

export default GlitchLogo;