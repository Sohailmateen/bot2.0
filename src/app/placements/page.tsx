// app/placements/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { TrendingUp, Users, DollarSign, Award, Building2, Calendar, Download, ArrowRight, Star, Target } from "lucide-react";

export default function PlacementsPage() {
  const yearWiseData = {
    "2025": { placed: 850, average: 8.5, highest: 45, companies: 120 },
    "2023": { placed: 780, average: 7.8, highest: 38, companies: 105 },
    "2022": { placed: 720, average: 7.2, highest: 32, companies: 95 },
    "2021": { placed: 650, average: 6.5, highest: 28, companies: 85 }
  };

  type YearKey = keyof typeof yearWiseData;

  const [activeYear, setActiveYear] = useState<YearKey>("2025");
  const [activeDepartment, setActiveDepartment] = useState("all");

  const placementStats = {
    overall: {
      placementRate: 95,
      averagePackage: 8.5,
      highestPackage: 45,
      companiesVisited: 120,
      studentsPlaced: 850
    },
    byDepartment: {
      "CSE": { placementRate: 98, averagePackage: 12.5, studentsPlaced: 180 },
      "CSE-AIML": { placementRate: 99, averagePackage: 14.2, studentsPlaced: 115 },
      "CSE-DS": { placementRate: 97, averagePackage: 13.8, studentsPlaced: 85 },
      "ISE": { placementRate: 96, averagePackage: 9.5, studentsPlaced: 110 },
      "ECE": { placementRate: 94, averagePackage: 8.2, studentsPlaced: 105 },
      "EEE": { placementRate: 92, averagePackage: 7.8, studentsPlaced: 80 },
      "Civil": { placementRate: 90, averagePackage: 6.5, studentsPlaced: 75 },
      "Mechanical": { placementRate: 91, averagePackage: 7.2, studentsPlaced: 90 }
    }
  };

  const topRecruiters = [
    { name: "Microsoft", logo: "🔷", packages: "25-45 LPA", hires: 15 },
    { name: "Amazon", logo: "📦", packages: "22-40 LPA", hires: 20 },
    { name: "Google", logo: "🔍", packages: "30-50 LPA", hires: 8 },
    { name: "Infosys", logo: "💡", packages: "6-12 LPA", hires: 45 },
    { name: "TCS", logo: "⚙️", packages: "5-10 LPA", hires: 50 },
    { name: "Wipro", logo: "🌟", packages: "5.5-11 LPA", hires: 40 },
    { name: "IBM", logo: "🔵", packages: "8-15 LPA", hires: 25 },
    { name: "Accenture", logo: "🎯", packages: "7-14 LPA", hires: 35 },
    { name: "Cognizant", logo: "👁️", packages: "6.5-13 LPA", hires: 30 },
    { name: "Capgemini", logo: "🔷", packages: "6-12 LPA", hires: 28 },
    { name: "Intel", logo: "🔴", packages: "20-35 LPA", hires: 12 },
    { name: "NVIDIA", logo: "🟢", packages: "25-42 LPA", hires: 10 }
  ];


  const successStories = [
    {
      name: "Rahul Sharma",
      department: "CSE-AIML",
      company: "Google",
      package: "45 LPA",
      image: "👨‍💻",
      quote: "AMC's training program prepared me for top tech interviews"
    },
    {
      name: "Priya Patel",
      department: "ECE",
      company: "Intel",
      package: "32 LPA",
      image: "👩‍🔬",
      quote: "The placement cell provided excellent mentorship and guidance"
    },
    {
      name: "Arjun Kumar",
      department: "Mechanical",
      company: "Tesla",
      package: "28 LPA",
      image: "👨‍🏭",
      quote: "Industry projects at AMC gave me the practical experience needed"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/50 py-12 px-6">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
          <TrendingUp className="w-4 h-4 mr-2" />
          95% Placement Record • Highest Package: ₹45 LPA
        </div>
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
          Placements & Careers
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Launch your career with AMC's exceptional placement opportunities.
          Join 850+ students placed in top companies with record-breaking packages.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {[
            { icon: TrendingUp, label: "Placement Rate", value: `${placementStats.overall.placementRate}%`, color: "from-green-500 to-emerald-500" },
            { icon: DollarSign, label: "Average Package", value: `₹${placementStats.overall.averagePackage}L`, color: "from-blue-500 to-cyan-500" },
            { icon: Award, label: "Highest Package", value: `₹${placementStats.overall.highestPackage}L`, color: "from-purple-500 to-pink-500" },
            { icon: Building2, label: "Companies Visited", value: placementStats.overall.companiesVisited, color: "from-orange-500 to-red-500" },
            { icon: Users, label: "Students Placed", value: placementStats.overall.studentsPlaced, color: "from-indigo-500 to-purple-500" }
          ].map((stat, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/30 shadow-lg text-center group hover:shadow-xl transition-all duration-300">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Year-wise Performance */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg mb-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-4 lg:mb-0">Year-wise Placement Performance</h2>
            <div className="flex space-x-2">
              {(Object.keys(yearWiseData) as YearKey[]).map((year) => (
                <button
                  key={year}
                  onClick={() => setActiveYear(year)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activeYear === year
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-blue-300"
                    }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Students Placed", value: yearWiseData[activeYear].placed, icon: Users },
              { label: "Average Package (LPA)", value: yearWiseData[activeYear].average, icon: DollarSign },
              { label: "Highest Package (LPA)", value: yearWiseData[activeYear].highest, icon: Award },
              { label: "Companies Visited", value: yearWiseData[activeYear].companies, icon: Building2 }
            ].map((item, index) => (
              <div key={index} className="text-center p-4 bg-blue-50/50 rounded-xl">
                <item.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-slate-800">{item.value}</div>
                <div className="text-sm text-slate-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Department-wise Performance */}
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Department-wise Placement Statistics</h2>
            <div className="space-y-4">
              {Object.entries(placementStats.byDepartment).map(([dept, stats]) => (
                <div key={dept} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-xl hover:bg-blue-50/50 transition-colors duration-300">
                  <div>
                    <div className="font-semibold text-slate-800">{dept}</div>
                    <div className="text-sm text-slate-600">{stats.studentsPlaced} students placed</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600">{stats.placementRate}%</div>
                    <div className="text-sm text-slate-600">₹{stats.averagePackage}L avg</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Recruiters */}
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">🏢 Top Recruiters</h2>
            <div className="grid grid-cols-2 gap-3">
              {topRecruiters.slice(0, 8).map((recruiter, index) => (
                <div key={index} className="p-3 bg-white border border-slate-200 rounded-xl text-center hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">{recruiter.logo}</div>
                  <div className="font-semibold text-slate-800 text-sm mb-1">{recruiter.name}</div>
                  <div className="text-xs text-slate-600">{recruiter.packages}</div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors duration-300 text-sm font-medium">
              View All {topRecruiters.length}+ Companies
            </button>
          </div>
        </div>

        {/* Success Stories */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-2xl mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">🎓 Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300">
                <div className="text-4xl mb-3">{story.image}</div>
                <h3 className="font-bold text-lg mb-1">{story.name}</h3>
                <div className="text-sm opacity-90 mb-2">{story.department} → {story.company}</div>
                <div className="text-lg font-bold text-yellow-300 mb-3">{story.package}</div>
                <p className="text-sm opacity-80 italic">"{story.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Process & Training */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">📈 Placement Process</h2>
            <div className="space-y-3">
              {[
                "Pre-placement talks and company presentations",
                "Resume building and profile verification",
                "Aptitude tests and technical interviews",
                "Group discussions and HR rounds",
                "Final selection and offer letters"
              ].map((step, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="text-slate-700">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">🎯 Training Programs</h2>
            <div className="space-y-3">
              {[
                "Aptitude and technical test preparation",
                "Coding bootcamps and hackathons",
                "Soft skills and communication training",
                "Mock interviews with industry experts",
                "Resume writing and LinkedIn profile optimization"
              ].map((program, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Target className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  <span className="text-slate-700">{program}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Ready to Launch Your Career?</h2>
            <p className="text-slate-600 mb-6">Join AMC and become part of our success story</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/admissions"
                className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Apply for Admission
              </Link>
              <Link
                href="/chat"
                className="inline-flex items-center px-8 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:border-blue-300 hover:text-blue-600 transition-all duration-300"
              >
                <Users className="w-5 h-5 mr-2" />
                Chat with Placement Cell
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}