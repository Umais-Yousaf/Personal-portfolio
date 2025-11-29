"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-white py-20 px-6 max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-900 mb-10 text-center md:text-left"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <motion.img
          src="/images/WhatsApp Image 2025-11-29 at 06.39.07_3b21cf6e.jpg"
          alt="Umais Yousaf"
          className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-md object-cover mx-auto"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* Text Section */}
        <motion.p
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-blue-900 leading-8 text-lg"
        >
          My name is <b>Umais Yousaf</b>, and I am from <b>Islamabad</b>. I am
          currently studying at <b>CTTI College</b> in the
          <b> ICT Department</b>. I work as a <b>Web Developer</b> with
          experience in <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b>,{" "}
          <b>Tailwind CSS</b>,<b> Next.js</b>, <b>TypeScript</b>, <b>Node.js</b>
          , <b>Express.js</b>,<b> Git</b>, <b>GitHub</b>, <b>Framer Motion</b>,{" "}
          <b>Material UI</b>,<b> Daisy UI</b>, <b>Zego Cloud</b>,{" "}
          <b>React Icons</b>, and <b>AI</b>. I have been working in the field
          since <b>2023</b>. I speak
          <b> English</b>, <b>Urdu</b>, and <b>Punjabi</b>.
          <br />
          <br />
          Alongside my practical development experience, I am committed to
          expanding my professional skillset. I continue to learn more about
          <b> Web Development</b>, explore concepts in <b>Networking</b>, and
          study the foundations of <b>Machine Learning</b>. My goal is to build
          modern, efficient, and user‑friendly digital experiences while
          improving my problem‑solving and creative thinking abilities.
          <br />
          <br />I am passionate about technology, enjoy working on meaningful
          projects, and constantly aim to improve my craft through consistency,
          curiosity, and innovation.
        </motion.p>
      </div>
    </section>
  );
}
