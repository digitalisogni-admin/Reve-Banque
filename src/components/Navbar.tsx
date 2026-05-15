import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Landmark } from 'lucide-react';
import { motion } from 'motion/react';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 bg-transparent pointer-events-auto"
      >
        <Link to="/" className="flex items-center gap-3 cursor-none">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="h-32 flex items-center justify-center"
          >
            <img src="/reve-banque.png" alt="Reve Banque logo" className="h-full w-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-2 py-1.5 items-center gap-1 cursor-none">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.div key={item.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to={item.path}
                  className={`block text-sm font-medium px-5 py-2 rounded-full transition-colors cursor-none ${
                    isActive 
                      ? 'bg-white/20 text-white shadow-sm' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.4)' }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:flex bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium px-6 py-2.5 rounded-full items-center gap-2 transition-colors pointer-events-auto cursor-none"
        >
          Open Account
        </motion.button>

        <button
          className="md:hidden text-white p-2 hover:bg-white/20 rounded-full transition-colors pointer-events-auto cursor-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 left-0 right-0 bottom-0 z-40 bg-black/95 backdrop-blur-xl pt-24 pb-6 px-6 flex flex-col gap-2 md:hidden pointer-events-auto overflow-y-auto cursor-none">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`text-xl font-medium py-4 border-b border-white/10 text-left transition-colors cursor-none ${
                  isActive ? 'text-white font-bold' : 'text-white/70 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <button className="mt-8 bg-white/20 border border-white/20 text-white text-lg font-medium px-6 py-4 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors cursor-none">
            Open Account
          </button>
        </div>
      )}
    </>
  );
}
