import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Smartphone, Palette, Zap } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack JavaScript",
      description:
        "Expert in the complete JavaScript ecosystem - React/React Native for frontend/mobile and Node.js/NestJS for backend development",
    },
    {
      icon: Smartphone,
      title: "React & React Native",
      description:
        "Building high-performance mobile and web applications with React Native and React, delivering seamless user experiences across platforms",
    },
    {
      icon: Zap,
      title: "Backend Development",
      description:
        "Developing robust backend services with Node.js and NestJS, including RESTful APIs, database design, and microservices architecture",
    },
    {
      icon: Palette,
      title: "Testing & DevOps",
      description:
        "Implementing comprehensive testing strategies (Playwright, Cypress, WDIO) and CI/CD automation with Docker and modern DevOps practices",
    },
  ];

  const skills = [
    "React",
    "React Native",
    "TypeScript",
    "Next.js",
    "Redux",
    "XState",
    "React Query",
    "Tailwind CSS",
    "Playwright",
    "Cypress",
    "Node.js",
    "NestJS",
  ];

  return (
    <section id="about" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Section Title */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Bio */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="glass-effect p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                Full-Stack JavaScript Expert
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a Full-Stack JavaScript Engineer with over 4 years of
                experience, specializing in React, React Native, and TypeScript
                for frontend/mobile, with strong backend expertise in Node.js
                and NestJS. I love building high-performance, reliable
                applications that balance clean architecture with exceptional
                user experience.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                I've led projects from concept to launch across the entire
                stack, improved system stability through comprehensive testing
                and CI/CD automation, and worked effectively across distributed
                teams. My experience spans fintech applications, e-commerce
                platforms, and banking systems, always focusing on delivering
                quality end-to-end solutions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                With deep expertise in the JavaScript ecosystem, I build
                complete full-stack applications using React/React Native on the
                frontend and Node.js/NestJS on the backend, complemented by
                robust testing strategies and modern DevOps practices.
              </p>
            </div>

            {/* Skills Tags */}
            <motion.div
              variants={itemVariants}
              className="glass-effect p-6 rounded-2xl"
            >
              <h4 className="text-xl font-semibold mb-4 text-cyan-400">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-full text-sm font-medium text-gray-300 hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.8 }
                    }
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Highlights */}
          <motion.div variants={itemVariants} className="space-y-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="glass-effect p-6 rounded-2xl hover:bg-white/5 transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <highlight.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                      {highlight.title}
                    </h4>
                    <p className="text-gray-400 leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { number: "4+", label: "Years Experience" },
            { number: "5+", label: "Companies Worked" },
            { number: "20+", label: "Projects Delivered" },
            { number: "100%", label: "Commitment" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="glass-effect p-6 rounded-2xl text-center hover:bg-white/5 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
