import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useState } from "react";

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0, y: 3 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, straggerChildren: 0.2 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const [sent, setSent] = useState(false);

  return (
    <motion.section
      id="contact"
      className="py-20 bg-gray-900 dark:bg-black text-white text-center"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2 className="text-4xl font-bold mb-8" variants={childVariants}>
        Get In Touch
      </motion.h2>
      <motion.p
        className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
        variant={childVariants}
      >
        I'm always open to new opportunities and collaborations! Whether it's a
        project idea, feedback, or just to say hi — feel free to reach out.
      </motion.p>

      {/* Contact Form */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:to-gray-900 p-10 rounded-2xl shadow-lg">
        {/*Left contact info */}
        <motion.div
          variants={childVariants}
          className="flex flex-col justify-center text-left space-y-6"
        >
          <h3 className="text-3xl font-bold text-indigo-400 mb-4">
            Contact Us
          </h3>
          <p className="flex text-gray-400">
            Feel free to reach out for collaborations or just a friendly hello
          </p>

          <div className="space-y-3 text-gray-400">
            <div className="flex items-center gap-3">
              <span className="text-indigo-400 text-xl">📧</span>
              <span>rizafrivaldi@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-indigo-400 text-xl">📍</span>
              <span>Jakarta, Indonesia</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-indigo-400 text-xl">📞</span>
              <span>(+62) 813-4706-5525</span>
            </div>
          </div>
        </motion.div>
        {/*Right contact form */}
        <motion.form
          variants={childVariants}
          className="flex flex-col justify-center space-y-4 bg-gray-800/60 dark:bg-gray-900/70 backdrop-blur-md p-8 rounded-2xl shadow-lg"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 3000);
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-md bg-gray-700 focus:ring-indigo-500 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-md bg-gray-700 focus:ring-indigo-500 outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 rounded-md bg-gray-700 focus:ring-indigo-500 outline-none"
          ></textarea>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition"
          >
            Send Message
          </motion.button>
          {sent && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-400 text-sm mt-2"
            >
              Message sent succesfully (demo only)
            </motion.p>
          )}
        </motion.form>
      </div>
      {/* Social Links */}
      <motion.div
        className="flex justify-center gap-6 mt-10 text-2xl"
        variants={childVariants}
      >
        {[
          { href: "https://github.com", icon: <FaGithub /> },
          { href: "https://linkedin.com", icon: <FaLinkedin /> },
          { href: "mailto:rizafrivaldi@gmail.com", icon: <FaEnvelope /> },
        ].map(({ href, icon }, index) => (
          <motion.a
            key={index}
            href={href}
            whileHover={{
              scale: 1.2,
              color: "#6366f1",
              textShadow: "0px 0px 8px #6366f1",
            }} // Glow Effect
            transition={{ type: "spring", stiffness: 300 }}
            className="transition"
          >
            {icon}
          </motion.a>
        ))}
      </motion.div>
      {/*
        <a
          href="https://github.com"
          className="hover:text-indigo-400 transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com"
          className="hover:text-indigo-400 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="mailto:rizafrivaldi@gmail.com"
          className="hover:text-indigo-400 transition"
        >
          <FaEnvelope />
        </a> */}
    </motion.section>
  );
}
