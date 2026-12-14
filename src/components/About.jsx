// import { motion } from "framer-motion";

// import {
//   ArrowDown,
//   ArrowUpRight,
//   BriefcaseBusiness,
//   Code2,
//   Database,
//   GraduationCap,
//   Layers3,
//   Rocket,
// } from "lucide-react";

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";

// import { Spotlight } from "@/components/ui/spotlight";

// // ==========================================
// // DATA
// // ==========================================

// const skills = [
//   "JavaScript (ES6+)",
//   "React.js",
//   "Next.js",
//   "Node.js",
//   "Express.js",
//   "MongoDB",
//   "SQL",
//   "Tailwind CSS",
//   "Redux Toolkit",
//   "REST APIs",
//   "JWT Authentication",
//   "BACnet Integration",
// ];

// const highlights = [
//   {
//     icon: BriefcaseBusiness,
//     value: "3 Months",
//     label: "Industry Internship",
//   },
//   {
//     icon: Rocket,
//     value: "3",
//     label: "Featured Projects",
//   },
//   {
//     icon: Code2,
//     value: "MERN",
//     label: "Full Stack Development",
//   },
// ];

// const expertise = [
//   {
//     icon: Code2,
//     title: "Frontend Development",
//     description:
//       "Building responsive, accessible and interactive interfaces using React, Next.js and Tailwind CSS.",
//     technologies: ["React", "Next.js", "Tailwind CSS"],
//   },
//   {
//     icon: Database,
//     title: "Backend Development",
//     description:
//       "Developing REST APIs, authentication systems and database-driven applications.",
//     technologies: ["Node.js", "Express.js", "MongoDB", "SQL"],
//   },
//   {
//     icon: Layers3,
//     title: "Full Stack Solutions",
//     description:
//       "Connecting frontend experiences with scalable backend services and third-party APIs.",
//     technologies: ["MERN", "Redux Toolkit", "JWT"],
//   },
// ];

// // ==========================================
// // ANIMATION VARIANTS
// // ==========================================

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.12,
//     },
//   },
// };

// const itemVariants = {
//   hidden: {
//     opacity: 0,
//     y: 25,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.65,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// // ==========================================
// // ABOUT COMPONENT
// // ==========================================

// const About = () => {
//   const scrollToContact = () => {
//     document.getElementById("contact")?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//   };

//   return (
//     <section
//       id="about"
//       className="relative w-full scroll-mt-16 overflow-hidden bg-background py-24 sm:py-28 lg:py-32"
//     >
//       {/* Background Effects */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

//         <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
//       </div>

//       {/* Main Container */}
//       <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
//         {/* Section Heading */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//           className="mx-auto mb-16 max-w-3xl text-center"
//         >
//           <motion.div variants={itemVariants}>
//             <Badge
//               variant="outline"
//               className="mb-5 rounded-full px-4 py-1.5 text-primary"
//             >
//               About Me
//             </Badge>
//           </motion.div>

//           <motion.h2
//             variants={itemVariants}
//             className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
//           >
//             Turning Ideas Into
//             <span className="block bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
//               Digital Solutions.
//             </span>
//           </motion.h2>

//           <motion.p
//             variants={itemVariants}
//             className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
//           >
//             A little about who I am, what I build, and the technologies I use to
//             turn complex problems into practical web experiences.
//           </motion.p>
//         </motion.div>

//         {/* About Grid */}
//         <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
//           {/* Left Column */}
//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//             className="space-y-7 lg:col-span-5"
//           >
//             {/* Introduction */}
//             <motion.div variants={itemVariants}>
//               <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
//                 Who I Am
//               </p>

//               <h3 className="text-2xl font-bold leading-snug text-foreground sm:text-3xl">
//                 I'm Muhammad Anas, a Full Stack MERN Developer.
//               </h3>

//               <p className="mt-5 text-base leading-8 text-muted-foreground">
//                 I build modern web applications with a focus on clean
//                 architecture, responsive interfaces and reliable backend
//                 functionality.
//               </p>

