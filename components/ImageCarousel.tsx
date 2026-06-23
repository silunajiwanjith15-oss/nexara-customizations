'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    {
      src: '/cushion-1.png',
      alt: 'Premium Cushion Design',
    },
    {
      src: '/cushion-2.png',
      alt: 'Comfort Cushion Set',
    },
    {
      src: '/cushion-3.png',
      alt: 'Custom Cushion Works',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <section className="w-full py-8 px-4 md:py-16 md:px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Carousel Container - BIGGER */}
        <div className="relative w-full h-72 sm:h-96 md:h-[550px] lg:h-[650px] rounded-lg overflow-hidden shadow-2xl">
          {/* Images */}
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-contain bg-gray-100"
                priority={index === 0}
              />
            </div>
          ))}

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-3 md:left-6 top-1/2 transform -translate-y-1/2 z-20 bg-black/70 hover:bg-black/90 text-white p-2 md:p-4 rounded-full transition text-lg md:text-2xl"
            aria-label="Previous slide"
          >
            ◀
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-3 md:right-6 top-1/2 transform -translate-y-1/2 z-20 bg-black/70 hover:bg-black/90 text-white p-2 md:p-4 rounded-full transition text-lg md:text-2xl"
            aria-label="Next slide"
          >
            ▶
          </button>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 md:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`rounded-full transition ${
                  index === currentIndex
                    ? 'bg-white w-4 h-4 md:w-5 md:h-5'
                    : 'bg-gray-300 w-2.5 h-2.5 md:w-3 md:h-3'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action Button - ONLY */}
        <div className="mt-10 md:mt-14 text-center">
          <Link
            href="/booking"
            className="inline-block bg-black hover:bg-gray-900 text-white px-8 md:px-10 py-3 md:py-4 rounded-lg font-bold transition text-base md:text-lg shadow-lg hover:shadow-xl"
          >
            📱 Book Your Customization
          </Link>
        </div>
      </div>
    </section>
  );
}