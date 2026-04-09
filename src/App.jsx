import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import CalendarLayout from './components/CalendarLayout';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 md:p-8 font-sans transition-colors duration-500
      ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-200 text-slate-900'}
    `}>
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50">
        <button
          onClick={() => setIsDark(!isDark)}
          className={`p-3 rounded-full shadow-lg backdrop-blur-md border transition-all 
            ${isDark ? 'bg-slate-800/50 border-slate-700 text-sky-400 hover:bg-slate-700/50' : 'bg-white/50 border-white text-sky-600 hover:bg-white'}
          `}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div 
                key="moon"
                initial={{ rotate: -90, scale: 0.5, opacity: 0 }} 
                animate={{ rotate: 0, scale: 1, opacity: 1 }} 
                exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div 
                key="sun"
                initial={{ rotate: 90, scale: 0.5, opacity: 0 }} 
                animate={{ rotate: 0, scale: 1, opacity: 1 }} 
                exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-6 h-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      <motion.div 
        initial={{ y: 50, opacity: 0, filter: "blur(10px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-6xl"
      >
        <CalendarLayout isDark={isDark} />
      </motion.div>
    </div>
  );
}

export default App;
