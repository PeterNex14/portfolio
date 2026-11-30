"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
    FaAndroid,
    FaChartLine,
    FaNetworkWired,
    FaShieldHalved,
} from "react-icons/fa6";

interface Certification {
    title: string;
    issuer: string;
    date: string;
    icon: ReactNode;
}

export default function CertificationsSection() {
    const certifications: Certification[] = [
        {
            title: "Google Data Analytics Professional Certificate",
            issuer: "Coursera",
            date: "Aug 2026",
            icon: <FaChartLine className="w-7 h-7 text-blue-500" />,
        },
        {
            title: "AI Android Developer Expert Level",
            issuer: "IDCamp 2025 by Dicoding",
            date: "Aug 2026",
            icon: <FaAndroid className="w-7 h-7 text-emerald-500" />,
        },
        {
            title: "Networking Basics",
            issuer: "Cisco Networking Academy",
            date: "Apr 2026",
            icon: <FaNetworkWired className="w-7 h-7 text-sky-500" />,
        },
        {
            title: "Introduction to Cybersecurity",
            issuer: "Cisco Networking Academy",
            date: "Apr 2026",
            icon: <FaShieldHalved className="w-7 h-7 text-indigo-500" />,
        },
    ];

    return (
        <section id="certifications" className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
            <div className="max-w-5xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-sans text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 inline-block">
                        Certifications
                    </h2>
                    <div className="mt-4 w-24 h-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {certifications.map((cert, i) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative flex flex-col p-6 sm:p-7 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-5">
                                <div className="p-3 bg-gray-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                    {cert.icon}
                                </div>
                                <span className="text-xs font-mono font-bold text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                                    {cert.date}
                                </span>
                            </div>
                            
                            <h3 className="font-sans text-xl font-bold text-gray-900 mb-2 leading-snug">
                                {cert.title}
                            </h3>
                            <p className="font-mono text-sm font-medium text-gray-500 mt-auto pt-2">
                                Issued by {cert.issuer}
                            </p>

                            {/* Hover accent edge */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent group-hover:via-emerald-400 transition-all duration-500 rounded-b-3xl" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
