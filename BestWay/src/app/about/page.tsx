'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Trophy, Users, Leaf, Lightbulb, Handshake, ChevronRight } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Integrity",
      description: "Transparent operations and ethical business practices."
    },
    {
      icon: Trophy,
      title: "Excellence",
      description: "Striving for superior service quality."
    },
    {
      icon: Users,
      title: "Customer-Centricity",
      description: "Delivering solutions aligned with client needs."
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Committed to eco-friendly practices."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Leveraging technology & Experience to enhance efficiency."
    },
    {
      icon: Handshake,
      title: "Collaboration",
      description: "Building strong relationships with clients and partners."
    }
  ];

  return (
    <div className="bg-white ">
    {/* Hero Section */}
      <section className="relative min-h-[80vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden scroll-m-16" id="about" >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/shipping.jpg"
            alt="BestWay Logistics"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>

        {/* Red Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/40 via-red-600/20 to-transparent z-10"></div>

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center justify-center">
          {/* Logo */}
          {/* <Image src="/logo.png" alt="Logo" width={100} height={100} className='w-42  ' /> */}

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-600 ">
            BestWay
          </h1>

          <h1 className='text-4xl md:text-6xl lg:text-7xl font-bold text-blue-900 mb-6'>GLOBAL LOGISTICS</h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-800 font-medium max-w-3xl mx-auto mb-8">
            Your Trusted Partner in Global Supply Chain Solutions
          </p>

          {/* CTA Button */}
          <Link href="/about#about">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors duration-200">
              <span>Learn More</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Section 1: About Us */}
      <section className="relative min-h-screen flex flex-col md:flex-row">
        {/* Desktop: Left Section - Red Background with Building */}
        <div className="hidden md:flex md:w-1/2 relative bg-red-600 items-center justify-center overflow-hidden">
          {/* Building Image */}
          <div className="relative w-full h-full max-w-3xl z-10">
            <Image
              src="/about-us.jpg"
              alt="Modern office building"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Mobile: Image Background */}
        <div className="md:hidden relative w-full h-[300px]">
          <Image
            src="/about-us.jpg"
            alt="Modern office building"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Section - White Background with Content */}
        <div className="relative md:w-1/2 bg-white flex items-start md:items-center justify-center p-8 md:p-10 lg:p-12">
          {/* Mobile: Red rectangle overlay */}
          <div className="md:hidden absolute top-0 left-0 w-full h-full bg-red-600 z-10"></div>

          <div className="relative z-20 max-w-3xl w-full">
            {/* Logo */}
            <div className="mb-8 md:mb-8 flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 transform -rotate-45"></div>
              <div className="w-6 h-6 bg-blue-900 transform -rotate-45 -ml-3"></div>
            </div>

            {/* Red Accent Line */}
            <div className="w-16 h-0.5 bg-white md:bg-red-600 mb-6"></div>

            {/* Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-white md:text-blue-900 mb-6 md:mb-8">
              About BESTWAY GLOBAL LOGISTICS
            </h1>

            {/* Text Content */}
            <p className="text-base md:text-lg text-white md:text-gray-700 leading-relaxed mb-8 md:mb-12">
              We are a leading logistics company offering efficient, reliable supply chain solutions, specializing in freight, warehousing, and delivery to ensure seamless global operations with one-stop logistics service solutions.
            </p>

            {/* Ship Image */}
            <div className="relative w-full h-64 md:h-96 bg-white  overflow-hidden shadow-xl mt-8 md:mt-16">
              <Image
                src="/logo.png"
                alt="Cargo ship"
                fill
                className="object-cover mt-6 ml-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Vision & Mission */}
      <section id="vision-mission" className="relative flex flex-col lg:flex-row min-h-screen scroll-m-16">
        {/* Desktop: Left Side - White Background with Text Content */}
        <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center p-8 md:p-10 lg:p-12">
          <div className="max-w-3xl w-full">
            {/* Logo */}
            <div className="mb-8 md:mb-8 flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 transform -rotate-45"></div>
              <div className="w-6 h-6 bg-blue-900 transform -rotate-45 -ml-3"></div>
            </div>

            {/* Red Accent Line */}
            <div className="w-16 h-0.5 bg-red-600 mb-6"></div>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-blue-900 mb-8 md:mb-12">
              Vision & Mission
            </h1>

            {/* Vision Section */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-900/10 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-6 h-6 text-blue-900" />
                </div>
                <h2 className="text-2xl font-bold text-black">Vision</h2>
              </div>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                To be the most trusted and innovative logistics partner, revolutionizing supply chain solutions globally.
              </p>
            </div>

            {/* Mission Section */}
            <div className="mb-8 md:mb-12">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-900/10 flex items-center justify-center shrink-0">
                  <Trophy className="w-6 h-6 text-blue-900" />
                </div>
                <h2 className="text-2xl font-bold text-black">Mission</h2>
              </div>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                To deliver seamless and cost-effective logistics services, ensuring timely and secure movement of goods while fostering strong client partnerships.
              </p>
            </div>

            {/* CTA Button */}
            <Link href="/solution-offered">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors duration-200">
                <span>Solutions We Offer</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </Link>

          </div>
        </div>

        {/* Mobile: Image Background */}
        <div className="lg:hidden relative w-full h-[300px]">
          <Image
            src="/warehouse.jpg"
            alt="Background"
            fill
            className="object-cover"
          />
          <Image
            src="/shipping.jpg"
            alt="Strategic partnerships"
            fill
            className="object-cover"
          />
        </div>

        {/* Mobile: Content with overlay */}
        <div className="lg:hidden relative bg-white flex items-center justify-center p-8 md:p-10">
          {/* Mobile: Red rectangle overlay */}
          <div className="absolute top-0 left-0 w-full h-full bg-red-600/95 z-10"></div>

          <div className="relative z-20 max-w-3xl w-full">
            {/* Logo */}
            <div className="mb-8 flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 transform -rotate-45"></div>
              <div className="w-6 h-6 bg-blue-900 transform -rotate-45 -ml-3"></div>
            </div>

            {/* Red Accent Line */}
            <div className="w-16 h-0.5 bg-white md:bg-red-600 mb-6"></div>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 md:mb-8">
              Vision & Mission
            </h1>

            {/* Vision Section */}
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">Vision</h2>
              </div>
              <p className="text-white/95 text-base leading-relaxed">
                To be the most trusted and innovative logistics partner, revolutionizing supply chain solutions globally.
              </p>
            </div>

            {/* Mission Section */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">Mission</h2>
              </div>
              <p className="text-white/95 text-base leading-relaxed mb-6">
                To deliver seamless and cost-effective logistics services, ensuring timely and secure movement of goods while fostering strong client partnerships.
              </p>
            </div>

            {/* CTA Button */}
            <Link href="/solution-offered">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 text-white font-semibold hover:bg-blue-800 transition-colors duration-200">
                <span>Solutions We Offer</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>

        {/* Right Side - Red Background with Stacked Images */}
        <div className="hidden lg:flex lg:w-1/2 bg-red-600 items-center justify-center p-8 md:p-10 lg:p-12">
          <div className="max-w-3xl w-full space-y-6">
            <div className="relative w-full h-64 overflow-hidden shadow-xl">
              <Image
                src="/warehouse.jpg"
                alt="Logistics hub and port operations"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-full h-64 overflow-hidden shadow-xl">
              <Image
                src="/shipping.jpg"
                alt="Strategic partnerships"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Values */}
      <section id="values" className="relative min-h-screen flex flex-col md:flex-row scroll-m-16">
        {/* Desktop: Left Side - Red Background with Image */}
        <div className="hidden md:flex md:w-1/2 relative bg-red-600 items-center justify-center overflow-hidden">
          {/* Image */}
          <div className="relative w-full h-full max-w-3xl z-10">
            <Image
              src="/office.jpg"
              alt="Team collaboration"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Mobile: Image Background */}
        <div className="md:hidden relative w-full h-[300px]">
          <Image
            src="/office.jpg"
            alt="Team collaboration"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Side - White Background with Content */}
        <div className="relative md:w-1/2 bg-white flex items-center justify-center p-8 md:p-10 lg:p-12">
          {/* Mobile: Red rectangle overlay */}
          <div className="md:hidden absolute top-0 left-0 w-full h-full bg-red-600 z-10"></div>

          <div className="relative z-20 max-w-3xl w-full">
            {/* Logo */}
            <div className="mb-8 md:mb-8 flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 transform -rotate-45"></div>
              <div className="w-6 h-6 bg-blue-900 transform -rotate-45 -ml-3"></div>
            </div>
            <div className="w-16 h-0.5 bg-white md:bg-red-600 mb-6"></div>
            <h1 className="text-3xl md:text-5xl font-bold text-white md:text-blue-900 mb-6 md:mb-8">
              Our Values
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div key={index}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 md:bg-blue-900/10  flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-white md:text-blue-900" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white md:text-gray-900">
                        {value.title}
                      </h3>
                    </div>
                    <p className="text-white/90 md:text-gray-700 text-sm md:text-base leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <Link href="/coperate-network">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 md:bg-red-600 text-white font-semibold hover:bg-blue-800 md:hover:bg-red-700 transition-colors duration-200 mt-8">
                <span>Corporate Network</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Our Leadership */}
      <section id="leadership" className="bg-white py-10 md:py-16 scroll-m-16">
        <div className="max-w-7xl mx-auto px-8 lg:px-8 flex flex-col items-center justify-center ">
          {/* Logo */}
          <div className="mb-8 md:mb-8 flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 transform -rotate-45"></div>
            <div className="w-6 h-6 bg-blue-900 transform -rotate-45 -ml-3"></div>
          </div>

          {/* Red Accent Line */}
          <div className="w-16 h-0.5 bg-red-600 mb-6"></div>
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-blue-900 mb-3 md:mb-4">
              Our Leadership
            </h1>
          </div>
          <div className="grid grid-cols-2  lg:grid-cols-4 gap-4 md:gap-10 lg:gap-12 justify-items-center">
            <div className="justify-center items-center text-center w-full max-w-[280px]  shadow-lg p-6 ">
              <div className="w-28 h-28 md:w-32 md:h-32 mt-5 rounded-full mx-auto mb-4 flex items-center justify-center">
                <img src="/sokhaphirum.jpg" alt="Sokhaphirum - Co-Founder and Chairman" className="w-full h-full object-cover rounded-full shadow-2xl" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">MR. SOKHA PHIRUM</h3>
              <p className="text-blue-900 font-medium mb-2 text-sm md:text-base">Co-Founder and Chairman</p>
            </div>
            <div className="justify-center items-center text-center w-full max-w-[280px]  shadow-lg p-6">
              <div className="w-28 h-28 md:w-32 md:h-32 mt-5 rounded-full mx-auto mb-4 flex items-center justify-center">
                <img src="/phirun.jpg" alt="Phirun - Co-Founder and CEO" className="w-full h-full object-cover rounded-full shadow-2xl" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">MR. PHIRUN</h3>
              <p className="text-blue-900 font-medium mb-2 text-sm md:text-base">Co-Founder and CEO</p>
            </div>
            <div className="justify-center items-center text-center w-full max-w-[280px]  shadow-lg p-6">
              <div className="w-28 h-28 md:w-32 md:h-32 mt-5 rounded-full mx-auto mb-4 flex items-center justify-center">
                <img src="/admond.jpg" alt="Edmond - Sales Project Manager" className="w-full h-full object-cover rounded-full shadow-2xl" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">MR. EDMOND</h3>
              <p className="text-blue-900 font-medium mb-2 text-sm md:text-base">Sales Project Manager</p>
            </div>
            <div className="justify-center items-center text-center w-full max-w-[280px]  shadow-lg p-6">
              <div className="w-28 h-28 md:w-32 md:h-32 mt-5 rounded-full mx-auto mb-4 flex items-center justify-center">
                <img src="/kevin.jpg" alt="Kevin - Operations Manager" className="w-full h-full object-cover rounded-full shadow-2xl" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">MR. KEVIN </h3>
              <p className="text-blue-900 font-medium mb-2 text-sm md:text-base">Operations Manager</p>
            </div>
          </div>
          <Link href="/contact-us" className='mt-12'>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors duration-200">
              <span>Contact Us</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
