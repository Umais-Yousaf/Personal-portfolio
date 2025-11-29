"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Gym Website",
    image: "/images/Screenshot 2025-11-29 064919.png",
    url: "https://ab-gym-kappa.vercel.app/",
  },
  {
    title: "Photography Webapp",
    image: "/images/Screenshot 2025-11-29 065314.png",
    url: "https://photography-webapp.vercel.app/",
  },
  {
    title: "Image Slider",
    image: "/images/Screenshot 2025-11-29 065439.png",
    url: "https://new-project-xi-ebon.vercel.app/",
  },
  {
    title: "E commerce",
    image: "/images/Screenshot 2025-11-29 065700.png",
    url: "https://e-commerce-kappa-six-33.vercel.app/",
  },
  {
    title: "Weather App",
    image: "/images/Screenshot 2025-11-29 070404.png",
    url: "https://weather-fast-app.netlify.app/",
  },
  {
    title: "Video Conferencing App",
    image: "/images/Screenshot 2025-11-29 070326.png",
    url: "https://video-conf-chi.vercel.app/",
  },
  {
    title: "Microsoft Clone",
    image: "/images/Screenshot 2025-11-29 070804.png",
    url: "https://microsoft-roan-ten.vercel.app/",
  },
  {
    title: "GTA VICE CITY Website",
    image: "/images/Screenshot 2025-11-29 071006.png",
    url: "https://gta-clone.netlify.app/",
  },
  {
    title: "Business Website Clone",
    image: "/images/Screenshot 2025-11-29 071201.png",
    url: "https://latest-delta-five.vercel.app/",
  },
  {
    title: "MY CV",
    image: "/images/Screenshot 2025-11-29 071438.png",
    url: "https://cv-snowy-eta.vercel.app/",
  },
  {
    title: "Photography Clone with VUE.js",
    image: "/images/Screenshot 2025-11-29 071826.png",
    url: "https://vue-two-topaz-30.vercel.app/",
  },
  {
    title: "Calculator",
    image: "/images/Screenshot 2025-11-29 071959.png",
    url: "https://calculator-dusky-delta-65.vercel.app/",
  },
  {
    title: "Spotify Clone",
    image: "/images/Screenshot 2025-11-29 072110.png",
    url: "https://spotify-mauve-three.vercel.app/",
  },
  {
    title: "Apple Website",
    image: "/images/Screenshot 2025-11-29 072407.png",
    url: "https://apple-sigma-ten.vercel.app/",
  },
  {
    title: "Customer Portfolio",
    image: "/images/Screenshot 2025-11-29 072544.png",
    url: "https://next-green-rho.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full bg-white py-20 px-6 max-w-6xl mx-auto"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-900 mb-10 text-center md:text-left"
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white shadow-xl rounded-2xl overflow-hidden cursor-pointer border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            {/* Image */}
            <div className="relative w-full h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* Title & Button */}
            <div className="p-4 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-blue-900">
                {project.title}
              </h3>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-blue-700 font-medium hover:underline"
              >
                See Live Project <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
