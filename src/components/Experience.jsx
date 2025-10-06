import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Full-time Freelance Software Engineer",
      company: "Hijra",
      location: "Remote / Jakarta",
      period: "Sep 2024 - Feb 2025",
      description:
        "Built automated end-to-end testing for core-banking migration and developed new financing products. Left due to company-wide layoff.",
      achievements: [
        "Built automated end-to-end testing for core-banking migration, preventing production disruptions",
        "Designed mobile testing workflows for acquisition team — improving stability under tight release cycles",
        "Developed new financing products and optimized web app performance through testing feedback loops",
        "Authored front-end API and technical documentation to simplify onboarding and cross-team collaboration",
      ],
      technologies: [
        "React Native",
        "React",
        "TypeScript",
        "Playwright",
        "Cypress",
        "CI/CD",
      ],
      color: "from-cyan-500 to-blue-600",
    },
    {
      title: "Freelance Software Engineer",
      company: "Flip",
      location: "Remote / Jakarta",
      period: "Apr 2024 - Nov 2024",
      description:
        "Built new lending product from scratch and integrated KMM modules into payment system for cross-platform reliability.",
      achievements: [
        "Built a new lending product from scratch, from ideation to launch — increasing user engagement",
        "Integrated KMM modules into Flip's payment system for cross-platform reliability",
        "Managed pre-launch testing and readiness measurement systems to ensure stable releases",
        "Collaborated with cross-functional teams to deliver features on tight deadlines",
      ],
      technologies: ["React Native", "TypeScript", "KMM", "Testing", "CI/CD"],
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Software Engineer 2",
      company: "Flip",
      location: "Remote / Hybrid (Jakarta)",
      period: "Jun 2022 - Apr 2024",
      description:
        "Maintained legacy codebases and led multiple fintech integrations including P2P lending, e-commerce lending, and mutual funds.",
      achievements: [
        "Maintained legacy codebases and prevented failures through continuous testing and hotfix automation",
        "Created deployment-status dashboard and force-update mechanism, boosting version adoption rates",
        "Enhanced Flip's UI Kit (Native Base) for consistent UX across multiple platforms",
        "Led fintech integrations: P2P Lending, E-commerce Lending (WebView & Native), and Mutual Funds",
      ],
      technologies: [
        "React Native",
        "TypeScript",
        "Redux",
        "WebView",
        "Native Base",
        "REST APIs",
      ],
      color: "from-green-500 to-teal-600",
    },
    {
      title: "Software Engineer",
      company: "Flip",
      location: "Remote / Jakarta",
      period: "Oct 2021 - Jun 2022",
      description:
        "Led mobile app release lifecycle and managed App Store/Play Store submissions with optimized deployment pipelines.",
      achievements: [
        "Led the mobile app release lifecycle, streamlining deployment pipelines",
        "Acted as release branch gatekeeper, enforcing code quality and stability",
        "Managed App Store / Play Store submissions, optimizing metadata for visibility and compliance",
        "Improved release cadence and reduced deployment errors through automation",
      ],
      technologies: [
        "React Native",
        "JavaScript",
        "CI/CD",
        "Git",
        "App Store",
        "Play Store",
      ],
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Frontend Developer",
      company: "Qiblat Indonesia",
      location: "Onsite / Bogor",
      period: "May 2019 - Oct 2021",
      description:
        "Architected cross-platform mutual-fund platform and built GitLab CI/CD pipeline to automate builds, tests, and deployments.",
      achievements: [
        "Architected a cross-platform mutual-fund platform, delivering it ahead of schedule",
        "Deployed production builds to both App Store and Play Store with full compliance",
        "Built a GitLab CI/CD pipeline to automate builds, tests, and deployments — drastically improving release cadence",
        "Initiated an e-learning mobile app project with optimized tech-stack selection for faster turnaround",
      ],
      technologies: [
        "React Native",
        "JavaScript",
        "GitLab CI/CD",
        "Redux",
        "REST APIs",
      ],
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
            href="https://drive.google.com/file/d/1hvLdLE66uFJ2u2t2TvJXOJy5XxIgMhE0/view?usp=sharing"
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
