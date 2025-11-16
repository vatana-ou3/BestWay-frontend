'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SolutionOfferedPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const images = [
    { src: '/warehouse.jpg', alt: 'Industrial warehouse' },
    { src: '/office.jpg', alt: 'Government facility entrance' },
    { src: '/container.jpg', alt: 'Cargo container and worker' },
    { src: '/shipping.jpg', alt: 'Shipping operations' },
  ];

  // Autoplay functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % images.length);
    }, 2000); // Change slide every 2 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      // Swipe left
      setActiveSlide((prev) => (prev + 1) % images.length);
    }

    if (touchStart - touchEnd < -75) {
      // Swipe right
      setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/warehouse.jpg"
            alt="BestWay Logistics"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>

        {/* Red Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/40 via-red-600/20 to-transparent z-10"></div>

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          {/* Logo */}
          <div className="mb-8 flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-red-500 transform -rotate-45"></div>
            <div className="w-8 h-8 bg-blue-900 transform -rotate-45 -ml-4"></div>
          </div>

          {/* Red Accent Line */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-0.5 w-20 bg-red-600"></div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
            Manufacturing & Factory One Stop Service Solutions
          </h1>

          {/* CTA Button */}
          <Link href="#services">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors duration-200">
              <span>Learn More</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative min-h-screen flex flex-col lg:flex-row scroll-m-16">
        {/* Desktop: Left Side - Red Background with Images */}
        <div className="hidden lg:flex lg:w-1/2 bg-red-600 items-center justify-center p-8 md:p-10 lg:p-12">
          <div className="max-w-3xl w-full">
            <div className="grid grid-cols-2 gap-6">
              {/* Top Left - Warehouse */}
              <div className="relative h-56 overflow-hidden shadow-xl">
                <Image
                  src="/warehouse.jpg"
                  alt="Industrial warehouse"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Top Right - Office */}
              <div className="relative h-56 overflow-hidden shadow-xl">
                <Image
                  src="/office.jpg"
                  alt="Government facility entrance"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Bottom Left - Container */}
              <div className="relative h-56 overflow-hidden shadow-xl">
                <Image
                  src="/container.jpg"
                  alt="Cargo container and worker"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Bottom Right - Shipping */}
              <div className="relative h-56 overflow-hidden shadow-xl">
                <Image
                  src="/shipping.jpg"
                  alt="Land development or assessment"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Image Carousel */}
        <div className="lg:hidden relative w-full h-[300px]">
          {/* Carousel Container */}
          <div
            className="relative w-full h-full overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Images */}
            {images.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${index === activeSlide ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}

            {/* Navigation Dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2 h-2 transition-all duration-300 ${index === activeSlide
                    ? 'bg-red-600 w-8'
                    : 'bg-white/50 hover:bg-white/75'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - White Background with Content */}
        <div className="relative lg:w-1/2 bg-white flex items-center justify-center p-8 md:p-10 lg:p-12">
          {/* Mobile: Red rectangle overlay */}
          <div className="lg:hidden absolute top-0 left-0 w-full h-full bg-red-600 z-10"></div>

          <div className="relative z-20 max-w-3xl w-full">
            {/* Logo */}
            <div className="mb-8 md:mb-8 flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 transform -rotate-45"></div>
              <div className="w-6 h-6 bg-blue-900 transform -rotate-45 -ml-3"></div>
            </div>

            {/* Red Accent Line */}
            <div className="w-16 h-0.5 bg-white lg:bg-red-600 mb-6"></div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-bold text-white lg:text-blue-900 mb-8 md:mb-10">
              Our Services
            </h1>

            {/* Services List */}
            <div className="space-y-8">
              {/* Service 1 */}
              <div className="flex gap-4 md:gap-6">
                <div className="shrink-0">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 lg:bg-red-600 flex items-center justify-center">
                    <span className="text-white text-lg md:text-xl font-bold">01</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white lg:text-gray-900 mb-2">
                    Freight Forwarding & Customs Clearance
                  </h3>
                  <p className="text-white/90 lg:text-gray-600 text-sm md:text-base leading-relaxed">
                    Optimizing logistics and supply chain efficiency with state-of-the-art facilities, experiences and network connections.
                  </p>
                </div>
              </div>

              {/* Service 2 */}
              <div className="flex gap-4 md:gap-6">
                <div className="shrink-0">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 lg:bg-blue-900 flex items-center justify-center">
                    <span className="text-white text-lg md:text-xl font-bold">02</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white lg:text-gray-900 mb-2">
                    CDC Duty-Free Registration
                  </h3>
                  <p className="text-white/90 lg:text-gray-600 text-sm md:text-base leading-relaxed">
                    One Stop Service for Business Registration and facilities support to reduce environmental impact and operational costs for factory or manufacturing set up
                  </p>
                </div>
              </div>

              {/* Service 3 */}
              <div className="flex gap-4 md:gap-6">
                <div className="shrink-0">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 lg:bg-red-600 flex items-center justify-center">
                    <span className="text-white text-lg md:text-xl font-bold">03</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white lg:text-gray-900 mb-2">
                    Industrial Real Estate
                  </h3>
                  <p className="text-white/90 lg:text-gray-600 text-sm md:text-base leading-relaxed">
                    Enabling flexible logistics solutions to support buying or renting Land and buying, renting or building factories or manufacture
                  </p>
                </div>
              </div>

              {/* Service 4 */}
              <div className="flex gap-4 md:gap-6">
                <div className="shrink-0">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 lg:bg-blue-900 flex items-center justify-center">
                    <span className="text-white text-lg md:text-xl font-bold">04</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white lg:text-gray-900 mb-2">
                    Handling Government Department
                  </h3>
                  <p className="text-white/90 lg:text-gray-600 text-sm md:text-base leading-relaxed">
                    Providing facilities that support all licence related to all government department services included MOC, Monthly Tax Declaration, Import/Export Licence etc.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Link href="/reference-cargo">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 lg:bg-red-600 text-white font-semibold hover:bg-blue-800 lg:hover:bg-red-700 transition-colors duration-200 mt-8">
                <span>View Reference Cargo</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
