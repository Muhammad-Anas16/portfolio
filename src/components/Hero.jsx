// import { motion } from "framer-motion";
// import {
//   FiArrowDown,
//   FiArrowUpRight,
//   FiDownload,
//   FiArrowRight,
// } from "react-icons/fi";
// import { FaGithub, FaLinkedin } from "react-icons/fa6";

// import { Button } from "@/components/ui/button";
// import HeroScene from "./hero/HeroScene";

// // Replace these with your actual profile URLs.
// const GITHUB_URL = "https://github.com/muhammad-anas16";
// const LINKEDIN_URL = "https://www.linkedin.com/in/muhammad-anas16";

// const Hero = () => {
//   const scrollToSection = (id) => {
//     document.getElementById(id)?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//   };

//   const containerVariants = {
//     hidden: {},
//     visible: {
//       transition: { staggerChildren: 0.15 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 25 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.7,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   const technologies = [
//     "MongoDB",
//     "Express.js",
//     "React.js",
//     "Node.js",
//     "Next.js",
//   ];

//   return (
//     <section
//       id="home"
//       className="relative flex min-h-[calc(100svh-4rem)] w-full scroll-mt-16 items-center overflow-hidden bg-background"
//     >
//       {/* Background Effects */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
//         <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_1px,hsl(var(--background))_1px)] bg-[length:28px_28px] opacity-[0.12]" />
//       </div>

//       <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10 xl:px-14">

//         {/* Left Content */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="flex min-w-0 flex-col items-start lg:col-span-5"
//         >
//           <motion.div variants={itemVariants}>
//             <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               Full Stack MERN Developer
//             </p>

//             <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-5xl xl:text-6xl">
//               Building Reliable
//               <span className="block bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
//                 Web Applications.
//               </span>
//             </h1>
//           </motion.div>

//           <motion.p
//             variants={itemVariants}
//             className="mt-6 max-w-xl text-lg font-semibold leading-8 text-foreground sm:text-xl"
//           >
//             I'm Muhammad Anas, a Full Stack MERN Developer.
//           </motion.p>

//           <motion.p
//             variants={itemVariants}
//             className="mt-3 max-w-xl text-base leading-8 text-muted-foreground"
//           >
//             I build responsive web applications using React, Next.js,
//             Node.js, Express.js and MongoDB. I also have hands-on
//             experience with REST APIs, authentication systems and SQL
//             database integration.
//           </motion.p>

//           {/* Technology Stack */}
//           <motion.div
//             variants={itemVariants}
//             className="mt-6 flex flex-wrap gap-2"
//           >
//             {technologies.map((technology) => (
//               <span
//                 key={technology}
//                 className="rounded-full border border-border/70 bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
//               >
//                 {technology}
//               </span>
//             ))}
//           </motion.div>

//           {/* CTA Buttons */}
//           <motion.div
//             variants={itemVariants}
//             className="mt-9 flex flex-wrap items-center gap-3"
//           >
//             <Button
//               size="lg"
//               onClick={() => scrollToSection("projects")}
//               className="group h-12 rounded-full px-6 shadow-lg shadow-primary/20"
//             >
//               View My Projects
//               <FiArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </Button>

//             <a href="/resume.pdf" download="Muhammad-Anas-CV.pdf">
//               <Button
//                 variant="outline"
//                 size="lg"
//                 className="h-12 rounded-full px-6"
//               >
//                 <FiDownload className="mr-2 h-4 w-4" />
//                 Download CV
//               </Button>
//             </a>
//           </motion.div>

//           {/* Social Links */}
//           <motion.div
//             variants={itemVariants}
//             className="mt-10 flex items-center gap-5"
//           >
//             <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
//               Connect With Me
//             </span>

//             <div className="h-px w-8 bg-border" />

//             <a
//               href={GITHUB_URL}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="GitHub"
//               className="text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary"
//             >
//               <FaGithub className="h-5 w-5" />
//             </a>

//             <a
//               href={LINKEDIN_URL}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="LinkedIn"
//               className="text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary"
//             >
//               <FaLinkedin className="h-5 w-5" />
//             </a>
//           </motion.div>
//         </motion.div>

