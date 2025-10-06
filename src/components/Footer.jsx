import React from "react";
import { motion } from "framer-motion";
import { Heart, ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { APP_VERSION } from "../constants/appInfo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    navigation: [
      { name: "Home", href: "#home" },
      { name: "About", href: "#about" },
      { name: "Skills", href: "#skills" },
      { name: "Projects", href: "#projects" },
      { name: "Experience", href: "#experience" },
      { name: "Contact", href: "#contact" },
    ],
    social: [
      { icon: Github, href: "https://github.com/anazaim77", label: "GitHub" },
      {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/fajartripamungkas/",
        label: "LinkedIn",
      },
      { icon: Mail, href: "mailto:fajartrigo@gmail.com", label: "Email" },
    ],
  };

  return (
    <footer className="relative bg-gradient-to-b from-transparent to-gray-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <motion.h3
              className="text-2xl font-bold gradient-text"
              whileHover={{ scale: 1.05 }}
            >
              {"<Code />"}
            </motion.h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full-Stack JavaScript Expert specializing in React, React Native,
              Node.js, and NestJS. Building high-performance, reliable
              applications with clean architecture.
            </p>
            <div className="flex gap-4">
              {footerLinks.social.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300 group"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-cyan-400 group-hover:w-4 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-400">
                <span className="text-cyan-400 font-medium">Email:</span>
                <br />
                <a
                  href="mailto:fajartrigo@gmail.com"
                  className="hover:text-cyan-400 transition-colors"
                >
                  fajartrigo@gmail.com
                </a>
              </li>
              <li className="text-gray-400">
                <span className="text-cyan-400 font-medium">Location:</span>
                <br />
                Jakarta, Indonesia
              </li>
              <li className="text-gray-400">
                <span className="text-cyan-400 font-medium">Status:</span>
                <br />
                Open to opportunities
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            className="text-gray-400 text-sm text-center md:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © {currentYear} Fajar Tri Pamungkas. All rights reserved.
            <span className="ml-2 text-cyan-400/80">v{APP_VERSION}</span>
          </motion.p>

          <motion.p
            className="text-gray-400 text-sm flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Made with <Heart className="w-4 h-4 text-red-500 animate-pulse" />{" "}
            and React
          </motion.p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70 transition-all duration-300 z-50 group"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        viewport={{ once: false }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 text-white group-hover:animate-bounce" />
      </motion.button>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-600"></div>
    </footer>
  );
};

export default Footer;
