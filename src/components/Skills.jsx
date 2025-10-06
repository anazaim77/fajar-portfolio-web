import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "JavaScript", level: 95, icon: "🟨" },
        { name: "TypeScript", level: 90, icon: "🔷" },
        { name: "PHP", level: 75, icon: "🐘" },
        { name: "Dart", level: 70, icon: "🎯" },
      ],
    },
    {
      title: "Frontend & Mobile",
      skills: [
        { name: "React", level: 95, icon: "⚛️" },
        { name: "React Native", level: 95, icon: "📱" },
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "Redux", level: 90, icon: "🔄" },
        { name: "XState", level: 80, icon: "🎰" },
        { name: "React Query", level: 85, icon: "🔍" },
        { name: "Tailwind CSS", level: 90, icon: "💨" },
        { name: "Flutter", level: 70, icon: "🦋" },
      ],
    },
    {
      title: "Testing & Tools",
      skills: [
        { name: "Playwright", level: 85, icon: "🎭" },
        { name: "Cypress", level: 85, icon: "🌲" },
        { name: "WDIO", level: 80, icon: "🤖" },
        { name: "Postman", level: 90, icon: "📮" },
        { name: "Figma", level: 85, icon: "🎨" },
        { name: "Git", level: 95, icon: "🔀" },
      ],
    },
    {
      title: "Backend & DevOps",
      skills: [
        { name: "Node.js", level: 80, icon: "🟢" },
        { name: "NestJS", level: 75, icon: "🐱" },
        { name: "Express.js", level: 80, icon: "🚂" },
        { name: "MySQL", level: 75, icon: "🐬" },
        { name: "PostgreSQL", level: 70, icon: "🐘" },
        { name: "Docker", level: 75, icon: "🐳" },
        { name: "CI/CD", level: 85, icon: "🔄" },
        { name: "Firebase", level: 85, icon: "🔥" },
      ],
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

  return (
    <section
      id="skills"
      className="section-container bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent"
      ref={ref}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Section Title */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency
            levels
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="glass-effect p-8 rounded-2xl hover:bg-white/5 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-purple-600 rounded-full"></span>
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                    }
                    transition={{
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                          {skill.icon}
                        </span>
                        <span className="text-gray-300 font-medium group-hover:text-cyan-400 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-cyan-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full relative"
                        initial={{ width: 0 }}
                        animate={
                          isInView ? { width: `${skill.level}%` } : { width: 0 }
                        }
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                          ease: "easeOut",
                        }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Logos Cloud */}
        <motion.div
          variants={itemVariants}
          className="mt-16 glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-8 text-center gradient-text">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: "React", color: "from-cyan-400 to-blue-500" },
              { name: "React Native", color: "from-blue-500 to-purple-600" },
              { name: "TypeScript", color: "from-blue-500 to-blue-600" },
              { name: "Next.js", color: "from-gray-700 to-gray-900" },
              { name: "Redux", color: "from-purple-500 to-purple-700" },
              { name: "Node.js", color: "from-green-500 to-green-700" },
              { name: "Playwright", color: "from-red-500 to-pink-600" },
              { name: "Cypress", color: "from-green-400 to-teal-500" },
              { name: "Docker", color: "from-blue-400 to-cyan-500" },
              { name: "Firebase", color: "from-orange-500 to-yellow-500" },
            ].map((tech, index) => (
              <motion.div
                key={index}
                className={`px-6 py-3 bg-gradient-to-r ${tech.color} rounded-lg font-semibold text-white shadow-lg`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 5, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications or Learning */}
        <motion.div variants={itemVariants} className="mt-12 text-center">
          <p className="text-gray-400 text-lg">
            Continuously learning and expanding skills from frontend to
            full-stack development
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <motion.div
              className="px-6 py-3 glass-effect rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-cyan-400 font-semibold">
                📚 Full-Stack Journey
              </span>
            </motion.div>
            <motion.div
              className="px-6 py-3 glass-effect rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-purple-400 font-semibold">
                🎯 Quality First
              </span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
