// src/app/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { MessageCircle, Bell, User, Search, Menu, X, ChevronDown } from "lucide-react";

interface NavbarProps {
  onChatToggle?: () => void;
  chatIsOpen?: boolean;
  unreadMessages?: number;
}

export default function Navbar({ onChatToggle, chatIsOpen, unreadMessages = 0 }: NavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovering, setIsHovering] = useState<string | null>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Admissions', href: '/admissions', icon: '📚' },
    { name: 'Courses', href: '/courses', icon: '🎓' },
    { name: 'Placements', href: '/placements', icon: '💼' },
    { name: 'Contact', href: '/contact', icon: '📞' },
    { name: 'Notices', href: '/notices', icon: '💬' },
  ];

  const handleChatToggle = () => {
    onChatToggle?.();
    setIsMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
      ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-100/80'
      : 'bg-white/90 backdrop-blur-lg border-b border-white/30'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 group relative"
            onMouseEnter={() => setIsHovering('logo')}
            onMouseLeave={() => setIsHovering(null)}
          >
            {/* <div className={`relative transition-all duration-500 ${isHovering === 'logo' ? 'scale-110 rotate-3' : 'scale-100'
              }`}>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-500">
                
              </div>
              
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-sm ${isHovering === 'logo' ? 'animate-pulse' : ''
                }`}></div>
            </div> */}
            <Image
              src="/AMCLOGO.png"
              alt="AMC Engineering College Logo"
              width={70}
              height={70}
              priority
              className="object-contain"
            />
            <div className="flex flex-col transition-transform duration-300 group-hover:translate-x-1">
              <span className="text-xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
                AMC
              </span>
              <span className="text-xs text-slate-500 font-medium tracking-wide">Engineering College</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => setIsHovering(item.name)}
                  onMouseLeave={() => setIsHovering(null)}
                  className={`relative px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 flex items-center space-x-2 group/nav ${isActive
                    ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-blue-100/50 shadow-lg shadow-blue-500/10'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/40'
                    }`}
                >
                  <span className="text-sm transition-transform duration-300 group-hover/nav:scale-110">
                    {item.icon}
                  </span>
                  <span className="relative">
                    {item.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 ${isActive || isHovering === item.name ? 'w-full' : 'group-hover/nav:w-full'
                      }`}></span>
                  </span>

                  {/* Hover effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 rounded-2xl opacity-0 transition-all duration-300 ${isHovering === item.name ? 'opacity-100 scale-105' : 'scale-100'
                    }`}></div>
                </Link>
              );
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Chat Button */}
            <Link href="/chat">
              <button
                onClick={handleChatToggle}
                className={`relative p-2.5 rounded-2xl transition-all duration-300 group/chat ${chatIsOpen
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-2xl shadow-blue-500/25'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/40'
                  }`}
                title="Chat Assistant"
                onMouseEnter={() => setIsHovering('chat')}
                onMouseLeave={() => setIsHovering(null)}
              >
                {/* <MessageCircle className={`w-5 h-5 transition-transform duration-300 ${isHovering === 'chat' ? 'scale-110' : 'scale-100'
                  }`} /> */}
                {unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center animate-bounce shadow-lg">
                    {unreadMessages > 9 ? '9+' : unreadMessages}
                  </span>
                )}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-2xl opacity-0 transition-opacity duration-300 ${isHovering === 'chat' ? 'opacity-100' : ''
                  }`}></div>
              </button>
            </Link>

            {/* Quick Chat CTA (Desktop) */}
            <div className="hidden sm:block">
              <Link href="/chat">
                <button
                  onClick={handleChatToggle}
                  onMouseEnter={() => setIsHovering('cta')}
                  onMouseLeave={() => setIsHovering(null)}
                  className="relative flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 group/cta overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-500"></div>
                  <MessageCircle className="w-4 h-4 mr-2 relative z-10 transition-transform duration-300 group-hover/cta:scale-110" />
                  <span className="relative z-10">Ask AI Assistant</span>

                  {/* Shine effect */}
                  <div className="absolute inset-0 -inset-x-10 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 transition-all duration-1000 group-hover/cta:translate-x-32"></div>
                </button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              onMouseEnter={() => setIsHovering('menu')}
              onMouseLeave={() => setIsHovering(null)}
              className="md:hidden p-2.5 rounded-2xl text-slate-600 hover:text-blue-600 hover:bg-blue-50/40 transition-all duration-300 relative"
            >
              {isMenuOpen ? (
                <X className={`w-5 h-5 transition-transform duration-300 ${isHovering === 'menu' ? 'scale-110' : 'scale-100'
                  }`} />
              ) : (
                <Menu className={`w-5 h-5 transition-transform duration-300 ${isHovering === 'menu' ? 'scale-110' : 'scale-100'
                  }`} />
              )}
              <div className={`absolute inset-0 bg-blue-600/5 rounded-2xl opacity-0 transition-opacity duration-300 ${isHovering === 'menu' ? 'opacity-100' : ''
                }`}></div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-500 ease-out overflow-hidden ${isMenuOpen
          ? 'max-h-96 opacity-100 border-t border-gray-200/50 mt-2'
          : 'max-h-0 opacity-0'
          }`}>
          <div className="px-2 pt-2 pb-4 space-y-2 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl m-2">
            {/* Mobile Search */}
            <div className="mb-3 px-2">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 transition-colors duration-300 group-focus-within:text-blue-600" />
                <input
                  type="text"
                  placeholder="Search AMC..."
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50/80 border border-gray-200/60 rounded-xl text-sm focus:outline-none focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all duration-300"
                  onFocus={() => {
                    if (onChatToggle && !chatIsOpen) {
                      onChatToggle();
                    }
                  }}
                />
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-1 px-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-4 px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-300 group/mobile ${isActive
                      ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-blue-100/60 border-l-4 border-blue-600 shadow-lg shadow-blue-500/10'
                      : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/40'
                      }`}
                  >
                    <span className="text-lg transition-transform duration-300 group-hover/mobile:scale-110">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                    <ChevronDown className={`w-4 h-4 ml-auto transform transition-transform duration-300 ${isActive ? 'rotate-180 text-blue-600' : 'text-gray-400'
                      }`} />
                  </Link>
                );
              })}
            </div>

            {/* Mobile Chat CTA */}
            <div className="pt-3 border-t border-gray-200/50 mx-2">
              <button
                onClick={handleChatToggle}
                className="flex items-center justify-center w-full px-4 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-base font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-500 group/mobile-cta relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 opacity-0 group-hover/mobile-cta:opacity-100 transition-opacity duration-500"></div>
                <MessageCircle className="w-5 h-5 mr-2 relative z-10 transition-transform duration-300 group-hover/mobile-cta:scale-110" />
                <span className="relative z-10">Chat with AI Assistant</span>
                {unreadMessages > 0 && (
                  <span className="ml-2 px-2.5 py-1 bg-white/20 rounded-full text-xs font-bold relative z-10">
                    {unreadMessages} new
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}