//               <p className="mt-4 text-base leading-8 text-muted-foreground">
//                 My experience includes developing full-stack applications,
//                 integrating REST APIs, implementing secure authentication, and
//                 working with databases. During my internship at Eco
//                 Technologies, I contributed to Energy Management and Plant
//                 Maintenance systems in a professional development environment.
//               </p>

//               <p className="mt-4 text-base leading-8 text-muted-foreground">
//                 I enjoy learning new technologies, solving practical problems
//                 and continuously improving the way I write code.
//               </p>
//             </motion.div>

//             {/* CTA */}
//             <motion.div
//               variants={itemVariants}
//               className="flex flex-wrap items-center gap-4"
//             >
//               <Button
//                 onClick={scrollToContact}
//                 className="group h-12 rounded-full px-6 shadow-lg shadow-primary/20"
//               >
//                 Let's Connect
//                 <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//               </Button>

//               <span className="text-sm text-muted-foreground">
//                 Always open to learning and opportunities.
//               </span>
//             </motion.div>

//             {/* Education */}
//             <motion.div variants={itemVariants}>
//               <Card className="relative overflow-hidden border-border/70 bg-card/70 backdrop-blur-xl">
//                 <CardHeader className="flex flex-row items-center gap-4 space-y-0">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                     <GraduationCap className="h-5 w-5" />
//                   </div>

//                   <div>
//                     <CardTitle className="text-base">Education</CardTitle>

//                     <CardDescription>My learning journey</CardDescription>
//                   </div>
//                 </CardHeader>

//                 <CardContent className="space-y-4">
//                   <div>
//                     <p className="font-semibold text-foreground">
//                       Full Stack Development
//                     </p>

//                     <p className="text-sm text-muted-foreground">
//                       Saylani Mass IT Training · 2024–2025
//                     </p>
//                   </div>

//                   <div>
//                     <p className="font-semibold text-foreground">
//                       Intermediate
//                     </p>

//                     <p className="text-sm text-muted-foreground">
//                       Govt Boys College, Karachi · 2022–2024
//                     </p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </motion.div>

//           {/* Right Column */}
//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//             className="space-y-6 lg:col-span-7"
//           >
//             {/* Aceternity Spotlight Card */}
//             <motion.div
//               variants={itemVariants}
//               className="relative overflow-hidden rounded-2xl border border-border/70 bg-card"
//             >
//               <Spotlight className="-top-40 left-0 md:left-40" fill="#6366f1" />

//               <div className="relative z-10 p-6 sm:p-8">
//                 <div className="mb-7 flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                     <BriefcaseBusiness className="h-5 w-5" />
//                   </div>

//                   <div>
//                     <h3 className="font-semibold text-foreground">
//                       Professional Experience
//                     </h3>

//                     <p className="text-sm text-muted-foreground">
//                       Industry experience
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap items-start justify-between gap-3">
//                   <div>
//                     <h4 className="text-xl font-bold text-foreground">
//                       Full Stack Developer Intern
//                     </h4>

//                     <p className="mt-1 text-sm text-primary">
//                       Eco Technologies · Karachi
//                     </p>
//                   </div>

//                   <Badge variant="secondary">Aug – Nov 2026</Badge>
//                 </div>

//                 <p className="mt-5 text-sm leading-7 text-muted-foreground">
//                   Contributed to an Energy Management System (EMS) and a Plant
//                   Maintenance System, working with building-automation data, SQL
//                   databases and APIs.
//                 </p>

//                 <div className="mt-5 flex flex-wrap gap-2">
//                   {["EMS", "Plant Maintenance", "BACnet", "SQL", "APIs"].map(
//                     (item) => (
//                       <Badge
//                         key={item}
//                         variant="outline"
//                         className="font-normal"
//                       >
//                         {item}
//                       </Badge>
//                     ),
//                   )}
//                 </div>
//               </div>
//             </motion.div>

//             {/* Stats */}
//             <motion.div
//               variants={itemVariants}
//               className="grid grid-cols-1 gap-3 sm:grid-cols-3"
//             >
//               {highlights.map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <Card
//                     key={item.label}
//                     className="border-border/70 bg-card/70 transition-colors hover:border-primary/40"
//                   >
//                     <CardContent className="flex flex-col items-center p-5 text-center">
//                       <Icon className="mb-3 h-5 w-5 text-primary" />

