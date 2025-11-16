
'use client';

import Image from 'next/image';

// CargoItem Component
interface CargoItemProps {
  title: string;
  images: {
    src: string;
    alt: string;
  }[];
}

function CargoItem({ title, images }: CargoItemProps) {
  return (
    <div className="mb-1">
      <h2 className="text-2xl font-bold text-red-600 mb-5">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {images.map((image, index) => (
          <div key={index} className="relative h-80 bg-gray-200 overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Cargo data array
const cargoData = [
  {
    title: 'Steel Coil Shipment',
    images: [
      { src: '/shipping.jpg', alt: 'Steel coil close-up view' },
      { src: '/shipping.jpg', alt: 'Steel coil loading operation' },
    ],
  },
  {
    title: 'Container Logistics',
    images: [
      { src: '/shipping.jpg', alt: 'Container handling' },
      { src: '/shipping.jpg', alt: 'Container operations' },
    ],
  },
  {
    title: 'Warehouse Storage',
    images: [
      { src: '/warehouse.jpg', alt: 'Warehouse facility' },
      { src: '/warehouse.jpg', alt: 'Storage operations' },
    ],
  },
  {
    title: 'Office Equipment',
    images: [
      { src: '/office.jpg', alt: 'Office equipment delivery' },
      { src: '/office.jpg', alt: 'Office logistics' },
    ],
  },
  {
    title: 'Industrial Materials',
    images: [
      { src: '/shipping.jpg', alt: 'Industrial cargo' },
      { src: '/shipping.jpg', alt: 'Material handling' },
    ],
  },
  {
    title: 'Heavy Machinery',
    images: [
      { src: '/warehouse.jpg', alt: 'Machinery transport' },
      { src: '/shipping.jpg', alt: 'Heavy equipment' },
    ],
  },
  {
    title: 'Bulk Cargo',
    images: [
      { src: '/shipping.jpg', alt: 'Bulk shipping' },
      { src: '/office.jpg', alt: 'Cargo processing' },
    ],
  },
  {
    title: 'Construction Materials',
    images: [
      { src: '/shipping.jpg', alt: 'Construction cargo' },
      { src: '/warehouse.jpg', alt: 'Building materials' },
    ],
  },
  {
    title: 'Automotive Parts',
    images: [
      { src: '/shipping.jpg', alt: 'Auto parts shipping' },
      { src: '/shipping.jpg', alt: 'Vehicle components' },
    ],
  },
  {
    title: 'Electronics Cargo',
    images: [
      { src: '/office.jpg', alt: 'Electronics logistics' },
      { src: '/warehouse.jpg', alt: 'Tech equipment' },
    ],
  },
  {
    title: 'Textile Products',
    images: [
      { src: '/shipping.jpg', alt: 'Textile shipping' },
      { src: '/shipping.jpg', alt: 'Fabric transport' },
    ],
  },
  {
    title: 'Chemical Products',
    images: [
      { src: '/warehouse.jpg', alt: 'Chemical storage' },
      { src: '/office.jpg', alt: 'Chemical logistics' },
    ],
  },
  {
    title: 'Food & Beverage',
    images: [
      { src: '/shipping.jpg', alt: 'Food cargo' },
      { src: '/shipping.jpg', alt: 'Beverage transport' },
    ],
  },
  {
    title: 'Pharmaceutical Goods',
    images: [
      { src: '/office.jpg', alt: 'Medical supplies' },
      { src: '/warehouse.jpg', alt: 'Pharma logistics' },
    ],
  },
  {
    title: 'Agricultural Products',
    images: [
      { src: '/shipping.jpg', alt: 'Agricultural cargo' },
      { src: '/shipping.jpg', alt: 'Farm products' },
    ],
  },
  {
    title: 'Energy Equipment',
    images: [
      { src: '/warehouse.jpg', alt: 'Energy sector cargo' },
      { src: '/shipping.jpg', alt: 'Power equipment' },
    ],
  },
  {
    title: 'Consumer Goods',
    images: [
      { src: '/shipping.jpg', alt: 'Consumer products' },
      { src: '/office.jpg', alt: 'Retail cargo' },
    ],
  },
  {
    title: 'Mining Equipment',
    images: [
      { src: '/shipping.jpg', alt: 'Mining machinery' },
      { src: '/warehouse.jpg', alt: 'Mining supplies' },
    ],
  },
  {
    title: 'Aerospace Components',
    images: [
      { src: '/office.jpg', alt: 'Aerospace parts' },
      { src: '/shipping.jpg', alt: 'Aviation cargo' },
    ],
  },
  {
    title: 'Marine Equipment',
    images: [
      { src: '/shipping.jpg', alt: 'Marine cargo' },
      { src: '/warehouse.jpg', alt: 'Maritime supplies' },
    ],
  },
];

export default function ReferenceCargoPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/shipping.jpg"
            alt="BestWay Cargo References"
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
            Cargo References
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-800 font-medium max-w-3xl mx-auto">
            Showcasing Our Expertise in Global Cargo Management
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {cargoData.map((cargo, index) => (
              <CargoItem key={index} title={cargo.title} images={cargo.images} />
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
