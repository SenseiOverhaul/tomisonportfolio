import React from 'react';
import { Instagram, Twitter, Send } from 'lucide-react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#000000',
    padding: '40px 20px 30px 20px',
    position: 'relative',
    overflow: 'hidden',
  };

  const containerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  };

  const titleStyle = {
    fontSize: 'clamp(18px, 3vw, 24px)',
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: '1px',
    lineHeight: '1.3',
    marginBottom: '12px',
    textTransform: 'uppercase',
    textAlign: 'center',
    background: 'linear-gradient(45deg, #ffffff, #00ff88)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontFamily: '"Orbitron", monospace',
  };

  const subtitleStyle = {
    fontSize: 'clamp(12px, 1.5vw, 14px)',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto 25px auto',
    lineHeight: '1.5',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '0.3px',
  };

  const socialContainerStyle = {
    display: 'flex',
    gap: '20px',
    marginBottom: '25px',
  };

  const iconStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0, 255, 136, 0.08)',
    border: '1px solid rgba(0, 255, 136, 0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  };

  const copyrightStyle = {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.4)',
    textAlign: 'center',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '0.3px',
    marginTop: '15px',
  };

  const floatingElementsStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
    opacity: 0.15,
  };

  const floatingElement = (delay, size = 8, position) => ({
    position: 'absolute',
    color: 'rgba(0, 255, 136, 0.2)',
    animation: `floatSlow 10s ease-in-out infinite ${delay}s`,
    fontSize: `${size}px`,
    ...position,
  });

  const keyframes = `
    @keyframes floatSlow {
      0%, 100% { 
        transform: translateY(0) rotate(0deg);
        opacity: 0.15;
      }
      50% { 
        transform: translateY(-3px) rotate(1deg);
        opacity: 0.25;
      }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <footer style={footerStyle}>
        <div style={containerStyle}>
          <div style={floatingElementsStyle}>
            <Send style={floatingElement(0, 10, {top: '15%', left: '20%'})} />
            <Instagram style={floatingElement(3, 12, {top: '25%', right: '25%'})} />
            <Twitter style={floatingElement(6, 8, {bottom: '20%', left: '30%'})} />
            <Send style={floatingElement(2, 9, {bottom: '15%', right: '20%'})} />
          </div>

          <h3 style={titleStyle}>Let's Connect</h3>
          <p style={subtitleStyle}>
            Follow me on social media to stay updated with my latest projects and creative work.
          </p>

          <div style={socialContainerStyle}>
            <a 
              href="https://instagram.com/tomisin2k" 
              target="_blank" 
              rel="noopener noreferrer"
              style={iconStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 255, 136, 0.15)';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 3px 10px rgba(0, 255, 136, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 255, 136, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Instagram size={20} color="#00ff88" />
            </a>
            <a 
              href="https://twitter.com/tomisin2k" 
              target="_blank" 
              rel="noopener noreferrer"
              style={iconStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 255, 136, 0.15)';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 3px 10px rgba(0, 255, 136, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 255, 136, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Twitter size={20} color="#00ff88" />
            </a>
            <a 
              href="https://t.me/tomisin2k" 
              target="_blank" 
              rel="noopener noreferrer"
              style={iconStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 255, 136, 0.15)';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 3px 10px rgba(0, 255, 136, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 255, 136, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Send size={20} color="#00ff88" />
            </a>
          </div>

          <p style={copyrightStyle}>
            © {new Date().getFullYear()} Tomisin Awoniyi. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;