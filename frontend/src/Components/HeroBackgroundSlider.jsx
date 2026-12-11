import { useEffect, useState } from 'react'
import './HeroBackgroundSlider.css'
import landsacpeImage from '../../../Ressources/Images/Camping - SliderHero.png'
import lodgeImage from '../../../Ressources/Images/Camping - SliderHero2.jpg'
import bedImage from '../../../Ressources/Images/Camping - SliderHero3.jpg'

const slides = [landsacpeImage, lodgeImage, bedImage]

function HeroBackgroundSlider() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length)
    }, 4000)

    return () => window.clearInterval(timerId)
  }, [activeSlide])

  function showNextSlide() {
    setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length)
  }

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div
          className={`hero-slider__background${index === activeSlide ? ' hero-slider__background--active' : ''}`}
          key={slide}
          style={{ backgroundImage: `url("${slide}")` }}
          aria-hidden="true"
        />
      ))}
      <button
        className="hero-slider__next"
        type="button"
        onClick={showNextSlide}
        aria-label="Image suivante"
      >
        ›
      </button>
      <div className="hero-slider__dots" aria-label="Choisir une image">
        {slides.map((slide, index) => (
          <button
            className="hero-slider__dot"
            key={slide}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Afficher l’image ${index + 1}`}
            aria-pressed={activeSlide === index}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroBackgroundSlider
