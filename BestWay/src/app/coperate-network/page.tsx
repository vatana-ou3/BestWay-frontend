'use client';

import Image from 'next/image';

export default function CorporateNetwork() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/office.jpg"
            alt="BestWay Corporate Network"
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
            Collaborate Network & Partner
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-800 font-medium max-w-3xl mx-auto">
            Building Strong Partnerships for Global Logistics Excellence
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Top Left - Warehouse Image */}
              <div className="relative h-80 bg-gray-200   shadow-lg overflow-hidden">
                <Image
                  src="/warehouse.jpg"
                  alt="Warehouse workers with white boxes"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Network Engagement Card */}
              <div className="bg-gray-100   shadow-lg ">
                <div className="text-center">
                  <div className="w-16 h-16 bg-grey-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <img src="/colab-logo.jpg" alt="Network Engagement" className="w-8 h-8 object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Network Engagement</h3>
                  <p className="text-gray-600 text-[14px]">
                    With best logistics and operations services, we always provide adding value more than logistics service.
                  </p>
                </div>
              </div>
              {/* Bottom Left - Corporate Event Image */}
              <div className="relative h-80 bg-gray-200  shadow-lg overflow-hidden">
                <Image
                  src="/huawei.jpg"
                  alt="Corporate partnership event with Huawei"
                  fill
                  className="object-cover"
                  unoptimized // Added for debugging: If the image still doesn't appear, the issue is likely with the `src` path or the image file itself. If it appears with `unoptimized`, check your `next.config.js` image configuration.
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent">
                  <div className="p-6 text-white">
                    <p className="text-sm font-semibold">Huawei Warmly Welcomes Distinguished Guests</p>
                    <p className="text-xs opacity-90">Corporate Partnership Event</p>
                  </div>
                </div>
              </div>
              {/* Bottom Right - Cargo Ship Image */}
              <div className="relative h-80 bg-gray-200  overflow-hidden">
                <Image
                  src="/shipping.jpg"
                  alt="Large cargo ship with cranes"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            {/* Right Side - Large Building Image */}
            <div className="lg:col-span-1">
              <div className="relative h-full min-h-[660px] bg-gray-200  overflow-hidden">
                <Image
                  src="/office.jpg"
                  alt="Modern corporate building with green plants"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}