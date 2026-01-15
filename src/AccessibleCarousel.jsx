import React, { useState, useRef, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const AccessibleCarousel = ({ slides, autoPlay = true }) => {
  const sliderRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [liveRegionText, setLiveRegionText] = useState('');

  const handleBeforeChange = (oldIndex, newIndex) => {
    setCurrentSlide(newIndex);
  };

  const handleAfterChange = (index) => {
     
  };

  const togglePlay = () => {
    if (isPlaying) {
      sliderRef.current.slickPause();
    } else {
      sliderRef.current.slickPlay();
    }
    setIsPlaying(!isPlaying);
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: autoPlay,
    autoplaySpeed: 4000,
    arrows: false,
    accessibility: false,
    beforeChange: handleBeforeChange,
    afterChange: handleAfterChange,
    pauseOnHover: true,
    pauseOnFocus: true,
  };

  return (
    <section 
      className="carousel-container" 
      aria-roledescription="carousel" 
      aria-label="Highlighted Features"
      role="region"
    >
      <div className="carousel-controls" aria-label="Carousel Navigation">
        <button 
          className="control-btn prev" 
          onClick={() => sliderRef.current.slickPrev()}
          aria-label="Previous Slide"
        >
          Previous
        </button>
        
        <button 
          className="control-btn play-pause" 
          onClick={togglePlay}
          aria-label={isPlaying ? "Stop slide rotation" : "Start slide rotation"}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <button 
          className="control-btn next" 
          onClick={() => sliderRef.current.slickNext()}
          aria-label="Next Slide"
        >
          Next
        </button>
      </div>

      <div 
        className="carousel-live-region" 
        aria-live={isPlaying ? "off" : "polite"} 
        aria-atomic="true"
        style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)' }}
      >
        {`Slide ${currentSlide + 1} of ${slides.length}`}
      </div>

      <div className="carousel-wrapper">
        <Slider ref={sliderRef} {...settings}>
          {slides.map((slide, index) => {
             const isActive = index === currentSlide;
             return (
              <div 
                key={index} 
                className={`slide-item ${isActive ? 'active' : ''}`}
                role="group" 
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                aria-hidden={!isActive}
              >
                <div className="slide-content">
                  <h2>{slide.title}</h2>
                  <p>{slide.description}</p>
                  <a href="#" tabIndex={isActive ? 0 : -1}>Read more</a>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
};

export default AccessibleCarousel;
