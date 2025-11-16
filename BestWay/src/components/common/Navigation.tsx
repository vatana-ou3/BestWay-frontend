'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  const aboutMenuItems = [
    { name: 'About Us', href: '/about#about' },
    { name: 'Vision & Mission', href: '/about#vision-mission' },
    { name: 'Our Values', href: '/about#values' },
    { name: 'Our Leadership', href: '/about#leadership' },
  ];

  const mainNavItems = [
    { name: 'Solution Offered', href: '/solution-offered' },
    { name: 'Corporate Network', href: '/coperate-network' },
    { name: 'References Cargo', href: '/reference-cargo' },
    { name: 'Contact', href: '/contact-us' },
  ];

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setMobileAboutOpen(false);
  }, [pathname]);

  // Handle scroll for navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show navbar when at top
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      // Hide when scrolling down, show when scrolling up
      else if (currentScrollY > lastScrollY && currentScrollY > 40) {
        setIsVisible(false);
        setAboutDropdownOpen(false); // Close dropdown when hiding
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  // Check if current path matches
  const isActive = (href: string) => {
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      // For hash links, check both path and hash
      if (typeof window !== 'undefined') {
        return pathname === path && window.location.hash === `#${hash}`;
      }
      return pathname === path;
    }
    return pathname === href;
  };

  const isAboutActive = pathname === '/about';

  return (
    <nav className={`bg-white/95 backdrop-blur-sm shadow-sm fixed w-full left-0 z-50 transition-transform duration-300 ${isVisible ? 'top-0 translate-y-0' : '-translate-y-full'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Left Side - Logo */}
          <Link href="/about" className="flex items-center ">
            <Image src="/logo.png" alt="Logo" width={100} height={100} className='w-32 mt-5 -translate-x-2 lg:translate-x-0' />
          </Link>

          {/* Right Side - Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (hoverTimeoutRef.current) {
                  clearTimeout(hoverTimeoutRef.current);
                }
                setAboutDropdownOpen(true);
              }}
              onMouseLeave={() => {
                hoverTimeoutRef.current = setTimeout(() => {
                  setAboutDropdownOpen(false);
                }, 200);
              }}
            >
              <button
                className={`relative flex items-center space-x-1 px-3 py-2 text-sm font-medium transition-colors duration-200 group ${isAboutActive
                  ? 'text-blue-800 font-semibold'
                  : 'text-gray-700 hover:text-blue-800'
                  }`}
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
              >
                <span>About</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
                {/* Animated underline */}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-red-600 transition-all duration-300 ${isAboutActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
              </button>

              {/* Dropdown Menu */}
              {aboutDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white shadow-lg border border-gray-200 py-2 z-50">
                  {aboutMenuItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`relative block px-4 py-2 text-sm transition-colors duration-200 group ${isActive(item.href)
                        ? 'text-blue-800 font-semibold'
                        : 'text-gray-700 hover:text-blue-800'
                        }`}
                    >
                      {item.name}
                      {/* Animated underline */}
                      <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-red-600 transition-all duration-300 ${isActive(item.href) ? 'w-[calc(100%-32px)]' : 'w-0 group-hover:w-[calc(100%-32px)]'
                        }`}></span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other Navigation Links */}
            {mainNavItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 group ${isActive(item.href)
                  ? 'text-blue-800 font-semibold'
                  : 'text-gray-700 hover:text-blue-800'
                  }`}
              >
                {item.name}
                {/* Animated underline */}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-red-600 transition-all duration-300 ${isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center rounded-md text-gray-700   focus:outline-none "
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <Menu className="block h-6 w-6" />
              ) : (
                <X className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu - Fixed Overlay */}
      {isMenuOpen && (
        <>

          {/* Menu */}
          <div className="fixed top-16 left-0 right-0 shadow-sm bg-white/95 backdrop-blur-sm z-50 md:hidden overflow-y-auto">
            <div className=" pt-4 pb-3 space-y-1 px-4">
              {/* About Us Section in Mobile */}
              <div className="mb-2">
                <button
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className={`relative w-full flex items-center justify-between px-3 py-3 text-base font-semibold transition-colors duration-200 group ${isAboutActive
                    ? 'text-blue-800'
                    : 'text-gray-700 hover:text-blue-800'
                    }`}
                >
                  <span>About </span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${mobileAboutOpen ? 'rotate-180' : ''}`} />
                  {/* Animated underline */}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-red-600 transition-all duration-300 ${isAboutActive ? 'w-[calc(100%-24px)]' : 'w-0 group-hover:w-[calc(100%-24px)]'
                    }`}></span>
                </button>
                {mobileAboutOpen && (
                  <div className="pl-3 space-y-1 mt-1">
                    {aboutMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`relative block px-3 py-2 text-base font-medium transition-colors duration-200 group ${isActive(item.href)
                          ? 'text-blue-800 font-semibold'
                          : 'text-gray-600 hover:text-blue-800'
                          }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                        {/* Animated underline */}
                        <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-red-600 transition-all duration-300 ${isActive(item.href) ? 'w-[calc(100%-24px)]' : 'w-0 group-hover:w-[calc(100%-24px)]'
                          }`}></span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Other Navigation Links in Mobile */}
              {mainNavItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative block px-3 py-3 text-base font-medium transition-colors duration-200 group ${isActive(item.href)
                    ? 'text-blue-800 font-semibold'
                    : 'text-gray-700 hover:text-blue-800'
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                  {/* Animated underline */}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-red-600 transition-all duration-300 ${isActive(item.href) ? 'w-[calc(100%-24px)]' : 'w-0 group-hover:w-[calc(100%-24px)]'
                    }`}></span>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navigation;
