// app/courses/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Clock, Users, Award, BookOpen, ChevronDown, Filter, Star, Calendar } from "lucide-react";

export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const courses = {
    undergraduate: [
      {
        id: 1,
        name: "Computer Science & Engineering",
        code: "CSE",
        duration: "4 Years",
        seats: "180",
        fee: "₹3,50,000/yr",
        highlights: ["AI/ML Specialization", "Placement: 98%", "Industry Projects"],
        rating: 4.8
      },
      {
        id: 2,
        name: "CSE - AI & Machine Learning",
        code: "CSE-AIML",
        duration: "4 Years",
        seats: "120",
        fee: "₹4,00,000/yr",
        highlights: ["Cutting-edge Curriculum", "Research Labs", "Google Partnership"],
        rating: 4.9
      },
      {
        id: 3,
        name: "CSE - Data Science",
        code: "CSE-DS",
        duration: "4 Years",
        seats: "90",
        fee: "₹3,80,000/yr",
        highlights: ["Big Data Analytics", "Python & R", "IBM Collaboration"],
        rating: 4.7
      },
      {
        id: 4,
        name: "Information Science & Engineering",
        code: "ISE",
        duration: "4 Years",
        seats: "120",
        fee: "₹3,20,000/yr",
        highlights: ["Cloud Computing", "Cyber Security", "Web Technologies"],
        rating: 4.6
      },
      {
        id: 5,
        name: "Electronics & Communication",
        code: "ECE",
        duration: "4 Years",
        seats: "120",
        fee: "₹3,00,000/yr",
        highlights: ["VLSI Design", "IoT", "Embedded Systems"],
        rating: 4.5
      },
      {
        id: 6,
        name: "Electrical & Electronics",
        code: "EEE",
        duration: "4 Years",
        seats: "90",
        fee: "₹2,80,000/yr",
        highlights: ["Power Systems", "Renewable Energy", "Smart Grid"],
        rating: 4.4
      }
    ],
    postgraduate: [
      {
        id: 7,
        name: "M.Tech Computer Science",
        code: "MT-CSE",
        duration: "2 Years",
        seats: "30",
        fee: "₹2,50,000/yr",
        highlights: ["Advanced Algorithms", "Research Focus", "PhD Pathway"],
        rating: 4.8
      },
      {
        id: 8,
        name: "M.Tech VLSI & Embedded Systems",
        code: "MT-VLSI",
        duration: "2 Years",
        seats: "25",
        fee: "₹2,20,000/yr",
        highlights: ["Chip Design", "ASIC/FPGA", "Industry Internships"],
        rating: 4.7
      },
      {
        id: 9,
        name: "MBA - Business Analytics",
        code: "MBA-BA",
        duration: "2 Years",
        seats: "60",
        fee: "₹4,50,000/yr",
        highlights: ["Data-Driven Decision", "Python & SQL", "Corporate Projects"],
        rating: 4.9
      }
    ]
  };

  const allCourses = [...courses.undergraduate, ...courses.postgraduate];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === "all" ||
      (activeFilter === "ug" && courses.undergraduate.includes(course)) ||
      (activeFilter === "pg" && courses.postgraduate.includes(course));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/50 py-12 px-6">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
          <Award className="w-4 h-4 mr-2" />
          50+ Programs • AMC  Affiliated • NBA Accredited
        </div>
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
          Courses & Programs
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Discover your path to success with our industry-aligned programs.
          Choose from cutting-edge engineering and management courses designed for the future.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Search and Filter Bar */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/30 shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses (e.g., Computer Science, MBA, AI...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {[
                { id: "all", label: "All Courses", count: allCourses.length },
                { id: "ug", label: "Undergraduate", count: courses.undergraduate.length },
                { id: "pg", label: "Postgraduate", count: courses.postgraduate.length }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center px-4 py-2 rounded-xl border transition-all duration-300 ${activeFilter === filter.id
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                    : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                    }`}
                >
                  <span className="font-medium">{filter.label}</span>
                  <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${activeFilter === filter.id ? "bg-white/20" : "bg-slate-100"
                    }`}>
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div key={course.id} className="group relative bg-white/70 backdrop-blur-lg rounded-2xl border border-white/30 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
              {/* Rating Badge */}
              <div className="absolute top-4 right-4 z-10 flex items-center px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full shadow-sm">
                <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                <span className="text-sm font-bold text-slate-700">{course.rating}</span>
              </div>

              {/* Course Header */}
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-bold mb-2">
                      {course.code}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-blue-600 transition-colors duration-300">
                      {course.name}
                    </h3>
                  </div>
                </div>

                {/* Course Highlights */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {course.highlights.map((highlight, index) => (
                    <span key={index} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Course Info */}
                <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-blue-500" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-green-500" />
                    <span>{course.seats} seats</span>
                  </div>
                </div>
              </div>

              {/* Course Footer */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-slate-800">{course.fee}</div>
                    <div className="text-sm text-slate-500">Per annum</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/courses/${course.id}`}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 px-4 rounded-xl text-center font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:shadow-lg"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/admissions"
                    className="flex-1 bg-white border border-slate-200 text-slate-700 py-2.5 px-4 rounded-xl text-center font-semibold hover:border-blue-300 hover:text-blue-600 transition-all duration-300"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Program Comparison */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-2xl">
          <h2 className="text-2xl font-bold mb-6 text-center">Program Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                level: "Undergraduate",
                programs: "8 B.Tech Programs",
                duration: "4 Years",
                focus: "Foundation + Specialization",
                bestFor: "Fresh 12th Pass Students"
              },
              {
                level: "Postgraduate",
                programs: "3 M.Tech + MBA",
                duration: "2 Years",
                focus: "Advanced Specialization",
                bestFor: "Graduates & Professionals"
              },
              {
                level: "Doctoral",
                programs: "PhD Programs",
                duration: "3-5 Years",
                focus: "Research & Innovation",
                bestFor: "Masters Graduates"
              }
            ].map((program, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300">
                <div className="text-3xl mb-4">
                  {program.level === "Undergraduate" ? "🎓" :
                    program.level === "Postgraduate" ? "📚" : "🔬"}
                </div>
                <h3 className="font-bold text-lg mb-3">{program.level}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Programs:</span>
                    <span className="font-semibold">{program.programs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-semibold">{program.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Focus:</span>
                    <span className="font-semibold">{program.focus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Best For:</span>
                    <span className="font-semibold">{program.bestFor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Ready to Start Your Journey?</h2>
            <p className="text-slate-600 mb-6">Chat with our AI assistant to find the perfect course for you</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/chat"
                className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Chat with Course Advisor
              </Link>
              <Link
                href="/admissions"
                className="inline-flex items-center px-8 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:border-blue-300 hover:text-blue-600 transition-all duration-300"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}