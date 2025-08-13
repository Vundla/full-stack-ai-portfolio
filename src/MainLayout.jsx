import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiHome, FiUser, FiBriefcase, FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

export default function MainLayout() {
  const [activeLink, setActiveLink] = useState("home");

  const navLinks = [
    { name: "Home", path: "/", icon: <FiHome /> },
    { name: "About", path: "/about", icon: <FiUser /> },
    { name: "Projects", path: "/projects", icon: <FiBriefcase /> },
    { name: "Contact", path: "/contact", icon: <FiMail /> }
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <motion.div 
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-64 bg-gradient-to-b from-indigo-900 to-purple-800 text-white shadow-lg"
      >
        <div className="p-6 flex flex-col h-full">
          {/* Profile Section */}
          <div className="flex flex-col items-center mb-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-32 h-32 rounded-full border-4 border-white overflow-hidden mb-4"
            >
              <img 
                src="/profile.jpg" 
                alt="Your Name" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <h2 className="text-xl font-bold">Your Name</h2>
            <p className="text-indigo-200">Your Profession</p>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href={link.path}
                    className={`flex items-center p-3 rounded-lg transition-colors ${activeLink === link.name.toLowerCase() ? 'bg-white text-indigo-900' : 'hover:bg-indigo-800'}`}
                    onClick={() => setActiveLink(link.name.toLowerCase())}
                  >
                    <span className="mr-3">{link.icon}</span>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="mt-auto flex justify-center space-x-4">
            <motion.a 
              whileHover={{ y: -3 }}
              href="https://github.com/yourusername"
              target="_blank"
              className="text-2xl"
            >
              <FiGithub />
            </motion.a>
            <motion.a 
              whileHover={{ y: -3 }}
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="text-2xl"
            >
              <FiLinkedin />
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-8"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}