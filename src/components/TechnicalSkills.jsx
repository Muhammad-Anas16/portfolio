
import React from "react";

const TechnicalSkills = () => {
    const skills = [
        {
            category: "Programming Languages",
            icon: "💻",
            technologies: [
                "JavaScript (ES6+)",
                "SQL",
                "HTML5",
                "CSS3",
            ],
        },
        {
            category: "Frontend Development",
            icon: "🎨",
            technologies: [
                "React.js",
                "Next.js",
                "Tailwind CSS",
                "Redux Toolkit",
                "Responsive UI Development",
            ],
        },
        {
            category: "Backend Development",
            icon: "⚙️",
            technologies: [
                "Node.js",
                "Express.js",
                "REST API Development",
                "JWT Authentication",
                "API Integration",
            ],
        },
        {
            category: "Databases",
            icon: "🗄️",
            technologies: [
                "MongoDB",
                "SQL Databases",
                "Database Design",
                "CRUD Operations",
            ],
        },
        {
            category: "Tools & Deployment",
            icon: "🛠️",
            technologies: [
                "Git",
                "Vercel",
            ],
        },
        {
            category: "Additional Technologies",
            icon: "🚀",
            technologies: [
                "BACnet Integration",
                "AI API Integration",
                "Document Processing",
                "Authentication Systems",
            ],
        },
    ];

    return (
        <section
            id="skills"
            className="py-20 px-6 md:px-12 lg:px-20 bg-gray-950 text-white"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-14">
                    <p className="text-blue-500 font-semibold uppercase tracking-widest mb-3">
                        What I Work With
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold mb-5">
                        Technical <span className="text-blue-500">Skills</span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Technologies and tools I use to build modern, responsive,
                        and scalable full-stack web applications.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-gray-900 border border-gray-800
              rounded-2xl p-7 hover:border-blue-500
              transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Category */}
                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-3xl">
                                    {skill.icon}
                                </span>

                                <h3 className="text-xl font-semibold">
                                    {skill.category}
                                </h3>
                            </div>

                            {/* Technology Badges */}
                            <div className="flex flex-wrap gap-3">
                                {skill.technologies.map((technology, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-2 text-sm rounded-lg
                    bg-gray-800 text-gray-300
                    border border-gray-700
                    hover:bg-blue-600 hover:text-white
                    hover:border-blue-500
                    transition-all duration-300"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default TechnicalSkills;
