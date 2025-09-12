import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'

export const EmblaCarousel = ({ children }) => {
  const [emblaRef] = useEmblaCarousel()

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {children.map((child, index) => (
          <div className="embla__slide" key={index}>
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}
