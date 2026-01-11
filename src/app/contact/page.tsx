"use client";
import { FormEvent, useState } from 'react';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Form submitted:', data);
      setSubmitStatus('success');
      e.currentTarget.reset();
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Contact AMC Engineering College
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Have questions? Reach out to us — we're here to help you with any inquiries!
          </p>
        </div>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-xl text-center">
            Thank you for your message! We will get back to you soon.
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl text-center">
            There was an error sending your message. Please try again.
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {/* Address Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-2">Address</h2>
                  <p className="text-slate-600 leading-relaxed">
                    AMC Campus, Bannerghatta Rd,<br /> Bengaluru, Karnataka 560083
                  </p>
                </div>
              </div>
            </div>
            {/* Contact Details Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-3 rounded-xl">
                  <span className="text-2xl">📧</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-2">Email & Phone</h2>
                  <div className="space-y-2">
                    <a 
                      href="mailto:info@AMC.edu" 
                      className="block text-blue-600 font-medium hover:text-blue-700 transition-colors"
                    >
                      info@amcgroup.edu.in
                    </a>
                    <a 
                      href="tel:+918012345678" 
                      className="block text-slate-600 hover:text-slate-800 transition-colors"
                    >
                      +91-099020 44114
                    </a>
                    <a 
                      href="tel:+919008845678" 
                      className="block text-slate-600 hover:text-slate-800 transition-colors"
                    >
                      +91-9008845678
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-start space-x-3">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <span className="text-2xl">🕒</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-2">Office Hours</h2>
                  <div className="text-slate-600 space-y-1">
                    <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p>Saturday: 9:00 AM - 1:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links Card */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
              <div className="flex items-start space-x-3">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-3">Quick Links</h2>
                  <div className="space-y-2">
                    <a href="/admissions" className="block text-slate-600 hover:text-blue-600 transition-colors">
                      Admissions FAQ
                    </a>
                    <a href="/campus-tour" className="block text-slate-600 hover:text-blue-600 transition-colors">
                      Campus Tour
                    </a>
                    <a href="/academics/calendar" className="block text-slate-600 hover:text-blue-600 transition-colors">
                      Academic Calendar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      required
                      disabled={isSubmitting}
                    >
                      <option value="">Select a subject</option>
                      <option value="admission">Admission Inquiry</option>
                      <option value="academics">Academic Programs</option>
                      <option value="campus">Campus Facilities</option>
                      <option value="placement">Placement Opportunities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Please describe your inquiry in detail..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-vertical"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Find Us on Map</h3>
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl h-64 flex items-center justify-center">
            <div className="text-center text-slate-600">
              <div className="text-4xl mb-2">🗺️</div>
              <p className="font-medium">AMC Engineering College</p>
              <p className="text-sm">AMC Campus, Bannerghatta Rd, Bengaluru</p>
              <a 
                href="https://maps.google.com/?q=AMC+Engineering+College+AMC+Campus+Bannerghatta+Rd+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}