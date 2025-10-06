import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform built with React and Redux. Features include product catalog, shopping cart, checkout process, and user authentication.",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
      tags: ["React", "Redux", "Tailwind CSS", "Stripe"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Social Media Dashboard",
      description:
        "Real-time analytics dashboard for social media management. Built with Next.js and Chart.js, featuring data visualization and performance metrics.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      tags: ["Next.js", "TypeScript", "Chart.js", "API Integration"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Fitness Tracking App",
      description:
        "Cross-platform mobile app for fitness tracking and workout planning. Built with React Native, featuring workout logs, progress tracking, and social features.",
      image:
        "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop",
      tags: ["React Native", "Expo", "Firebase", "Redux"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com",
      color: "from-green-500 to-teal-500",
    },
    {
      title: "Task Management System",
      description:
        "Collaborative task management tool with real-time updates. Features include drag-and-drop boards, team collaboration, and deadline tracking.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      tags: ["React", "GraphQL", "Apollo", "Framer Motion"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Weather Forecast App",
      description:
        "Beautiful weather application with detailed forecasts and interactive maps. Built with React and integrated with multiple weather APIs.",
      image:
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop",
      tags: ["React", "API Integration", "Geolocation", "PWA"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com",
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Portfolio CMS",
      description:
        "Content management system for portfolio websites. Features include drag-and-drop builder, theme customization, and SEO optimization.",
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      tags: ["Next.js", "Headless CMS", "Tailwind", "MDX"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com",
      color: "from-indigo-500 to-purple-500",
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
                <div className="flex gap-4">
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
                </div>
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
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
                </div>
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
            href="https://github.com"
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
