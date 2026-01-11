// app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { Providers } from "@/components/Providers";

export const metadata = {
  title: "AI Campus Assistant",
  description: "Discover your academic journey with our intelligent campus companion. Get instant answers about admissions, courses, faculty, and campus life.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-inter bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-slate-900 antialiased">
        <Providers>
          {/* Suppress hydration warnings for body attributes added by extensions */}
          <div suppressHydrationWarning>
            {/* Background Pattern - Optimized for performance */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/10 rounded-full filter blur-[80px]"></div>
              <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-400/10 rounded-full filter blur-[80px]"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-300/5 rounded-full filter blur-[100px]"></div>
            </div>

            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="relative">
              {children}
            </main>

            {/* Footer - Simplified structure */}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

// Extract footer to a separate component for better organization
function Footer() {
  const quickLinks = [
    { name: 'About AMC', href: '/about' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Courses', href: '/courses' },
    { name: 'Faculty', href: '/faculty' },
    { name: 'Campus Life', href: '/campus' },
    { name: 'Placements', href: '/placements' },
  ];

  const academics = [
    { name: 'Engineering Programs', href: '/courses/engineering' },
    { name: 'Academic Calendar', href: '/academics/calendar' },
    { name: 'Examination', href: '/academics/exam' },
    { name: 'Results', href: '/academics/results' },
    { name: 'Library', href: '/facilities/library' },
    { name: 'Research', href: '/research' },
  ];

  const student = [
    { name: 'Student Portal', href: '/student/portal' },
    { name: 'Hostel', href: '/facilities/hostel' },
    { name: 'Transport', href: '/facilities/transport' },
    { name: 'Sports', href: '/campus/sports' },
    { name: 'Clubs & Activities', href: '/campus/clubs' },
    { name: 'Scholarships', href: '/admissions/scholarships' },
  ];

  const resources = [
    { name: 'Downloads', href: '/downloads' },
    { name: 'Fee Structure', href: '/admissions/fees' },
    { name: 'Academic Policies', href: '/academics/policies' },
    { name: 'Grievance', href: '/grievance' },
    { name: 'Alumni', href: '/alumni' },
    { name: 'Careers', href: '/careers' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* College Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">AMC</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  AMC Engineering College
                </h3>
                <p className="text-blue-200 text-sm">Excellence in Technical Education</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed max-w-md">
              AMC Engineering College is committed to providing world-class technical education, fostering innovation, and developing future leaders in engineering and technology.
            </p>

            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="text-gray-300">
                  <p className="font-medium">📍 AMC Campus</p>
                  <p>Bannerghatta Road, Bengaluru,</p>
                  <p>Karnataka - 560083</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-gray-300">
                  <p>📞 +919902044114</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-gray-300">
                  <p>📧 admissions@amceducation.in</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <a href="https://www.amcgroup.edu.in/" className="text-blue-400 hover:text-blue-300 transition-colors">
                  🌐 www.amcgroup.edu.in
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-200 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-blue-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-200 mb-4">Academics</h4>
            <ul className="space-y-2 text-slate-300">
              {academics.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-blue-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Life & Resources */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-200 mb-4">Student Life</h4>
              <ul className="space-y-2 text-slate-300">
                {student.slice(0, 4).map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-blue-400 transition-colors text-sm">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-200 mb-4">Resources</h4>
              <ul className="space-y-2 text-slate-300">
                {resources.slice(0, 4).map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-blue-400 transition-colors text-sm">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div>
              <h4 className="text-lg font-semibold mb-2 text-slate-200">Stay Updated</h4>
              <p className="text-gray-400 text-sm">Get the latest news and updates from AMC Engineering College</p>
            </div>
            <div className="flex w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-80 px-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-r-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 bg-slate-900/50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="text-gray-400 text-sm text-center lg:text-left">
              <p>&copy; {new Date().getFullYear()} AMC Engineering College. All rights reserved.</p>
              <p className="mt-1">
                Affiliated to AMC  | Approved by AICTE | Accredited by NBA
              </p>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <a href="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-400 hover:text-blue-400 transition-colors">
                Terms of Service
              </a>
              <a href="/sitemap" className="text-gray-400 hover:text-blue-400 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}