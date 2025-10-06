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
      title: "React Expertise",
      description:
        "Building scalable web applications with React, Next.js, and modern state management",
    },
    {
      icon: Smartphone,
      title: "React Native",
      description:
        "Creating cross-platform mobile apps with native performance and smooth UX",
    },
    {
      icon: Palette,
      title: "UI/UX Focus",
      description:
        "Crafting beautiful, intuitive interfaces with attention to detail and accessibility",
    },
    {
      icon: Zap,
      title: "Performance",
      description:
        "Optimizing applications for speed, efficiency, and exceptional user experience",
    },
  ];

  const skills = [
    "React",
    "React Native",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Redux",
    "GraphQL",
    "REST APIs",
    "Git",
    "Responsive Design",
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
                Passionate Frontend Developer
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a Frontend Engineer with a deep passion for creating
                exceptional user experiences. With expertise in React and React
                Native, I specialize in building responsive, performant, and
                visually stunning applications that users love.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                My journey in frontend development has been driven by a constant
                desire to learn and master the latest technologies. I believe in
                writing clean, maintainable code and following best practices to
                deliver high-quality solutions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new design trends,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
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
            { number: "5+", label: "Years Experience" },
            { number: "50+", label: "Projects Completed" },
            { number: "30+", label: "Happy Clients" },
            { number: "100%", label: "Satisfaction Rate" },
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
