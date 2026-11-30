"use client";

import { motion } from "framer-motion";

export default function ExperienceSection() {
    const experiences = [
        {
            role: "Customer Support Engineer (On-site)",
            company: "PT Visionet Data International",
            period: "3-Month Contract · Manado",
            description: [
                "Provided dedicated enterprise IT managed services and tier-2/tier-3 technical incident escalation, analyzing root causes and delivering rapid resolutions for complex hardware, software, and network incidents.",
                "Proactively monitored system health and operational infrastructure to identify performance bottlenecks, successfully mitigating risks and preventing critical service downtime.",
                "Guided enterprise clients through systematic troubleshooting workflows while creating comprehensive resolution documentation and standard operating procedures (SOPs) to ensure strict adherence to Service Level Agreements (SLAs)."
            ]
        },
        {
            role: "Software Developer Intern (Hybrid)",
            company: "Renify",
            period: "July 2024 – September 2024",
            description: [
                "Successfully developed and launched the company's official profile website utilizing WordPress, optimizing external communication.",
                "Collaborated cross-functionally on the initial design phase for a new Document Manager web project.",
                "Designed a logical and intuitive user flow for document management, improving internal stakeholder usability."
            ]
        },
        {
            role: "Head of the Organizing Committee TechoFest 2024",
            company: "UNSRAT IT Community",
            period: "April 2024 – November 2024",
            description: [
                "Successfully led and managed six core divisions ensuring team synergy and execution of all event stages.",
                "Directed the successful organization of the Clash of Informatics competition, significantly increasing participant engagement.",
                "Oversaw the Public Relation and Content Creator divisions to build event brand awareness."
            ]
        },
        {
            role: "Assistant Lecturer (Hybrid)",
            company: "Sam Ratulangi University",
            period: "September 2023 – November 2023",
            description: [
                "Collaborated on large-scale technical instruction supporting the Database Practicum (300 students) and the Algorithm Practicum.",
                "Delivered foundational technical content for core Database Concepts and Algorithm & Programming fundamentals.",
                "Optimized learning processes through the creation and management of online schedules for assistance and live technical demos."
            ]
        },
        {
            role: "Assistant Dev Leads & UI/UX Designer at TechoFest 2023",
            company: "UNSRAT IT Community",
            period: "September 2023 – November 2023",
            description: [
                "Facilitated daily scrum meetings for a cross-functional team of 46 members, ensuring project alignment.",
                "Drove a user-centric design strategy by conducting User Research to identify and synthesize user needs.",
                "Created and delivered key digital assets, including wireframes, interactive prototypes, and final visual designs."
            ]
        },
        {
            role: "Co-Founder & Graphic Design",
            company: "XZIGHT Organizer",
            period: "April 2020 – August 2020",
            description: [
                "Co-founded and led the operational execution for 6 online esports tournaments.",
                "Directly managed event budgets and financials, successfully implementing cost-effective solutions.",
                "Developed and executed targeted digital marketing strategies across social media."
            ]
        },
    ];

    return (
        <section id="experience" className="relative w-full flex flex-col px-4 sm:px-6 py-20 bg-gray-50/50">
            {/* Background Aesthetics */}
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-gradient-to-b from-orange-100 to-transparent opacity-60 rounded-full blur-[100px] pointer-events-none -z-10" />
            <div className="absolute bottom-20 left-0 w-[50%] h-[30%] bg-gradient-to-tr from-blue-100 to-transparent opacity-60 rounded-full blur-[120px] pointer-events-none -z-10" />

            <div className="max-w-6xl mx-auto w-full">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-sans text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 inline-block">
                        Experience
                    </h2>
                    <div className="mt-4 w-24 h-1.5 bg-gradient-to-r from-orange-500 to-rose-500 rounded-full mx-auto" />
                </motion.div>

                <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {experiences.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: i * 0.15,
                                ease: "easeOut",
                            }}
                            viewport={{ once: true }}
                            className="group relative flex flex-col p-6 sm:p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 z-10 overflow-hidden"
                        >
                            {/* Decorative Top Accent */}
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-gray-200 to-gray-200 group-hover:from-orange-500 group-hover:to-rose-500 transition-colors duration-500" />
                            
                            <h3 className="font-sans text-2xl font-bold text-gray-900 mb-1">{item.company}</h3>
                            <p className="font-mono text-sm sm:text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500 mb-2">{item.role}</p>
                            <span className="inline-block px-3 py-1 mb-6 text-xs font-mono font-medium text-gray-500 bg-gray-100 rounded-full w-max">
                                {item.period}
                            </span>
                            
                            <div className="flex flex-col gap-3">
                                {item.description.map((desc, j) => (
                                    <div key={j} className="flex flex-row gap-3 items-start group/item">
                                        <div className="mt-1.5 w-1.5 h-1.5 bg-gray-300 group-hover/item:bg-orange-500 rounded-full shrink-0 transition-colors" />
                                        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
