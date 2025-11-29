"use client";

import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full bg-white py-20 px-6 max-w-5xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-900 mb-8 text-center md:text-left"
      >
        My Experience
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="text-blue-900 leading-relaxed text-[17px] md:text-[18px]"
      >
        Since beginning my journey in <strong>web development in 2023</strong>,
        I have worked on a wide range of projects that helped me grow into a{" "}
        <strong>skilled frontend and backend developer</strong>. I have hands-on
        experience with modern technologies including{" "}
        <strong>
          HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS,
          Node.js, Express.js, Git, GitHub, Material UI, Daisy UI, Framer Motion
        </strong>{" "}
        and various cloud integrations such as <strong>Zego Cloud</strong>.
        <br />
        <br />I have built more than <strong>
          16 real-world projects
        </strong>{" "}
        ranging from responsive user interfaces to functional web applications.
        Working on these projects taught me the importance of{" "}
        <strong>clean code, performance, user experience,</strong> and
        maintainability.
        <br />
        <br />
        Alongside development, I have gained valuable knowledge in
        <strong>
          networking, AI tools and foundations of machine learning
        </strong>
        , which enhances the quality of the solutions I create. My goal is to
        continue improving, learning and contributing to impactful digital
        experiences.
      </motion.p>

      {/* Small bottom animation accent */}
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: "100%" }}
        transition={{ duration: 1, delay: 0.2 }}
        className="h-[3px] bg-blue-900 mt-8 rounded-full"
      ></motion.div>
    </section>
  );
}