//         {/* Right 3D Scene */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9, x: 40 }}
//           animate={{ opacity: 1, scale: 1, x: 0 }}
//           transition={{
//             duration: 1.1,
//             delay: 0.3,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//           className="relative min-w-0 w-full lg:col-span-7"
//         >
//           <div className="pointer-events-none absolute inset-10 rounded-full bg-primary/10 blur-[100px]" />

//           <div className="relative h-[340px] w-full sm:h-[460px] md:h-[520px] lg:h-[560px] xl:h-[650px]">
//             <HeroScene />
//           </div>

//           <motion.div
//             animate={{ y: [0, -10, 0] }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="absolute right-2 top-5 rounded-xl border border-border/60 bg-background/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-4 sm:top-8"
//           >
//             <p className="text-xs text-muted-foreground">Current Focus</p>
//             <p className="mt-1 text-sm font-semibold text-foreground">
//               Full Stack Development
//             </p>
//           </motion.div>

//           <motion.div
//             animate={{ y: [0, 10, 0] }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="absolute bottom-5 left-2 rounded-xl border border-border/60 bg-background/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-8 sm:left-4"
//           >
//             <p className="text-xs text-muted-foreground">Working With</p>
//             <p className="mt-1 text-sm font-semibold text-primary">
//               Modern Web Technologies
//             </p>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Scroll Indicator */}
//       <motion.button
//         type="button"
//         onClick={() => scrollToSection("about")}
//         animate={{ y: [0, 7, 0] }}
//         transition={{
//           duration: 1.8,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         aria-label="Scroll to About section"
//         className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-muted-foreground hover:text-primary sm:flex"
//       >
//         Scroll to explore
//         <FiArrowDown className="h-4 w-4" />
//       </motion.button>
//     </section>
//   );
// };

// export default Hero;

import { motion } from "framer-motion";

import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiDownload,
  FiMail,
  FiBriefcase,
} from "react-icons/fi";

import { FaLinkedin } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import HeroScene from "./hero/HeroScene";

// ========================================
// PERSONAL LINKS
// ========================================

const PROFILE = {
  name: "Muhammad Anas",
  email: "[Muhammad-Anas-16@outlook.com](mailto\:Muhammad-Anas-16@outlook.com)",
  linkedin: "[https://www.linkedin.com/in/muhammadanas16](https://www.linkedin.com/in/muhammadanas16)",
  resume: "/resume.pdf",
};

// ========================================
// HERO COMPONENT
// ========================================

