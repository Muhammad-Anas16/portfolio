
import React from "react";
import { FaGraduationCap, FaCertificate, FaCalendarAlt, FaAward } from "react-icons/fa";

const Education = () => {
    const education = [
        {
            degree: "Full Stack Development",
            institution: "Saylani Mass IT Training (SMIT)",
            duration: "2024 - 2025",
            description:
                "Completed professional training in modern full-stack web development, focusing on building applications using the MERN stack.",
            icon: <FaGraduationCap />,
        },
        {
            degree: "Intermediate",
            institution: "Govt Boys College, Karachi",
            duration: "2022 - 2024",
            description:
                "Completed intermediate education, developing a strong academic foundation.",
            icon: <FaGraduationCap />,
        },
        {
            degree: "Matriculation",
            institution: "The Citizens Foundation, Karachi",
            duration: "2020 - 2022",
            description:
                "Completed secondary school education.",
            icon: <FaGraduationCap />,
        },
    ];

    const certifications = [
        {
            title: "Modern Full Stack Development",
            organization: "Saylani Mass I.T Training (SMIT)",
            duration: "August 2024 - July 2025",
            status: "Certified",
            description:
                "Professional training in full-stack web development, covering modern frontend and backend technologies.",
            icon: <FaCertificate />,
        },
    ];

    return (
        <section
            id="education"
            className="py-20 px-6 md:px-12 lg:px-20 bg-gray-950 text-white"
        >
            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <span className="text-blue-500 font-semibold tracking-widest uppercase text-sm">
                        My Background
                    </span>

                    <h2 className="text-3xl md:text-5xl font-bold mt-3">
                        Education <span className="text-blue-500">&</span> Certifications
                    </h2>

                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                        My academic journey and professional training that helped me
                        build a strong foundation in software development.
                    </p>
                </div>

                {/* Education & Certifications Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Education */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <FaGraduationCap className="text-blue-500" />
                            Education
                        </h3>

                        <div className="space-y-6">
                            {education.map((item, index) => (
                                <div
                                    key={index}
                                    className="relative p-6 rounded-xl border border-gray-800 bg-gray-900 hover:border-blue-500 transition-all duration-300"
                                >
                                    <div className="flex items-start gap-4">

                                        <div className="text-blue-500 text-2xl mt-1">
                                            {item.icon}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-wrap justify-between gap-2">
                                                <h4 className="text-lg font-semibold">
                                                    {item.degree}
                                                </h4>

                                                <span className="text-sm text-blue-400 flex items-center gap-2">
                                                    <FaCalendarAlt />
                                                    {item.duration}
                                                </span>
                                            </div>

                                            <p className="text-gray-300 mt-2">
                                                {item.institution}
                                            </p>

                                            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <FaAward className="text-blue-500" />
                            Certifications
                        </h3>

                        <div className="space-y-6">
                            {certifications.map((item, index) => (
                                <div
                                    key={index}
                                    className="p-6 rounded-xl border border-gray-800 bg-gray-900 hover:border-blue-500 transition-all duration-300"
                                >
                                    <div className="flex items-start gap-4">

                                        <div className="text-blue-500 text-2xl mt-1">
                                            {item.icon}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-wrap justify-between gap-2">
                                                <h4 className="text-lg font-semibold">
                                                    {item.title}
                                                </h4>

                                                <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400">
                                                    {item.status}
                                                </span>
                                            </div>

                                            <p className="text-gray-300 mt-2">
                                                {item.organization}
                                            </p>

                                            <p className="text-blue-400 text-sm mt-2">
                                                {item.duration}
                                            </p>

                                            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Education;
