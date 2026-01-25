"use client";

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

// split tech into 2 rows for mobile
const row1 = tech.filter((_, i) => i % 2 === 0);
const row2 = tech.filter((_, i) => i % 2 !== 0);

export default function Technologies() {
  const [speed, setSpeed] = useState(30);

  useEffect(() => {
    const updateSpeed = () => {
      if (window.innerWidth < 640) {
        setSpeed(18); // mobile faster
      } else if (window.innerWidth < 1024) {
        setSpeed(24);
      } else {
        setSpeed(32);
      }
    };

    updateSpeed();
    window.addEventListener("resize", updateSpeed);
    return () => window.removeEventListener("resize", updateSpeed);
  }, []);

  return (
    <section
      id="technologies"
      className="w-full bg-white py-20 px-6 max-w-7xl mx-auto overflow-hidden"
    >
      <h2 className="text-3xl font-bold text-blue-900 mb-10 text-center md:text-left">
        Technologies I Use
      </h2>

      {/* ================= MOBILE TWO-LINE MARQUEE ================= */}
      <div className="sm:hidden space-y-6 overflow-hidden">
        {[row1, row2].map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-4 marquee-track"
            style={{
              animationDuration: `${speed}s`,
              animationDirection: rowIndex === 1 ? "reverse" : "normal",
            }}
          >
            {[...row, ...row].map((item, index) => (
              <div
                key={index}
                className="min-w-[120px] bg-white border border-gray-200 shadow-md rounded-xl p-3 flex flex-col items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-contain mb-2"
                />
                <p className="text-blue-900 font-semibold text-xs text-center">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* ================= DESKTOP MARQUEE ================= */}
      <div className="relative w-full overflow-hidden hidden sm:block">
        <div
          className="flex gap-6 marquee-track"
          style={{ animationDuration: `${speed}s` }}
        >
          {[...tech, ...tech].map((item, index) => (
            <div
              key={index}
              className="min-w-[140px] bg-white border border-gray-200 shadow-md rounded-xl p-4 flex flex-col items-center transition duration-300 hover:scale-110 hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain mb-3"
              />
              <p className="text-blue-900 font-semibold text-center text-sm">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MARQUEE CSS ================= */}
      <style jsx>{`
        .marquee-track {
          animation: marquee linear infinite;
        }

        @keyframes marquee {
          from {
            transform: translateX(0%);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
