"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    ArrowRight,
    Mail,
    MapPin,
    Phone
} from "lucide-react";

const footerLinks = {
    academics: [
        { name: "Undergraduate", href: "/courses/ug" },
        { name: "Postgraduate", href: "/courses/pg" },
        { name: "Departments", href: "/departments" },
        { name: "Research", href: "/research" },
        { name: "Library", href: "/library" },
    ],
    admissions: [
        { name: "How to Apply", href: "/admissions/apply" },
        { name: "Fee Structure", href: "/admissions/fees" },
        { name: "Scholarships", href: "/admissions/scholarships" },
        { name: "Campus Tour", href: "/campus-tour" },
        { name: "International", href: "/international" },
    ],
    company: [
        { name: "About AMC", href: "/about" },
        { name: "Leadership", href: "/leadership" },
        { name: "Careers", href: "/careers" },
        { name: "News & Press", href: "/news" },
        { name: "Contact Us", href: "/contact" },
    ]
};

const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
];

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-[#0E0F13] border-t border-slate-100 dark:border-white/5 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-2 group w-fit">
                            <div className="w-10 h-10 bg-[#1B4CFF] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
                                A
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                                    AMC
                                </span>
                                <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Engineering College</span>
                            </div>
                        </Link>

                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
                            Empowering the next generation of engineers with world-class infrastructure, industry-aligned curriculum, and global exposure.
                        </p>

                        <div className="flex flex-col gap-4 mt-2">
                            <div className="flex items-start gap-3 text-slate-500 dark:text-slate-400 text-sm">
                                <MapPin className="w-5 h-5 text-[#1B4CFF] shrink-0 mt-0.5" />
                                <span>Bannerghatta Road, Bengaluru,<br />Karnataka - 560083</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm">
                                <Phone className="w-5 h-5 text-[#1B4CFF] shrink-0" />
                                <span>+919902044114</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm">
                                <Mail className="w-5 h-5 text-[#1B4CFF] shrink-0" />
                                <span>admissions@amceducation.in</span>
                            </div>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-6">Academics</h4>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.academics.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#1B4CFF] transition-colors inline-flex items-center gap-1 group"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-6">Admissions</h4>
                        <ul className="flex flex-col gap-3">
                            {footerLinks.admissions.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#1B4CFF] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div className="lg:col-span-4">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-6">Stay Connected</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                            Subscribe to our newsletter for the latest updates on admissions, events, and research breakthroughs.
                        </p>

                        <form className="relative flex items-center mb-8">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-900 dark:text-white outline-none focus:border-[#1B4CFF] transition-colors"
                            />
                            <button
                                type="button"
                                className="absolute right-2 p-1.5 bg-[#1B4CFF] hover:bg-[#153BC9] text-white rounded-lg transition-colors"
                            >
                                <ArrowRight size={16} />
                            </button>
                        </form>

                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-[#1B4CFF] hover:text-white transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-slate-400">
                        &copy; {new Date().getFullYear()} AMC Engineering College. All rights reserved. VTU Affiliated • AICTE Approved
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-xs text-slate-400 hover:text-[#1B4CFF] transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-xs text-slate-400 hover:text-[#1B4CFF] transition-colors">
                            Terms of Use
                        </Link>
                        <Link href="/sitemap" className="text-xs text-slate-400 hover:text-[#1B4CFF] transition-colors">
                            Sitemap
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}