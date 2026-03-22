import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <nav className="flex items-center justify-between px-6 md:px-12 lg:px-20 py-5">
        {/* Left nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#collections" className="nav-link">Collections</a>
          <a href="#bespoke" className="nav-link">Bespoke</a>
          <a href="#about" className="nav-link">About</a>
        </div>

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="font-serif text-xl md:text-2xl font-light tracking-tight">Nabagereka</span>
          <img
            src="/nabagereka logo black.png"
            alt="Nabagereka Clothing"
            className="h-6 md:h-8 w-auto"
          />
          <span className="font-serif text-xl md:text-2xl font-light tracking-tight">Clothing</span>
        </a>

        {/* Right nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#sustainability" className="nav-link">Sustainability</a>
          <a href="#lookbook" className="nav-link">Lookbook</a>
          {/* Cart icon - thin custom SVG */}
          <button className="nav-link" aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden nav-link"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <line x1="4" y1="8" x2="20" y2="8" />
              <line x1="4" y1="16" x2="20" y2="16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="md:hidden overflow-hidden bg-background"
          >
            <div className="flex flex-col items-center gap-6 py-10">
              {["Collections", "Bespoke", "About", "Sustainability", "Lookbook"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-link text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;
