import React, { useState } from 'react';
import './InstructionCarousel.css';

const InstructionCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Camera Angle',
      instruction: 'Position camera at your dog\'s side, perpendicular to the direction of movement',
      emoji: '📹',
      color: '#06b6d4'
    },
    {
      title: 'Distance & Height',
      instruction: 'Stand about 5-10 feet away. Camera should be at hip-level with your dog\'s gait line',
      emoji: '📏',
      color: '#f59e0b'
    },
    {
      title: 'Walking Pattern',
      instruction: 'Let your dog walk naturally for at least 10-15 seconds. Ensure full body is visible',
      emoji: '🚶',
      color: '#10b981'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div className="carousel-container">
      <div className="carousel-slide" style={{ borderTopColor: slide.color }}>
        <div className="slide-emoji">{slide.emoji}</div>
        <div className="slide-content">
          <h3 className="slide-title">Step {currentSlide + 1}: {slide.title}</h3>
          <p className="slide-instruction">{slide.instruction}</p>
        </div>
      </div>

      <div className="carousel-controls">
        <button 
          className="carousel-btn prev-btn" 
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          ← Previous
        </button>

        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button 
          className="carousel-btn next-btn" 
          onClick={nextSlide}
          aria-label="Next slide"
        >
          Next →
        </button>
      </div>

      <div className="carousel-progress">
        <div className="progress-bar" style={{ 
          width: `${((currentSlide + 1) / slides.length) * 100}%`,
          backgroundColor: slide.color
        }} />
      </div>
    </div>
  );
};

export default InstructionCarousel;
