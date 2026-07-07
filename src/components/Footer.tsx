import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Tab } from '../types';

interface FooterProps {
  activeTab: Tab;
}

export default function Footer({ activeTab }: FooterProps) {
  const [tokyoTime, setTokyoTime] = useState('');

  // Live JST Clock (Tokyo is UTC+9)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Calculate JST time
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const jst = new Date(utc + 3600000 * 9);
      
      const hours = String(jst.getHours()).padStart(2, '0');
      const minutes = String(jst.getMinutes()).padStart(2, '0');
      const seconds = String(jst.getSeconds()).padStart(2, '0');
      
      setTokyoTime(`${hours}:${minutes}:${seconds}`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const getStepNumber = () => {
    switch (activeTab) {
      case 'home': return '01/';
      case 'about': return '02/';
      case 'expertise': return '03/';
      case 'works': return '04/';
      case 'credentials': return '05/';
      case 'contact': return '06/';
      default: return '01/';
    }
  };

  const getStepLabel = () => {
    switch (activeTab) {
      case 'home': return 'Index Portal';
      case 'about': return 'About Dossier';
      case 'expertise': return 'Capability Analyzer';
      case 'works': return 'Selected Case Studies';
      case 'credentials': return 'Verification Hub';
      case 'contact': return 'Outbox Socket';
      default: return 'Index Portal';
    }
  };

  return (
    <footer className="mt-12 sm:mt-16 border-t border-zinc-900 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-end z-10 w-full gap-6">
      <div className="flex flex-wrap gap-8 sm:gap-16 font-mono">
        <div>
          <p className="text-[9px] uppercase tracking-widest text-zinc-600 mb-2">Status</p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[11px] font-bold uppercase text-white tracking-wide">Available for projects</span>
          </div>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest text-zinc-600 mb-2">Based in</p>
          <span className="text-[11px] font-medium uppercase text-white tracking-wide">
            Tokyo, JP <span className="text-zinc-500 font-bold ml-1">[{tokyoTime} JST]</span>
          </span>
        </div>
      </div>

      <div className="flex items-baseline gap-4 self-end sm:self-auto select-none">
        <motion.span 
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[48px] sm:text-[60px] font-light leading-none tracking-tighter text-white font-display"
        >
          {getStepNumber()}
        </motion.span>
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500 whitespace-nowrap">
          {getStepLabel()}
        </span>
      </div>
    </footer>
  );
}
