import React, { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  X,
} from "lucide-react";

// Import your local images
import testimonial1 from "../assets/testimonial1.jpg";
import testimonial2 from "../assets/testimonial2.jpg";
import testimonial3 from "../assets/testimonial3.jpg";
import testimonial4 from "../assets/testimonial4.jpg";
import testimonial5 from "../assets/testimonial5.jpg";

const Testimonial = () => {
  const testimonialImages = [
    testimonial1,
    testimonial2,
    testimonial3,
    testimonial4,
    testimonial5,
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const [isSwiping, setIsSwiping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const audioRef = useRef(null);
  const modalRef = useRef(null);
  const autoSwipeRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration && isFinite(audio.duration)) {
        setAudioProgress((audio.currentTime / audio.duration) * 100);
        setAudioDuration(audio.duration);
      }
    };

    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("loadedmetadata", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("loadedmetadata", updateProgress);
    };
  }, []);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsModalOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Auto-swipe functionality
  useEffect(() => {
    if (!isPaused && !isModalOpen) {
      autoSwipeRef.current = setInterval(() => {
        setSwipeDirection("left");
        setTimeout(() => {
          setCurrentImageIndex((prev) =>
            prev === testimonialImages.length - 1 ? 0 : prev + 1
          );
          setSwipeDirection(null);
        }, 300);
      }, 4000); // Change image every 4 seconds
    }

    return () => {
      if (autoSwipeRef.current) {
        clearInterval(autoSwipeRef.current);
      }
    };
  }, [isPaused, isModalOpen, testimonialImages.length]);

  // Pause auto-swipe on user interaction
  const pauseAutoSwipe = () => {
    setIsPaused(true);
    if (autoSwipeRef.current) {
      clearInterval(autoSwipeRef.current);
    }
    // Resume after 8 seconds of no interaction
    setTimeout(() => {
      setIsPaused(false);
    }, 8000);
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("Audio play failed:", error);
            setIsPlaying(false);
          });
      }
    }
  };

  const nextImage = () => {
    if (isSwiping) return;
    setSwipeDirection("left");
    setTimeout(() => {
      setCurrentImageIndex((prev) =>
        prev === testimonialImages.length - 1 ? 0 : prev + 1
      );
      setSwipeDirection(null);
    }, 300);
  };

  const prevImage = () => {
    if (isSwiping) return;
    setSwipeDirection("right");
    setTimeout(() => {
      setCurrentImageIndex((prev) =>
        prev === 0 ? testimonialImages.length - 1 : prev - 1
      );
      setSwipeDirection(null);
    }, 300);
  };

  const handleTouchStart = (e) => {
    pauseAutoSwipe();
    setIsSwiping(false);
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (!touchStartX.current || !touchStartY.current) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;

    const diffX = Math.abs(currentX - touchStartX.current);
    const diffY = Math.abs(currentY - touchStartY.current);

    // If horizontal movement is greater than vertical, prevent default scrolling
    if (diffX > diffY && diffX > 10) {
      e.preventDefault();
      setIsSwiping(true);
    }
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX.current || !touchStartY.current) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;

    const minSwipeDistance = 50;

    // Only trigger swipe if horizontal movement is significantly greater than vertical
    if (
      Math.abs(deltaX) > Math.abs(deltaY) &&
      Math.abs(deltaX) > minSwipeDistance
    ) {
      if (deltaX > 0) {
        prevImage();
      } else {
        nextImage();
      }
    }

    // Reset touch coordinates
    touchStartX.current = 0;
    touchStartY.current = 0;
    setIsSwiping(false);
  };

  const handleImageClick = (e) => {
    // Don't open modal if user was swiping
    if (!isSwiping) {
      setIsModalOpen(true);
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = (clickX / rect.width) * 100;
    const newTime = (newProgress / 100) * audio.duration;

    audio.currentTime = newTime;
    setAudioProgress(newProgress);
  };

  return (
    <section className="testimonial-section" id="testimonials">
      <div className="testimonial-container">
        {/* Header */}
        <div className="testimonial-header">
          <h2 className="testimonial-title">What My Clients Say</h2>
          <p className="testimonial-subtitle">
            Hear authentic feedback from those who've experienced the
            transformation
          </p>
        </div>

        {/* Audio Player Section */}
        <div className="audio-testimonial-section">
          <div className="audio-header">
            <Volume2 size={20} className="audio-icon" />
            <span className="audio-label">Voice Testimonial</span>
          </div>

          <div className="audio-player">
            <button
              className={`play-button ${isPlaying ? "playing" : ""}`}
              onClick={toggleAudio}
              aria-label={isPlaying ? "Pause audio" : "Play audio"}
            >
              <div className="play-button-inner">
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </div>
            </button>

            <div className="audio-controls">
              <div className="audio-progress-bar" onClick={handleProgressClick}>
                <div
                  className="audio-progress-fill"
                  style={{ width: `${audioProgress}%` }}
                />
                <div
                  className="audio-progress-handle"
                  style={{ left: `${audioProgress}%` }}
                />
              </div>

              <div className="audio-time-display">
                <span className="current-time">
                  {formatTime(audioRef.current?.currentTime || 0)}
                </span>
                <span className="duration">{formatTime(audioDuration)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery Section */}
        <div className="image-gallery-section">
          <div
            className="image-gallery"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="image-container">
              {/* Navigation Arrows - Desktop Only */}
              <button
                className="nav-arrow nav-arrow-left"
                onClick={() => {
                  pauseAutoSwipe();
                  prevImage();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={testimonialImages[currentImageIndex]}
                alt={`Client testimonial ${currentImageIndex + 1}`}
                className={`testimonial-image ${
                  swipeDirection ? `swipe-${swipeDirection}` : ""
                }`}
                onClick={handleImageClick}
                draggable={false}
              />

              <button
                className="nav-arrow nav-arrow-right"
                onClick={() => {
                  pauseAutoSwipe();
                  nextImage();
                }}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Image Navigation Dots */}
            <div className="image-navigation">
              {testimonialImages.map((_, index) => (
                <button
                  key={index}
                  className={`nav-dot ${
                    index === currentImageIndex ? "active" : ""
                  }`}
                  onClick={() => {
                    pauseAutoSwipe();
                    setCurrentImageIndex(index);
                  }}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <div className="image-counter">
              <span className="counter-text">
                {currentImageIndex + 1} of {testimonialImages.length}
              </span>
              {isPaused && (
                <span className="pause-indicator">• Auto-play paused</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal for enlarged image */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" ref={modalRef}>
            <button
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
            <img
              src={testimonialImages[currentImageIndex]}
              alt={`Client testimonial ${currentImageIndex + 1}`}
              className="modal-image"
            />
          </div>
        </div>
      )}

      <audio ref={audioRef} preload="metadata" crossOrigin="anonymous">
        <source src="/abdulah-voice.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <style jsx>{`
        .testimonial-section {
          padding: 5rem 1.5rem;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
          color: white;
          min-height: 100vh;
          display: flex;
          align-items: center;
          font-family: "Orbitron", monospace;
        }

        .testimonial-container {
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
          text-align: center;
        }

        /* Header Styles */
        .testimonial-header {
          margin-bottom: 4rem;
        }

        .testimonial-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(45deg, #ffffff, #00ff88);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .testimonial-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.1rem;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
          font-weight: 300;
        }

        /* Audio Testimonial Section */
        .audio-testimonial-section {
          background: rgba(0, 0, 0, 0.5);
          border-radius: 20px;
          border: 1px solid rgba(0, 255, 136, 0.2);
          backdrop-filter: blur(10px);
          padding: 2rem;
          margin-bottom: 3rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          margin-bottom: 3rem;
        }

        .audio-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          margin-bottom: 1.5rem;
          color: #00ff88;
        }

        .audio-icon {
          opacity: 0.8;
        }

        .audio-label {
          font-size: 1rem;
          font-weight: 500;
        }

        .audio-player {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          width: 100%;
        }

        .play-button {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(45deg, #00ff88, #00cc6a);
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .play-button:hover {
          transform: scale(1.1);
          box-shadow: 0 0 25px rgba(0, 255, 136, 0.6);
        }

        .play-button.playing {
          box-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
          animation: pulse 2s infinite;
        }

        .play-button-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-left: 3px;
        }

        .play-button.playing .play-button-inner {
          padding-left: 0;
        }

        .audio-controls {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .audio-progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          cursor: pointer;
          position: relative;
          transition: all 0.2s ease;
        }

        .audio-progress-bar:hover {
          height: 10px;
        }

        .audio-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #00ff88, #00cc6a);
          border-radius: 4px;
          transition: width 0.1s ease;
          position: relative;
        }

        .audio-progress-handle {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          background: #00ff88;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .audio-progress-bar:hover .audio-progress-handle {
          opacity: 1;
        }

        .audio-time-display {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          font-weight: 300;
        }

        /* Image Gallery Section */
        .image-gallery-section {
          background: rgba(0, 0, 0, 0.5);
          border-radius: 20px;
          border: 1px solid rgba(0, 255, 136, 0.2);
          backdrop-filter: blur(10px);
          padding: 2rem;
        }

        .image-gallery {
          position: relative;
          touch-action: pan-y; /* Allow vertical scrolling but handle horizontal touches */
        }

        .image-container {
          position: relative;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
        }

        /* Navigation Arrows */
        .nav-arrow {
          display: none; /* Hidden by default for mobile-first approach */
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid rgba(0, 255, 136, 0.3);
          background: rgba(0, 0, 0, 0.7);
          color: #00ff88;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          flex-shrink: 0;
        }

        .nav-arrow:hover {
          border-color: #00ff88;
          background: rgba(0, 255, 136, 0.1);
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
        }

        .nav-arrow:active {
          transform: scale(0.95);
        }

        .testimonial-image {
          width: 100%;
          max-width: 400px;
          height: 300px;
          object-fit: cover;
          border-radius: 16px;
          border: 3px solid #00ff88;
          box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);
          transition: all 0.3s ease;
          cursor: pointer;
          user-select: none; /* Prevent text selection */
          -webkit-user-drag: none; /* Prevent dragging on webkit browsers */
          -webkit-touch-callout: none; /* Disable callout on iOS */
          flex-shrink: 0;
        }

        .testimonial-image:hover {
          transform: scale(1.02);
        }

        /* Swipe animation classes */
        .testimonial-image.swipe-left {
          animation: swipeLeft 0.3s ease-out;
        }

        .testimonial-image.swipe-right {
          animation: swipeRight 0.3s ease-out;
        }

        @keyframes swipeLeft {
          0% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateX(-100%) scale(0.8);
            opacity: 0;
          }
          51% {
            transform: translateX(100%) scale(0.8);
            opacity: 0;
          }
          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }

        @keyframes swipeRight {
          0% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateX(100%) scale(0.8);
            opacity: 0;
          }
          51% {
            transform: translateX(-100%) scale(0.8);
            opacity: 0;
          }
          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }

        /* Image Navigation */
        .image-navigation {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .nav-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-dot.active {
          background: #00ff88;
          transform: scale(1.3);
          box-shadow: 0 0 15px rgba(0, 255, 136, 0.5);
        }

        .nav-dot:hover {
          background: rgba(0, 255, 136, 0.7);
          transform: scale(1.1);
        }

        /* Counter */
        .image-counter {
          margin-top: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .counter-text {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
          font-weight: 300;
        }

        .pause-indicator {
          color: rgba(255, 255, 136, 0.8);
          font-size: 0.8rem;
          font-weight: 300;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
        }

        .modal-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
        }

        .modal-close {
          position: absolute;
          top: -40px;
          right: 0;
          background: rgba(0, 0, 0, 0.7);
          border: none;
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 1001;
        }

        .modal-close:hover {
          background: rgba(0, 255, 136, 0.7);
          transform: scale(1.1);
        }

        .modal-image {
          max-width: 100%;
          max-height: 80vh;
          object-fit: contain;
          border-radius: 8px;
          box-shadow: 0 0 40px rgba(0, 255, 136, 0.4);
        }

        /* Animations */
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 30px rgba(0, 255, 136, 0.8);
          }
        }

        /* Desktop Responsive - Show arrows on larger screens */
        @media (min-width: 769px) {
          .nav-arrow {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .image-container {
            max-width: 600px;
            margin: 0 auto 2rem;
          }
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .testimonial-section {
            padding: 3rem 1rem;
          }

          .testimonial-title {
            font-size: 2rem;
          }

          .testimonial-subtitle {
            font-size: 1rem;
          }

          .audio-testimonial-section,
          .image-gallery-section {
            padding: 1.5rem;
          }

          .audio-player {
            gap: 1rem;
          }

          .play-button {
            width: 50px;
            height: 50px;
          }

          .testimonial-image {
            height: 250px;
            max-width: 350px;
          }

          .modal-overlay {
            padding: 1rem;
          }

          .image-container {
            gap: 0;
          }
        }

        @media (max-width: 480px) {
          .audio-testimonial-section,
          .image-gallery-section {
            padding: 1rem;
            margin-bottom: 2rem;
          }

          .testimonial-image {
            height: 200px;
            max-width: 300px;
          }

          .play-button {
            width: 45px;
            height: 45px;
          }

          .testimonial-title {
            font-size: 1.8rem;
            letter-spacing: 1px;
          }

          .audio-time-display {
            font-size: 0.8rem;
          }

          .audio-header {
            margin-bottom: 1rem;
          }

          .audio-label {
            font-size: 0.9rem;
          }

          .image-counter {
            flex-direction: column;
            gap: 0.3rem;
          }

          .pause-indicator {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonial;
