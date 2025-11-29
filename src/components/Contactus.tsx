"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contactus"
      className="w-full bg-gradient-to-r from-blue-50 to-white py-24 px-6 max-w-6xl mx-auto rounded-xl shadow-xl"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-blue-900 mb-16 text-center md:text-left"
      >
        Contact Me
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Left Panel */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 justify-center items-center md:items-start md:w-1/3"
        >
          <h3 className="text-2xl font-semibold text-blue-900">Let's Talk</h3>
          <p className="text-blue-900 text-lg">
            
            <a
              href="https://wa.me/923350016759"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-green-500"
            >
              <FaWhatsapp size={28} /> +92 3350016759
            </a>
          </p>
          <p className="text-blue-900 text-sm md:text-base">
            I am available for <strong>web development inquiries</strong>,{" "}
            <strong>collaborations</strong>, and{" "}
            <strong>freelance projects</strong>.
          </p>
        </motion.div>

        {/* Right Panel - Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-2/3 flex flex-col gap-5 bg-white rounded-xl p-8 shadow-lg"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const subject = encodeURIComponent("Portfolio Contact Form");
            const body = encodeURIComponent(
              `First Name: ${form.firstName.value}\nLast Name: ${form.lastName.value}\nEmail: ${form.email.value}\nPhone: ${form.phone.value}\nMessage: ${form.message.value}`
            );
            window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
          }}
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaUser className="absolute top-3 left-3 text-blue-900" />
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="w-full border border-gray-300 rounded-lg px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
                required
              />
            </div>
            <div className="flex-1 relative">
              <FaUser className="absolute top-3 left-3 text-blue-900" />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="w-full border border-gray-300 rounded-lg px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
                required
              />
            </div>
          </div>

          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-blue-900" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-lg px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
          </div>

          <div className="relative">
            <FaPhone className="absolute top-3 left-3 text-blue-900" />
            <input
              type="tel"
              name="phone"
              placeholder="Contact Number"
              className="w-full border border-gray-300 rounded-lg px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900 resize-none"
            required
          />

          <button
            type="submit"
            className="bg-blue-900 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
