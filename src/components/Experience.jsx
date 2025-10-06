import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Senior Frontend Engineer",
      company: "Tech Innovations Inc.",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description:
        "Leading frontend development for enterprise-level applications. Architecting scalable React solutions and mentoring junior developers.",
      achievements: [
        "Improved application performance by 40% through code optimization",
        "Led migration from JavaScript to TypeScript across 50+ components",
        "Implemented design system used across 5 product teams",
        "Reduced bundle size by 35% using code splitting and lazy loading",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Next.js",
        "GraphQL",
        "Tailwind CSS",
      ],
      color: "from-cyan-500 to-blue-600",
    },
    {
      title: "Frontend Developer",
      company: "Digital Solutions Ltd.",
      location: "New York, NY",
      period: "2020 - 2022",
      description:
        "Developed responsive web applications and mobile apps using React and React Native. Collaborated with design and backend teams.",
      achievements: [
        "Built 10+ production-ready React applications",
        "Developed cross-platform mobile app with 50K+ downloads",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
        "Achieved 95+ Lighthouse scores on all projects",
      ],
      technologies: [
        "React",
        "React Native",
        "Redux",
        "REST APIs",
        "Styled Components",
      ],
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Junior Frontend Developer",
      company: "StartUp Ventures",
      location: "Austin, TX",
      period: "2019 - 2020",
      description:
        "Contributed to frontend development of SaaS products. Focused on creating reusable components and improving user experience.",
      achievements: [
        "Developed 30+ reusable React components",
        "Improved page load time by 50% through optimization",
        "Collaborated with UX team to implement accessibility features",
        "Participated in code reviews and agile ceremonies",
      ],
      technologies: ["React", "JavaScript", "CSS3", "Git", "Webpack"],
      color: "from-green-500 to-teal-600",
    },
    {
      title: "Frontend Intern",
      company: "Web Agency Pro",
      location: "Remote",
      period: "2018 - 2019",
      description:
        "Assisted in building client websites and learning modern frontend technologies. Gained hands-on experience with React ecosystem.",
      achievements: [
        "Built 5+ client websites from scratch",
        "Learned React, Redux, and modern JavaScript",
        "Contributed to open-source projects",
        "Received full-time offer upon completion",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
      color: "from-orange-500 to-red-600",
    },
  ];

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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="experience"
      className="section-container bg-gradient-to-b from-transparent via-purple-950/5 to-transparent"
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
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My professional journey and career milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-600"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? "" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 border-4 border-gray-950 z-10">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 animate-ping opacity-75"></div>
                </div>

                {/* Content */}
                <motion.div
                  className={`${
                    index % 2 === 0
                      ? "md:text-right md:pr-12"
                      : "md:col-start-2 md:pl-12"
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="glass-effect p-6 md:p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group">
                    {/* Company Badge */}
                    <motion.div
                      className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${exp.color} rounded-full text-white font-semibold mb-4`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Briefcase className="w-4 h-4" />
                      {exp.company}
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                      {exp.title}
                    </h3>

                    {/* Meta Info */}
                    <div
                      className={`flex flex-wrap gap-4 mb-4 text-gray-400 text-sm ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="text-cyan-400 font-semibold mb-3">
                        Key Achievements:
                      </h4>
                      <ul
                        className={`space-y-2 ${
                          index % 2 === 0 ? "md:text-right" : ""
                        }`}
                      >
                        {exp.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            className="text-gray-400 text-sm flex items-start gap-2"
                            initial={{
                              opacity: 0,
                              x: index % 2 === 0 ? 20 : -20,
                            }}
                            animate={
                              isInView
                                ? { opacity: 1, x: 0 }
                                : { opacity: 0, x: index % 2 === 0 ? 20 : -20 }
                            }
                            transition={{ delay: index * 0.1 + i * 0.05 }}
                          >
                            <span
                              className={`text-cyan-400 mt-1 ${
                                index % 2 === 0 ? "md:order-2" : ""
                              }`}
                            >
                              ▹
                            </span>
                            <span className="flex-1">{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div
                      className={`flex flex-wrap gap-2 ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-xs text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Empty space for alternating layout */}
                <div
                  className={`hidden md:block ${
                    index % 2 === 0 ? "md:col-start-2" : ""
                  }`}
                ></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download Resume CTA */}
        <motion.div variants={itemVariants} className="text-center mt-16">
          <motion.a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Briefcase className="w-5 h-5" />
            Download Full Resume
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
