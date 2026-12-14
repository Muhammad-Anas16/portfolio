
import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiArrowUpRight,
  FiExternalLink,
  // FiSparkles,
  FiFileText,
  FiGlobe,
} from "react-icons/fi";
import { IoSparklesSharp } from "react-icons/io5";

import { FaGithub } from "react-icons/fa";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Project data
const projects = [
  {
    id: 1,
    number: "01",
    title: "AI Marketing Assistant",
    category: "AI & Full Stack",
    description:
      "An AI-powered SaaS platform that generates marketing content. Built with a focus on secure authentication, real-time AI content generation, optimized API routes, and scalable application architecture.",
    technologies: [
      "Next.js",
      "Redux Toolkit",
      "MongoDB",
      "AI APIs",
    ],
    icon: IoSparklesSharp,
    accent: "from-indigo-500/20 to-purple-500/10",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 2,
    number: "02",
    title: "AI PDF & Image Summarizer",
    category: "AI & Full Stack",
    description:
      "An intelligent document-processing application that extracts and summarizes information from PDFs and images using AI APIs, with efficient backend processing and data storage.",
    technologies: [
      "Next.js",
      "Node.js",
      "MongoDB",
      "AI APIs",
    ],
    icon: FiFileText,
    accent: "from-cyan-500/20 to-blue-500/10",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 3,
    number: "03",
    title: "Personal Portfolio Website",
    category: "Frontend",
    description:
      "A modern, responsive developer portfolio showcasing technical skills, projects, and certifications with clean UI/UX, smooth interactions, and optimized performance.",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
    ],
    icon: FiGlobe,
    accent: "from-violet-500/20 to-indigo-500/10",
    liveUrl: "https://m-anas-portfolio.vercel.app/",
    githubUrl: "",
    featured: false,
  },
];

const categories = [
  "All Projects",
  "AI & Full Stack",
  "Frontend",
];

// Spotlight hover card
const SpotlightCard = ({ children }) => {
  const [position, setPosition] = useState({
    x: 50,
    y: 50,
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="group relative h-full overflow-hidden rounded-2xl"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(350px circle at ${position.x}px ${position.y}px, rgba(99,102,241,0.16), transparent 70%)`,
        }}
      />

      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10 transition-colors duration-300 group-hover:border-indigo-400/40" />

      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

// Project card
const ProjectCard = ({ project, index }) => {
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.12,
      }}
      className="h-full"
    >
      <SpotlightCard>
        <Card className="h-full border-0 bg-[#111113]/90 text-white shadow-none">
          <CardContent className="flex h-full flex-col p-6 sm:p-7">

            {/* Project visual */}
            <div
              className={`relative mb-7 flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${project.accent}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

              <div className="relative flex size-20 items-center justify-center rounded-2xl border border-white/15 bg-black/30 text-white shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                <Icon size={38} strokeWidth={1.4} />
              </div>

              <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-xs text-zinc-300 backdrop-blur-md">
                PROJECT / {project.number}
              </span>

              <FiArrowUpRight
                size={20}
                className="absolute right-4 top-4 text-zinc-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </div>

            {/* Category */}
            <div className="mb-4 flex items-center justify-between">
              <Badge
                variant="outline"
                className="border-indigo-400/30 bg-indigo-500/10 text-indigo-300"
              >
                {project.category}
              </Badge>

              {project.featured && (
                <span className="text-xs font-medium text-emerald-400">
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="mb-3 text-xl font-semibold tracking-tight transition-colors group-hover:text-indigo-300">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mb-7 flex-1 text-sm leading-7 text-zinc-400">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mb-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="border border-white/5 bg-white/[0.05] text-xs font-normal text-zinc-300 hover:bg-white/10"
                >
                  {tech}
                </Badge>
              ))}
            </div>

            {/* Project links */}
            {(project.liveUrl || project.githubUrl) && (
              <div className="flex items-center gap-3 border-t border-white/10 pt-5">

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
                  >
                    <FiExternalLink size={15} />
                    Live Demo
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    <FaGithub size={16} />
                    Source Code
                  </a>
                )}

              </div>
            )}

          </CardContent>
        </Card>
      </SpotlightCard>
    </motion.div>
  );
};

// Main Projects Section
const Projects = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
        (project) => project.category === activeCategory
      );

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080808] px-5 py-24 text-white sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-indigo-300"
          >
            My Recent Work
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Projects That
            <span className="block bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Showcase My Skills
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
            A selection of applications I've built using modern web
            technologies, AI integrations, and full-stack development.
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${activeCategory === category
                  ? "border-indigo-400 bg-indigo-500/15 text-indigo-300"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </motion.div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-zinc-500">
            Have an interesting project in mind?
          </p>

          <a
            href="#contact"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors hover:text-cyan-300"
          >
            Let's work together
            <FiArrowUpRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
