import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      title: "GKP - Keuangan Platform",
      description:
        "Built a full-stack financial management system that tracks income, expenses, multi-fund programs, and real-time reporting dashboards. Combined a React + Redux Toolkit frontend with a Node.js, Prisma, and PostgreSQL backend, containerized via Docker and fronted by Nginx for scalable deployments.",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&h=600&fit=crop",
      tags: [
        "React",
        "TypeScript",
        "TailwindCSS",
        "Tanstack Query",
        "React Hook Form",
        "Tanstack router",
        "Axios",
        "Node.js",
        "Prisma",
        "PostgreSQL",
        "Docker",
        "Nginx",
      ],
      color: "from-slate-900 to-cyan-700",
    },
    {
      title: "Hijra Bank - Core Banking Testing",
      description:
        "Built automated end-to-end testing infrastructure for core-banking migration, preventing production disruptions. Introduced Next.js dashboards, WebdriverIO suites, and Gherkin specs that streamlined collaboration under tight release cycles.",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      tags: ["Next.js", "WebdriverIO", "Gherkin", "Playwright", "CI/CD"],
      demoLink: "https://hijra.id",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Flip - Bank Transfer App",
      description:
        "Joined the core team to uplift developer experience, providing a shared UI kit and tooling that improved delivery speed. Tuned the app for better performance and stability while coordinating force-update and hotfix releases.",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
      tags: [
        "React Native",
        "Developer Experience",
        "Performance",
        "UI Kit",
        "Release Management",
      ],
      color: "from-amber-500 to-rose-500",
    },
    {
      title: "Yoinves - Mutual Fund Platform",
      description:
        "Architected a cross-platform mutual-fund platform, delivering it ahead of schedule. Built GitLab CI/CD pipeline to automate builds, tests, and deployments.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      tags: [
        "React Native",
        "React",
        "Redux",
        "GitLab CI/CD",
        "CodeIgniter",
        "Laravel",
      ],
      demoLink: "https://yoinves.id",
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Flip - Lending Product",
      description:
        "Built a new lending product from scratch, from ideation to launch. Integrated KMM modules into payment system for cross-platform reliability and managed pre-launch testing systems.",
      image:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=600&fit=crop",
      tags: ["React Native", "TypeScript", "KMM", "Redux", "Testing"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Flip - P2P Lending Integration",
      description:
        "Integrated partner P2P lending services using WebView with secure credential handling. Built seamless user experience for loan applications within the Flip ecosystem.",
      image:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
      tags: ["React Native", "WebView", "TypeScript"],
      color: "from-green-500 to-teal-500",
    },
    {
      title: "Flip - E-commerce Lending",
      description:
        "Built lending flows with Typeform integration for smooth conversions. Rebuilt registration forms natively, improving user experience and speed significantly.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      tags: ["React Native", "TypeScript", "Typeform"],
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Flip - Mutual Funds Integration",
      description:
        "Connected mutual-fund partner via JavaScript Interface (WebView) for secure data exchange. Enabled seamless investment experience within the Flip app.",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop",
      tags: ["React Native", "WebView", "JavaScript Interface", "Security"],
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "So High - Mobile App",
      description:
        "SoHigh is a restaurant and karaoke companion app that lets guests reserve tables, order food and drinks, request karaoke performances, and send gifts to entertainers—all from their seats. Built with React Native and Firebase for Android and iOS users across Singapore.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      tags: [
        "React",
        "React Native",
        "TypeScript",
        "Redux Toolkit",
        "Firebase",
        "React Hook Form",
      ],
      color: "from-pink-500 to-purple-500",
    },
    {
      title: "Flip UI Kit - Libraries & Web App",
      description:
        "Served as maintainer for Flip's centralized UI component library, ensuring consistent design across mobile products. Enhanced Native Base components, documented usage, and delivered Storybook previews while publishing the toolkit to NPM for internal teams.",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=600&fit=crop",
      tags: [
        "React",
        "React Native",
        "Native Base",
        "TypeScript",
        "Expo",
        "Storybook",
        "NPM",
      ],
      color: "from-teal-500 to-emerald-500",
    },
    {
      title: "eTWPAD - Mobile App",
      description:
        "Built eTWPAD for Indonesian National Armed Forces members to manage mandatory housing savings, review payment history, and submit mortgage applications on mobile. Leveraged React Native with Redux Toolkit and Axios for real-time, secure integrations to backend services.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      tags: ["React", "React Native", "Redux Toolkit", "Axios", "TypeScript"],
      color: "from-slate-500 to-blue-500",
    },
    {
      title: "GDE Procurement - Web App",
      description:
        "Delivered a procurement management platform for Geo Dipa Energi to streamline request submissions, delivery tracking, and audit-ready reporting across nationwide branches. Built with React, Redux, and Metronic for a scalable, responsive internal experience.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=800&h=600&fit=crop",
      tags: ["React", "Redux", "Metronic", "Axios"],
      color: "from-lime-500 to-emerald-500",
    },
    {
      title: "GDE - User Management Platform",
      description:
        "Created an internal RBAC and VPN access management system for Geo Dipa Energi, enabling admins to centrally manage user roles, permissions, and authentication across nationwide branches. Implemented with React, Redux, and Metronic to deliver a secure, efficient control panel for IT teams.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
      tags: ["React", "Redux", "Axios", "Metronic"],
      color: "from-sky-500 to-indigo-500",
    },
    {
      title: "Soleh - Mobile App",
      description:
        "Prototyped Soleh, a Sharia-compliant mutual fund marketplace that helps users buy, sell, and monitor Islamic investment portfolios with real-time insights. Built in React Native with Axios to showcase streamlined financial workflows for the Indonesian market.",
      image:
        "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop",
      tags: ["React", "React Native", "Axios"],
      color: "from-rose-500 to-orange-500",
    },
    {
      title: "I-Think - Mobile App",
      description:
        "Developed I-Think, an e-learning platform focused on investment education with live webinars, video courses, podcasts, and ebooks. Integrated Agora SDK for real-time sessions and built a smooth React Native experience backed by Axios data flows.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop",
      tags: ["React", "React Native", "Axios", "Agora SDK"],
      color: "from-purple-500 to-blue-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Section Title */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Featured Project Carousel */}
        <motion.div variants={itemVariants} className="mb-16">
          <div className="relative glass-effect rounded-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              {/* Project Image */}
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="relative group overflow-hidden rounded-xl"
              >
                <img
                  src={projects[currentIndex].image}
                  alt={projects[currentIndex].title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${projects[currentIndex].color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}
                ></div>
              </motion.div>

              {/* Project Details */}
              <motion.div
                key={`details-${currentIndex}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-center"
              >
                <h3 className="text-3xl font-bold mb-4 gradient-text">
                  {projects[currentIndex].title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {projects[currentIndex].description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[currentIndex].tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-sm text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {(projects[currentIndex].demoLink ||
                  projects[currentIndex].githubLink) && (
                  <div className="flex gap-4">
                    {projects[currentIndex].demoLink && (
                      <motion.a
                        href={projects[currentIndex].demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-5 h-5" />
                        Live Demo
                      </motion.a>
                    )}
                    {projects[currentIndex].githubLink && (
                      <motion.a
                        href={projects[currentIndex].githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 glass-effect rounded-lg font-semibold text-white border border-cyan-500/50 hover:border-cyan-500 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-5 h-5" />
                        Code
                      </motion.a>
                    )}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevProject}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 glass-effect rounded-full hover:bg-white/10 transition-all duration-300 group"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-6 h-6 text-cyan-400 group-hover:scale-125 transition-transform" />
            </button>
            <button
              onClick={nextProject}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 glass-effect rounded-full hover:bg-white/10 transition-all duration-300 group"
              aria-label="Next project"
            >
              <ChevronRight className="w-6 h-6 text-cyan-400 group-hover:scale-125 transition-transform" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 pb-6">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-gradient-to-r from-cyan-400 to-purple-600"
                      : "bg-gray-600 hover:bg-gray-500"
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* All Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative glass-effect rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300"
              whileHover={{ y: -10 }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-40 group-hover:opacity-60 transition-opacity duration-300`}
                ></div>

                {/* Overlay Links */}
                {(project.demoLink || project.githubLink) && (
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.demoLink && (
                      <motion.a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.a>
                    )}
                    {project.githubLink && (
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
                        whileHover={{ scale: 1.2, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github className="w-5 h-5 text-white" />
                      </motion.a>
                    )}
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-xs text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <motion.a
            href="https://github.com/anazaim77"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 glass-effect rounded-lg font-semibold text-white border border-cyan-500/50 hover:border-cyan-500 hover:bg-white/5 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
