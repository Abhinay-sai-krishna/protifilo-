import { motion } from 'motion/react';
import { ArrowRight, Check, Sparkles, FolderGit2 } from 'lucide-react';

interface HomeViewProps {
  onExploreWorks: () => void;
  openPortfolioModal: () => void;
}

export default function HomeView({ onExploreWorks, openPortfolioModal }: HomeViewProps) {
  return (
    <div className="flex-1 flex flex-col justify-end relative select-none min-h-[60vh] sm:min-h-[70vh]">
      
      {/* Massive Background Typography with elegant responsive resizing */}
      <div className="absolute left-[-16px] sm:left-[-40px] top-[-30px] sm:top-[-45px] pointer-events-none select-none z-0">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.03, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[90px] sm:text-[140px] md:text-[180px] lg:text-[220px] font-black leading-[0.75] tracking-[-0.06em] text-white uppercase whitespace-nowrap"
        >
          AI & SYSTEMS<br/>DEVELOPMENT
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10 w-full mt-10">
        {/* Main Side: Name, Hero Heading, Bio, CV Booklet Button */}
        <div className="lg:col-span-8 flex flex-col items-start justify-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.3em] text-[#A1A1AA] mb-4 font-mono flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-color,white)]" />
            AI Developer & Full-Stack Systems Engineer
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-[50px] sm:text-[75px] md:text-[90px] font-extrabold leading-[0.95] tracking-[-0.04em] text-white uppercase font-display mb-6"
          >
            Abhinay <br/> Sai Krishna
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base leading-relaxed text-[#A1A1AA] max-w-[620px] font-light mb-8"
          >
            Electronics and Communication Engineering (ECE) student specializing in artificial intelligence architectures, robust IoT integrations, and full-stack software development. Bridging complex software neural nets with low-level microcontrollers.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            {/* Interactive PDF Action Button */}
            <button 
              onClick={openPortfolioModal}
              className="group cursor-pointer flex items-center justify-between bg-white hover:bg-zinc-200 focus-visible:ring-2 focus-visible:ring-[var(--accent-color,white)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0a0a0a] text-black p-4 px-6 rounded-none w-full sm:w-fit gap-10 transition-all duration-300 transform active:scale-[0.98] outline-none"
            >
              <span className="text-[11px] font-bold uppercase tracking-widest">
                Access Full CV Booklet
              </span>
              <div className="w-8 h-px bg-black group-hover:w-12 transition-all duration-300"></div>
            </button>

            {/* Explore Works Button */}
            <button 
              onClick={onExploreWorks}
              className="group cursor-pointer flex items-center justify-center gap-2 border border-zinc-900 hover:border-zinc-700 focus-visible:border-[var(--accent-color,white)] focus-visible:ring-1 focus-visible:ring-[var(--accent-color,white)]/50 bg-transparent text-white p-4 px-6 rounded-none w-full sm:w-fit transition-all duration-300 transform active:scale-[0.98] outline-none"
            >
              <FolderGit2 className="w-4 h-4 text-zinc-500 group-hover:text-[var(--accent-color,white)] transition-colors" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                View My Projects
              </span>
            </button>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[9px] uppercase tracking-widest text-zinc-600 font-mono mt-3"
          >
            Updated July 2026 • 2.4 MB • Interactive Resume Booklet
          </motion.p>
        </div>

        {/* Right Side: Brutalist Highlight list */}
        <div className="lg:col-span-4 flex flex-col gap-6 border-l border-zinc-900/60 pl-0 lg:pl-8 py-4 h-full justify-center">
          <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider mb-2">
            Focus Parameters
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
              <span className="text-[var(--accent-color,white)] font-bold font-mono">01/</span>
              <div>
                <p className="text-xs font-bold text-zinc-300 uppercase">AI Agents & LLMs</p>
                <p className="text-[11px] text-zinc-500 font-light mt-0.5">LangChain development, automated multi-agent chains, and custom prompt loops.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-[var(--accent-color,white)] font-bold font-mono">02/</span>
              <div>
                <p className="text-xs font-bold text-zinc-300 uppercase">IoT & Embedded Systems</p>
                <p className="text-[11px] text-zinc-500 font-light mt-0.5">ESP32 register mapping, real-time FreeRTOS tasks, and MQTT telemetry streams.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-[var(--accent-color,white)] font-bold font-mono">03/</span>
              <div>
                <p className="text-xs font-bold text-zinc-300 uppercase">Full-Stack Integration</p>
                <p className="text-[11px] text-zinc-500 font-light mt-0.5">Building beautiful, scalable React systems powered by Vite and Tailwind CSS.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
