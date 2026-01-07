// src/components/layout/Navbar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDarkMode } from '../../hooks/useDarkMode';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useDarkMode();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-bg/80 backdrop-blur-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="text-2xl md:text-3xl font-bold text-accent">
          {'KEYSTECH'}
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 text-text-secondary font-medium">
          {navLinks.map(link => (
            <li key={link.name}>
              <Link to={link.path} className="hover:text-accent transition">
                {link.name}
              </Link>
            </li>
          ))}
          <button onClick={toggleTheme} className="p-3 rounded-xl bg-card">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-bg/95 backdrop-blur-lg border-t border-white/10"
        >
          <ul className="py-4">
            {navLinks.map(link => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="block px-8 py-3 text-lg hover:bg-accent/10 hover:text-accent"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}