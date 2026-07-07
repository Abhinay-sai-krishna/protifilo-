import { Tab } from '../types';
import { motion } from 'motion/react';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export default function Navbar({ 
  activeTab, 
  setActiveTab 
}: NavbarProps) {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Skills' },
    { id: 'works', label: 'Projects' },
    { id: 'credentials', label: 'Certificates & Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 bg-[#0A0A0A]/85 backdrop-blur-md py-4 mb-12 sm:mb-16 z-30 border-b border-zinc-900/30 flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-4">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-wrap items-center gap-4"
      >
        <button 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-color,white)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] rounded-xs"
          aria-label="Navigate to Home section"
        >
          <div className="bg-white text-black font-black text-xs px-2 py-1 tracking-tighter select-none">
            ASK
          </div>
          <div className="text-sm font-black tracking-widest text-white whitespace-nowrap select-none">
            ABHINAY SAI KRISHNA
          </div>
        </button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        className="flex flex-wrap gap-x-8 gap-y-2 text-[10px] uppercase tracking-[0.2em] font-bold"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative py-1 cursor-pointer transition-colors duration-300 select-none outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-color,white)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] rounded-xs px-1"
              style={{ color: isActive ? '#FFFFFF' : '#71717A' }}
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
