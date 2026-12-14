
import React from "react";
import { Briefcase, Calendar, MapPin, ArrowUpRight } from "lucide-react";

const Experience = () => {
    const experiences = [
        {
            id: 1,
            company: "Eco Technologies",
            position: "Full Stack Developer",
            employmentType: "Professional Experience",
            location: "Karachi, Pakistan",
            duration: "August 2026 — August 2026 — November 2026",
            description:
                "Working on real-world enterprise applications, contributing to the development of Energy Management and Plant Maintenance Systems.",
            responsibilities: [
                "Contributing to the development of an Energy Management System (EMS) and Plant Maintenance System.",
                "Working with BACnet building automation protocols to access and integrate real-time plant data.",
                "Working with SQL databases and REST APIs to manage, transfer, and display operational data.",
                "Developing and integrating backend APIs with user-facing frontend interfaces.",
                "Troubleshooting real-world technical challenges while collaborating in a professional development environment."
            ],
            technologies: [
                "React.js",
                "Node.js",
                "Express.js",
                "SQL",
                "REST APIs",
                "BACnet"
            ],
            current: false
        },
        {
            id: 2,
            company: "Saylani Mass IT Training (SMIT)",
            position: "Full Stack Developer",
            employmentType: "Personal Projects",
            location: "Karachi, Pakistan",
            duration: "August 2024 — August 2025",
            description:
                "Developed multiple full-stack web applications while building practical expertise in modern web development and the MERN stack.",
            responsibilities: [
                "Built full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
                "Implemented secure user authentication systems using JWT.",
                "Developed and integrated REST APIs for application functionality.",
                "Created responsive and user-friendly interfaces using Tailwind CSS.",
                "Managed project version control using Git and GitHub.",
                "Deployed web applications using Vercel."
            ],
            technologies: [
                "MongoDB",
                "Express.js",
                "React.js",
                "Node.js",
                "Next.js",
                "Tailwind CSS",
                "JWT",
                "Git",
                "Vercel"
            ],
            current: false
        }
    ];

    return (
        <section
            id="experience"
            className="py-20 px-5 md:px-10 lg:px-20 bg-gray-950 text-white"
        >
            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <span className="text-sm uppercase tracking-[4px] text-blue-500 font-semibold">
                        My Journey
                    </span>

                    <h2 className="text-3xl md:text-5xl font-bold mt-4">
                        Work <span className="text-blue-500">Experience</span>
                    </h2>

                    <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-relaxed">
                        My professional journey, hands-on experience, and continuous
                        growth as a Full Stack Developer.
                    </p>
                </div>

                {/* Experience Timeline */}
                <div className="relative border-l-2 border-blue-500/30 ml-3 md:ml-6 space-y-12">

                    {experiences.map((experience) => (
                        <div
                            key={experience.id}
                            className="relative pl-8 md:pl-12"
                        >

                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-950 shadow-lg shadow-blue-500/40" />

                            {/* Experience Card */}
                            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1">

                                {/* Header */}
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

                                    <div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <Briefcase className="text-blue-500" size={20} />

                                            <span className="text-blue-400 text-sm font-medium">
                                                {experience.employmentType}
                                            </span>
                                        </div>

                                        <h3 className="text-xl md:text-2xl font-bold">
                                            {experience.position}
                                        </h3>

                                        <p className="text-gray-300 mt-2 font-medium">
                                            {experience.company}
                                        </p>
                                    </div>

                                    {experience.current && (
                                        <span className="w-fit px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/20">
                                            Currently Working
                                        </span>
                                    )}

                                </div>

                                {/* Duration and Location */}
                                <div className="flex flex-wrap gap-5 mt-5 text-sm text-gray-400">

                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className="text-blue-400" />
                                        {experience.duration}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <MapPin size={16} className="text-blue-400" />
                                        {experience.location}
                                    </div>

                                </div>

                                {/* Description */}
                                <p className="text-gray-400 leading-relaxed mt-6">
                                    {experience.description}
                                </p>

                                {/* Responsibilities */}
                                <div className="mt-7">
                                    <h4 className="text-white font-semibold mb-4">
                                        Key Responsibilities & Contributions
                                    </h4>

                                    <ul className="space-y-3">
                                        {experience.responsibilities.map((item, index) => (
                                            <li
                                                key={index}
                                                className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed"
                                            >
                                                <span className="text-blue-500 mt-1">▹</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technologies */}
                                <div className="mt-7">
                                    <h4 className="text-white font-semibold mb-4">
                                        Technologies & Tools
                                    </h4>

                                    <div className="flex flex-wrap gap-2">
                                        {experience.technologies.map((tech, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1.5 text-xs rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Experience;
