"use client";

import { motion } from "framer-motion";

const degrees = [
  {
    name: "Freelancing Certificate",
    image: "/images/WhatsApp Image 2025-11-29 at 08.11.02_1069e5f9.jpg",
  },
  {
    name: "Web Development Certificate",
    image: "/images/WhatsApp Image 2025-11-29 at 08.13.34_ce0aaf6d.jpg",
  },
  {
    name: "Matric Degree",
    image: "/images/WhatsApp Image 2025-11-29 at 08.11.45_97522abc.jpg",
  },
];

export default function Degrees() {
  return (
    <section
      id="degrees"
      className="w-full bg-white py-20 px-6 max-w-7xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-900 mb-12 text-center md:text-left"
      >
        My Degrees & Certificates
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 justify-items-center">
        {degrees.map((degree, index) => (
          <motion.div
            key={index}
            initial={{ rotate: index === 2 ? 0 : -4 }}
            whileHover={{ rotate: 0, scale: index === 2 ? 1.1 : 1.05 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 130 }}
            className={`relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer w-full sm:w-[300px] md:w-[350px] aspect-[4/5] flex items-center justify-center ${
              index === 2 ? "sm:col-span-2 md:col-span-2 justify-self-center" : ""
            }`}
          >
            <img
              src={degree.image}
              alt={degree.name}
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute bottom-0 w-full bg-blue-900 text-white text-center py-3 font-semibold text-lg sm:text-xl">
              {degree.name}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