//                       <p className="text-2xl font-bold text-foreground">
//                         {item.value}
//                       </p>

//                       <p className="mt-1 text-xs text-muted-foreground">
//                         {item.label}
//                       </p>
//                     </CardContent>
//                   </Card>
//                 );
//               })}
//             </motion.div>

//             {/* Technical Expertise */}
//             <motion.div variants={itemVariants}>
//               <h3 className="mb-4 text-xl font-bold text-foreground">
//                 What I Work With
//               </h3>

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 {expertise.map((item) => {
//                   const Icon = item.icon;

//                   return (
//                     <Card
//                       key={item.title}
//                       className="border-border/70 bg-card/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
//                     >
//                       <CardContent className="p-5">
//                         <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                           <Icon className="h-5 w-5" />
//                         </div>

//                         <h4 className="font-semibold text-foreground">
//                           {item.title}
//                         </h4>

//                         <p className="mt-2 text-sm leading-6 text-muted-foreground">
//                           {item.description}
//                         </p>

//                         <div className="mt-4 flex flex-wrap gap-1.5">
//                           {item.technologies.map((technology) => (
//                             <Badge
//                               key={technology}
//                               variant="secondary"
//                               className="text-[10px] font-normal"
//                             >
//                               {technology}
//                             </Badge>
//                           ))}
//                         </div>
//                       </CardContent>
//                     </Card>
//                   );
//                 })}
//               </div>
//             </motion.div>

//             {/* Technical Skills */}
//             <motion.div variants={itemVariants}>
//               <h3 className="mb-4 text-xl font-bold text-foreground">
//                 Technical Skills
//               </h3>

//               <Card className="border-border/70 bg-card/70">
//                 <CardContent className="flex flex-wrap gap-2 p-5">
//                   {skills.map((skill) => (
//                     <Badge
//                       key={skill}
//                       variant="outline"
//                       className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
//                     >
//                       {skill}
//                     </Badge>
//                   ))}
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </motion.div>
//         </div>

//         {/* Bottom Message */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="mt-20 border-t border-border/70 pt-8 text-center"
//         >
//           <p className="text-sm text-muted-foreground">
//             Interested in working together?
//           </p>

//           <button
//             type="button"
//             onClick={scrollToContact}
//             className="mt-3 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-blue-500"
//           >
//             Let's build something meaningful
//             <ArrowDown className="h-4 w-4" />
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default About;

import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const technologies = [
  "JavaScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "Tailwind CSS",
  "REST APIs",
  "JWT Authentication",
];

const About = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="about"
      className="relative w-full scroll-mt-16 overflow-hidden bg-background py-20 sm:py-24 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 rounded-full px-4 py-1.5 text-primary"
          >
            About Me
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Passionate About Building
            <span className="block bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Meaningful Web Solutions.
            </span>
          </h2>
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto grid max-w-6xl items-center gap-10 rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-12 lg:gap-12"
        >

          {/* Left Side */}
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Code2 className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Muhammad Anas
                </h3>

                <p className="text-sm text-primary">
                  Full Stack MERN Developer
                </p>
              </div>
            </div>

            <p className="text-base leading-8 text-muted-foreground">
              I'm a Full Stack MERN Developer with hands-on experience
              building modern web applications using React, Next.js,
              Node.js, Express.js and MongoDB. I enjoy creating responsive
              user interfaces, developing REST APIs and implementing
              secure authentication systems.
            </p>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              During my internship at Eco Technologies, I contributed to
              Energy Management and Plant Maintenance Systems, working
              with BACnet building-automation data, SQL databases and APIs.
              This experience helped me understand how software solutions
              are developed in a professional environment.
            </p>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              I continuously improve my development skills by learning
              modern technologies, solving practical problems and building
              useful applications.
            </p>

            <div className="mt-7">
              <Button
                onClick={scrollToContact}
                className="group h-11 rounded-full px-6"
              >
                Let's Connect
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
            </div>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-border/70 bg-background/70 p-6">
              <h4 className="mb-5 font-semibold text-foreground">
                Technologies I Work With
              </h4>

              <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {technology}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
