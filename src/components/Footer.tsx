"use client";

import { motion } from "framer-motion";
import { FaHeart, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full bg-blue-900 text-white py-8 px-6 mt-16"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Copyright Text */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm md:text-base flex items-center gap-1"
        >
          &copy; {new Date().getFullYear()} <strong>Umais</strong>. Made with{" "}
          <FaHeart className="text-red-500" />
        </motion.p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex gap-6 text-xl"
        >
          <a
            href="https://github.com/Umais-Yousaf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/umais-yousaf-41b42a380/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/nex_tgenweb?igsh=emprOXBvcjV0OXJ4"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition duration-300"
          >
            <FaInstagram />
          </a>
        </motion.div>
      </div>

      {/* Optional small note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-xs text-center mt-4 text-gray-300"
      >
        All rights reserved.
      </motion.p>
    </motion.footer>
  );
}
