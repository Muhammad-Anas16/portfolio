import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Smartphone,
  Database,
  Layers3,
  Workflow,
  ArrowUpRight,
  Check,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

const services = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building complete web applications with modern frontend and backend technologies, focused on performance and scalability.",
    icon: Code2,
    technologies: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Creating responsive, interactive, and accessible user interfaces with clean architecture and smooth user experiences.",
    icon: Palette,
    technologies: ["React", "JavaScript", "Tailwind CSS", "Shadcn UI"],
  },
  {
    number: "03",
    title: "Backend Development",
    description:
      "Developing secure REST APIs, server-side logic, authentication systems, and reliable database integrations.",
    icon: Database,
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
  },
  {
    number: "04",
    title: "Responsive Web Design",
    description:
      "Making websites look and work beautifully across mobile phones, tablets, laptops, and desktop screens.",
    icon: Smartphone,
    technologies: ["Responsive UI", "Tailwind CSS", "CSS3"],
  },
  {
    number: "05",
    title: "API Integration",
    description:
      "Connecting frontend applications with backend services and third-party APIs for seamless data flow.",
    icon: Workflow,
    technologies: ["REST APIs", "Axios", "JSON", "JWT"],
  },
  {
    number: "06",
    title: "Web Application Development",
    description:
      "Turning ideas into practical web applications with reusable components, maintainable code, and thoughtful architecture.",
    icon: Layers3,
    technologies: ["MERN Stack", "Git", "Vite", "Deployment"],
  },
];

const SpotlightCard = ({ children, className = "" }) => {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  return (
    <div
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();

        setPosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }}
      className={`group relative h-full overflow-hidden rounded-2xl ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(350px circle at ${position.x}px ${position.y}px, rgba(99,102,241,0.16), transparent 70%)`,
        }}
      />

      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10 transition-colors duration-300 group-hover:border-indigo-400/40" />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

const Services = () => {
  return (
    <section
      id="services"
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
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-indigo-300"
          >
            What I Offer
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Services That Bring
            <span className="block bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Ideas to Life
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
            I build modern, scalable, and user-focused digital solutions that
            help turn your ideas into reality.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                }}
                className="h-full"
              >
                <SpotlightCard>
                  <Card className="h-full border-0 bg-[#111113]/90 text-white shadow-none">
                    <CardContent className="flex h-full flex-col p-6 sm:p-7">
                      <div className="mb-8 flex items-center justify-between">
                        <div className="flex size-12 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 transition duration-300 group-hover:scale-110 group-hover:bg-indigo-500/20">
                          <Icon size={23} />
                        </div>

                        <span className="font-mono text-sm text-zinc-600">
                          / {service.number}
                        </span>
                      </div>

                      <h3 className="mb-3 text-xl font-semibold tracking-tight">
                        {service.title}
                      </h3>

                      <p className="mb-7 flex-1 text-sm leading-7 text-zinc-400">
                        {service.description}
                      </p>

                      <div className="mb-5 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="border border-white/5 bg-white/[0.05] text-xs font-normal text-zinc-300 hover:bg-white/10"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-medium text-indigo-300">
                        <Check size={14} />
                        <span>Clean & scalable solutions</span>
                        <ArrowUpRight
                          size={15}
                          className="ml-auto transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;