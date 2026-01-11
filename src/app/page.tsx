// app/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Play, Award, Users, Calendar, Download, ArrowRight, Star, Clock } from "lucide-react";

// Pre-defined positions and values to avoid hydration mismatches
const FLOATING_DOTS = [
  { left: 15, top: 20, delay: 0.5, duration: 8 },
  { left: 85, top: 40, delay: 1.2, duration: 12 },
  { left: 25, top: 65, delay: 0.8, duration: 10 },
  { left: 75, top: 25, delay: 2.1, duration: 9 },
  { left: 45, top: 85, delay: 1.8, duration: 11 },
  { left: 90, top: 70, delay: 0.3, duration: 13 },
  { left: 10, top: 45, delay: 2.5, duration: 7 },
  { left: 60, top: 30, delay: 1.5, duration: 14 },
  { left: 35, top: 75, delay: 0.9, duration: 15 },
  { left: 80, top: 55, delay: 2.8, duration: 8 },
  { left: 20, top: 35, delay: 1.1, duration: 11 },
  { left: 70, top: 80, delay: 0.7, duration: 12 },
  { left: 50, top: 50, delay: 2.2, duration: 10 },
  { left: 30, top: 60, delay: 1.9, duration: 9 },
  { left: 95, top: 25, delay: 0.4, duration: 13 }
];

export default function HomePage() {
  const [counters, setCounters] = useState({
    students: 0,
    placements: 0,
    courses: 0,
    years: 0
  });

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Animate counters only on client side
    const animateCounters = () => {
      const targets = { students: 10000, placements: 95, courses: 50, years: 25 };
      const duration = 3000;
      const steps = 60;
      const step = duration / steps;

      (Object.keys(targets) as Array<keyof typeof targets>).forEach(key => {
        let current = 0;
        const target = targets[key];
        const increment = target / steps;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
        }, step);
      });
    };

    animateCounters();
  }, []);

  const features = [
    {
      icon: "⚡",
      title: "Instant Answers",
      desc: "AI-powered responses in seconds",
      stats: "<2s response time"
    },
    {
      icon: "🎓",
      title: "Expert Knowledge",
      desc: "Comprehensive campus database",
      stats: "5000+ topics covered"
    },
    {
      icon: "🌟",
      title: "24/7 Available",
      desc: "Always here to guide you",
      stats: "99.9% uptime"
    }
  ];

  const quickLinks = [
    {
      icon: "📚",
      title: "Browse Courses",
      desc: "50+ programs",
      href: "/courses",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "🎯",
      title: "Admissions",
      desc: "2025 intake open",
      href: "/admissions",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: "💼",
      title: "Placements",
      desc: "95% success rate",
      href: "/placements",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: "🏫",
      title: "Campus Tour",
      desc: "Virtual visit",
      href: "/campus",
      color: "from-orange-500 to-red-500"
    }
  ];

  // Use current year for the description text
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/50 relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-float delay-1000"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/10 rounded-full mix-blend-multiply filter blur-3xl animate-float delay-2000"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      {/* Floating elements - Fixed with consistent values */}
      <div className="absolute inset-0">
        {FLOATING_DOTS.map((dot, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-300/40 rounded-full animate-float"
            style={{
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              animationDelay: `${dot.delay}s`,
              animationDuration: `${dot.duration}s`
            }}
            suppressHydrationWarning
          ></div>
        ))}
      </div>

      <section className="relative flex flex-col items-center justify-center text-center py-20 px-6 min-h-screen">
        {/* Trust Badge */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
            AI-Powered Campus Assistant
            <Award className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
          </div>

          <div className="inline-flex items-center px-3 py-1 bg-white/80 backdrop-blur-sm text-slate-700 text-xs font-medium rounded-full border border-slate-200/50">
            <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
            VTU  Affiliated • AICTE Approved • NBA Accredited
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl p-8 md:p-20 max-w-6xl mx-auto shadow-xl hover:shadow-2xl transition-all duration-300 hover:bg-white/50 relative overflow-hidden">
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shine"></div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
              AMC Engineering College
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent text-4xl md:text-6xl lg:text-7xl">

            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-700 max-w-4xl mb-8 leading-relaxed font-medium">
            Empowering <span className="text-blue-700 font-semibold">10,000+ students</span> since {currentYear - 25} with
            world-class education in <span className="text-indigo-700 font-semibold">50+ cutting-edge programs</span> and
            achieving <span className="text-green-700 font-semibold">95% placement success</span>.
          </p>

          {/* Stats Counter */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { value: counters.students, label: "Students", suffix: "+" },
              { value: counters.placements, label: "Placement %", suffix: "%" },
              { value: counters.courses, label: "Courses", suffix: "+" },
              { value: counters.years, label: "Years", suffix: "+" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-4 bg-white/50 rounded-2xl border border-white/30">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {isClient ? `${stat.value}${stat.suffix}` : `0${stat.suffix}`}
                </div>
                <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-12">
            <Link
              href="/chat"
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:from-blue-700 hover:to-indigo-800 min-w-48"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <span className="relative flex items-center justify-center">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>

            <div className="flex gap-3">
              <button className="group relative px-6 py-4 bg-white/80 backdrop-blur-sm text-slate-700 text-lg font-semibold rounded-2xl border border-white/30 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center">
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Watch Tour
              </button>

              <button className="group relative px-6 py-4 bg-slate-800/90 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center">
                <Download className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Brochure
              </button>
            </div>
          </div>

          {/* Quick Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {quickLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="group relative p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/30 hover:border-white/50 transition-all duration-300 hover:scale-105 hover:shadow-lg text-center"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${link.color} rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl" suppressHydrationWarning>{link.icon}</span>
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{link.title}</h3>
                <p className="text-slate-600 text-sm">{link.desc}</p>
              </Link>
            ))}
          </div>

          {/* Enhanced Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="group relative p-6 bg-white/30 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/40 transition-all duration-300 hover:scale-105">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300" suppressHydrationWarning>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm mb-2">{feature.desc}</p>
                <div className="flex items-center text-xs text-slate-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {feature.stats}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center">
            <span className="text-slate-600 text-sm mb-2">Explore More</span>
            <div className="w-6 h-10 border-2 border-slate-400/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-slate-400/70 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div> */}
      </section>

      {/* Additional Sections */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">Why Choose AMC?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🏆", title: "Industry Leaders", desc: "95% placement record with top companies" },
              { icon: "🔬", title: "Research Focus", desc: "State-of-the-art labs and research centers" },
              { icon: "🌍", title: "Global Exposure", desc: "International collaborations and exchange programs" }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 bg-white/40 backdrop-blur-sm rounded-3xl border border-white/30 hover:shadow-xl transition-all duration-300">
                <div className="text-5xl mb-4" suppressHydrationWarning>{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-shine { animation: shine 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
}