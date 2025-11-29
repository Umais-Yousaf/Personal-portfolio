"use client";
import{ useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar(): JSX.Element {
  const [open, setOpen] = useState(false);

  const navItems = [
    "About",
    "Projects",
    "Technologies",
    "Experience",
    "Degrees",
    "Contact Us",
  ];

  const desktopLink = {
    whileHover: { scale: 1.075 },
    transition: { type: "spring", stiffness: 300 },
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: -12 },
    show: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.05 } }),
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-blue-900"
        >
         UMAIS 
        </motion.h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-blue-900 font-medium items-center">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
              {...desktopLink}
              className="hover:text-blue-700 duration-200"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden text-blue-900 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="md:hidden bg-white px-6 pb-4 shadow-md"
          >
            <div className="flex flex-col gap-3 text-blue-900 font-medium pt-3">
              {navItems.map((item, i) => (
                <motion.a
                  key={item}
                  custom={i}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={mobileItemVariants}
                  href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                  className="block py-2 hover:text-blue-700 duration-150"
                  onClick={() => setOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}