const Hero = () => {

  // Smooth Scroll
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Animation Variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Technologies
  const technologies = [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Redux Toolkit",
    "Tailwind CSS",
    "SQL",
  ];

  return (
    <section id="home" className="relative flex min-h-[calc(100svh-4rem)] w-full scroll-mt-16 items-center overflow-hidden bg-background"  >

      {/* ========================================
      BACKGROUND EFFECTS
  ======================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Left Glow */}
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

        {/* Right Glow */}
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        {/* Background Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_1px,var(--background)_1px)] bg-[length:28px_28px] opacity-[0.12]" />

      </div>

      {/* ========================================
      MAIN CONTAINER
  ======================================== */}

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10 xl:gap-10 xl:px-14">

        {/* ========================================
        LEFT CONTENT
    ======================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex min-w-0 flex-col items-start lg:col-span-5"
        >

          {/* Availability / Role Badge */}

          <motion.div variants={itemVariants}>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">

              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>

              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Full Stack MERN Developer
              </span>

            </div>

          </motion.div>

          {/* Main Heading */}

          <motion.div variants={itemVariants}>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Hello, I'm {PROFILE.name}
            </p>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-5xl xl:text-6xl">

              Building Modern

              <span className="block">
                Full Stack
              </span>

              <span className="mt-2 block bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Web Applications.
              </span>

            </h1>

          </motion.div>

          {/* Introduction */}

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-lg font-semibold leading-8 text-foreground sm:text-xl"
          >
            I'm {PROFILE.name}, a Full Stack MERN Developer.
          </motion.p>

          {/* Description */}

          <motion.p
            variants={itemVariants}
            className="mt-3 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg"
          >
            I build responsive and scalable web applications using React,
            Next.js, Node.js, Express.js and MongoDB. I enjoy developing
            secure authentication systems, REST APIs and user-focused
            experiences with clean and maintainable code.
          </motion.p>

          {/* ========================================
          TECHNOLOGY STACK
      ======================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap gap-2"
          >

            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-border/70 bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                {technology}
              </span>
            ))}

          </motion.div>

          {/* ========================================
          PROFESSIONAL EXPERIENCE
      ======================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-7 flex items-start gap-3 rounded-xl border border-border/70 bg-card/70 p-4 shadow-sm backdrop-blur-sm"
          >

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FiBriefcase className="h-5 w-5" />
            </div>

            <div>

              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Industry Experience
              </p>

              <p className="mt-1 text-sm font-semibold text-foreground">
                Eco Technologies
              </p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Energy Management & Plant Maintenance Systems
              </p>

              <p className="mt-1 text-xs text-primary">
                BACnet · SQL · API Integration
              </p>

            </div>

          </motion.div>

          {/* ========================================
          CALL TO ACTION BUTTONS
      ======================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-9 flex w-full flex-wrap items-center gap-3 sm:w-auto sm:gap-4"
          >

            {/* Projects Button */}

            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="group h-12 rounded-full px-5 shadow-lg shadow-primary/20 sm:px-6"
            >

              View My Projects

              <FiArrowRight
                aria-hidden="true"
                className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />

            </Button>

            {/* Download CV */}

            <a
              href={PROFILE.resume}
              download="Muhammad-Anas-CV.pdf"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/50 hover:bg-muted sm:px-6"
            >

              <FiDownload
                aria-hidden="true"
                className="h-4 w-4"
              />

              Download CV

            </a>

          </motion.div>

          {/* ========================================
          SOCIAL LINKS
      ======================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center gap-5"
          >

            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Connect With Me
            </span>

            <div className="h-px w-8 bg-border" />

            {/* LinkedIn */}

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
              title="LinkedIn"
              className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>

            {/* Email */}

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send me an email"
              title="Email"
              className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
            >
              <FiMail className="h-5 w-5" />
            </a>

          </motion.div>

        </motion.div>

        {/* ========================================
        RIGHT SIDE - 3D HERO SCENE
    ======================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            x: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 1.1,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative min-w-0 w-full lg:col-span-7"
        >

          {/* Scene Glow */}

          <div className="pointer-events-none absolute inset-10 rounded-full bg-primary/10 blur-[100px]" />

          {/* 3D Model Container */}

          <div className="relative h-[340px] w-full sm:h-[460px] md:h-[520px] lg:h-[560px] xl:h-[650px]">

            <HeroScene />

          </div>

          {/* ========================================
          FLOATING TOP LABEL
      ======================================== */}

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-2 top-5 rounded-xl border border-border/60 bg-background/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-4 sm:top-8"
          >

            <p className="text-xs text-muted-foreground">
              Current Focus
            </p>

            <p className="mt-1 text-sm font-semibold text-foreground">
              Full Stack Development
            </p>

          </motion.div>

          {/* ========================================
          FLOATING BOTTOM LABEL
      ======================================== */}

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-5 left-2 rounded-xl border border-border/60 bg-background/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-8 sm:left-4"
          >

            <p className="text-xs text-muted-foreground">
              Working With
            </p>

            <p className="mt-1 text-sm font-semibold text-primary">
              Modern Web Technologies
            </p>

          </motion.div>

        </motion.div>

      </div>

      {/* ========================================
      SCROLL INDICATOR
  ======================================== */}

      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        animate={{
          y: [0, 7, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary sm:flex"
      >

        Scroll to explore

        <FiArrowDown
          aria-hidden="true"
          className="h-4 w-4"
        />

      </motion.button>

    </section>

  );
};

export default Hero;
