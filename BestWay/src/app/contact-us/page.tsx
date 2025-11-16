'use client';

import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch('https://formspree.io/f/xanayjka', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        try {
          const data = await res.json();
          setErrorMessage(data?.error || 'Unable to send message. Please try again later.');
        } catch {
          setErrorMessage('Unable to send message. Please try again later.');
        }
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      // Keep success/error visible; do not auto-reset to idle immediately
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/office.jpg"
            alt="Contact BestWay Logistics"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>

        {/* Red Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-red-600/40 via-red-600/20 to-transparent z-10"></div>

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
            Contact Us
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-800 font-medium max-w-3xl mx-auto">
            Get in touch with our team for any inquiries or support needs
          </p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="relative flex flex-col lg:flex-row min-h-[70vh]">
        {/* Left Side - Red Background with Contact Info */}
        <div className="relative lg:w-1/2 bg-red-600 flex items-center justify-center p-8 md:p-12 lg:p-16">
          <div className="relative z-20 w-full max-w-xl">

            <div className="space-y-10">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Our Address</h3>
                  <p className="text-white/90 leading-relaxed">
                    Time Square 3, Unit No.7G ,Level 7,<br />
                    Street 335-317 Sangkat Boeng Kak 1,<br />
                    Khan Toul Kouk , Phnon Penh .
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                  <a href="tel:+85598648000" className="text-white/90 hover:text-white transition-colors">
                    +855 98 648 000
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                  <a
                    href="mailto:Sales-department@bestway-global.com"
                    className="text-white/90 hover:text-white transition-colors break-all"
                  >
                    sales-department@bestway-global-kh.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - White Background with Form */}
        <div className="relative lg:w-1/2 bg-white flex items-center justify-center p-8 md:p-12 lg:p-16">
          <div className="w-full max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8">
              Send us a Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Honeypot field */}
              <input type="text" name="bot-field" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-900 focus:outline-none transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-900 focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="_subject"
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-900 focus:outline-none transition-colors"
                  placeholder="Subject"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-900 focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-red-600 text-white py-4 px-6 font-semibold hover:bg-red-700 transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && (
                <p className="text-sm text-green-700">
                  Thank you! Your message has been sent. We will get back to you shortly.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-700">
                  {errorMessage || 'Sorry, something went wrong. Please try again later.'}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
