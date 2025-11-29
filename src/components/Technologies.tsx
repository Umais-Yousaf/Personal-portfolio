"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const tech = [
  { name: "HTML", image: "/images/i (1).webp" },
  { name: "CSS", image: "/images/i.webp" },
  { name: "JavaScript", image: "/images/i (2).webp" },
  { name: "jQuery", image: "/images/i (3).webp" },
  { name: "Bootstrap", image: "/images/i (4).webp" },
  { name: "React JS", image: "/images/i (5).webp" },
  { name: "TypeScript", image: "/images/i (6).webp" },
  { name: "Tailwind CSS", image: "/images/i (7).webp" },
  { name: "Framer Motion", image: "/images/i (10).webp" },
  { name: "Material UI", image: "/images/i (11).webp" },
  { name: "Daisy UI", image: "/images/i (12).webp" },
  { name: "Vue", image: "/images/i (13).webp" },
  { name: "Node JS", image: "/images/i (14).webp" },
  { name: "Express JS", image: "/images/i (15).webp" },
  { name: "Next JS", image: "/images/i (16).webp" },
  { name: "Zego Cloud", image: "/images/i (17).webp" },
  { name: "AI", image: "/images/d3ffd94bbe2ad8333a5ce5217031fec6.jpg" },
];

export default function Technologies() {
  const [marqueeDuration, setMarqueeDuration] = useState(25); // default duration

  useEffect(() => {
    const updateDuration = () => {
      if (window.innerWidth < 640) {
        // Mobile screens → faster
        setMarqueeDuration(20);
      } else if (window.innerWidth < 1024) {
        // Tablet
        setMarqueeDuration(18);
      } else {
        // Desktop
        setMarqueeDuration(25);
      }
    };

    updateDuration();
    window.addEventListener("resize", updateDuration);
    return () => window.removeEventListener("resize", updateDuration);
  }, []);

  return (
    <section
      id="technologies"
      className="w-full bg-white py-20 px-6 max-w-7xl mx-auto overflow-hidden"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-900 mb-10 text-center md:text-left"
      >
        Technologies I Use
      </motion.h2>

      {/* Marquee Wrapper */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: marqueeDuration,
            ease: "linear",
          }}
        >
          {[...tech, ...tech].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="min-w-[140px] bg-white border border-gray-200 shadow-md rounded-xl p-4 flex flex-col items-center hover:shadow-xl transition duration-300 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain mb-3"
              />
              <p className="text-blue-900 font-semibold text-center text-sm">
                {item.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}