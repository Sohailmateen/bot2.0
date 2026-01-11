// app/admissions/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Download, Phone, Mail, MapPin, Clock, CheckCircle, ArrowRight } from "lucide-react";

export default function AdmissionsPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const programs = [
    {
      name: "B.Tech Programs",
      duration: "4 Years",
      seats: "240",
      eligibility: "10+2 with 45% PCM",
      deadline: "Jun 30, 2025"
    },
    {
      name: "M.Tech Programs",
      duration: "2 Years",
      seats: "120",
      eligibility: "B.Tech with 50%",
      deadline: "Jul 15, 2025"
    },
    {
      name: "MBA",
      duration: "2 Years",
      seats: "180",
      eligibility: "Bachelor's with 50%",
      deadline: "Jul 10, 2025"
    }
  ];

  const admissionSteps = [
    { step: 1, title: "Application", desc: "Fill online form", duration: "15 mins" },
    { step: 2, title: "Document Upload", desc: "Upload required docs", duration: "1 day" },
    { step: 3, title: "Application Review", desc: "Verification process", duration: "3-5 days" },
    { step: 4, title: "Admission Test", desc: "Entrance exam", duration: "2 hours" },
    { step: 5, title: "Interview", desc: "Personal interaction", duration: "30 mins" },
    { step: 6, title: "Final Offer", desc: "Admission letter", duration: "2 days" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/50 py-12 px-6">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
          <Calendar className="w-4 h-4 mr-2" />
          2025 Admissions Open
        </div>
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
          Admissions
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Begin your engineering journey at AMC - Where innovation meets excellence.
          Join 10,000+ students shaping the future of technology.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Actions */}
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/30 shadow-lg">
            <h3 className="font-bold text-slate-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/apply" className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 group">
                <span className="font-semibold">Apply Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="flex items-center justify-between w-full p-3 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
                <span className="font-medium text-slate-700">Download Brochure</span>
                <Download className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
              </button>
              <button className="flex items-center justify-between w-full p-3 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
                <span className="font-medium text-slate-700">Fee Structure</span>
                <Download className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
              </button>
            </div>
          </div>

          {/* Important Dates */}
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/30 shadow-lg">
            <h3 className="font-bold text-slate-800 mb-4">Important Dates</h3>
            <div className="space-y-3">
              {[
                { event: "Application Start", date: "Jan 15, 2025" },
                { event: "Early Bird Deadline", date: "Mar 31, 2025" },
                { event: "Entrance Test", date: "Apr 20, 2025" },
                { event: "Final Deadline", date: "Jun 30, 2025" },
                { event: "Classes Begin", date: "Aug 1, 2025" }
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center p-2 hover:bg-blue-50/50 rounded-lg transition-colors">
                  <span className="text-sm text-slate-600">{item.event}</span>
                  <span className="text-sm font-medium text-blue-600">{item.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold mb-4">Need Help?</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91-80-2843 7124</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4" />
                <span className="text-sm">admissions@AMC.edu</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Mukhtagangotri Road</span>
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors duration-300 text-sm font-medium">
              Schedule Campus Visit
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Program Highlights */}
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Programs Offered</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {programs.map((program, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 hover:border-blue-200 transition-all duration-300 hover:shadow-md">
                  <h3 className="font-bold text-slate-800 mb-3">{program.name}</h3>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-medium">{program.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seats:</span>
                      <span className="font-medium">{program.seats}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Eligibility:</span>
                      <span className="font-medium text-blue-600">{program.eligibility}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Deadline:</span>
                      <span className="font-medium text-red-600">{program.deadline}</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm font-medium">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Admission Process */}
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Admission Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {admissionSteps.map((step, index) => (
                <div key={index} className="relative text-center p-6 bg-white rounded-xl border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm mb-3">{step.desc}</p>
                  <div className="flex items-center justify-center text-xs text-slate-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {step.duration}
                  </div>
                  {index < admissionSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-slate-300"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility & Requirements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Eligibility Criteria */}
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/30 shadow-lg">
              <h3 className="text-xl font-bold text-slate-800 mb-4">📌 Eligibility Criteria</h3>
              <ul className="space-y-3">
                {[
                  "Pass in 10+2 or equivalent with Physics, Chemistry, and Mathematics",
                  "Minimum aggregate of 45% (40% for reserved categories)",
                  "Valid KCET / COMED-K / Management quota admission",
                  "Good academic record with no backlog"
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Documents */}
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/30 shadow-lg">
              <h3 className="text-xl font-bold text-slate-800 mb-4">📂 Required Documents</h3>
              <ul className="space-y-3">
                {[
                  "10th & 12th Mark Sheets",
                  "Entrance Exam Score Card (KCET/COMED-K)",
                  "Transfer & Migration Certificate",
                  "Passport-size Photographs",
                  "Identity Proof (Aadhaar/Passport)",
                  "Caste Certificate (if applicable)"
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scholarship Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">🎓 Scholarships Available</h2>
            <p className="mb-6 opacity-90">Merit-based scholarships up to 100% tuition fee waiver for outstanding students</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: "Merit Scholarship", amount: "Up to 50%", criteria: "95%+ in 12th" },
                { name: "Sports Scholarship", amount: "Up to 100%", criteria: "State/National level" },
                { name: "Need-based Scholarship", amount: "Up to 75%", criteria: "Family income < 5L" }
              ].map((scholarship, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="font-bold text-lg">{scholarship.amount}</div>
                  <div className="text-sm opacity-90">{scholarship.name}</div>
                  <div className="text-xs opacity-75 mt-1">{scholarship.criteria}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}