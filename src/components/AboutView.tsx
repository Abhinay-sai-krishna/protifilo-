import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Calendar, CornerDownRight, Cpu } from 'lucide-react';
import abhinayImg from '../assets/images/profile_portrait_1783408205976.jpg';

export default function AboutView() {
  return (
    <div className="flex-1 flex flex-col z-10 w-full font-sans">
      
      {/* Visual Header */}
      <div className="border-b border-zinc-900 pb-4 flex justify-between items-end mb-10">
        <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white">Profile & Education</h3>
        <span className="text-[10px] font-mono text-zinc-500 uppercase">SYS_BIO_DATA</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column: Portrait dossier block (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative p-1 border border-zinc-900 bg-black w-full aspect-square max-w-[340px] flex items-center justify-center overflow-hidden group shadow-2xl"
          >
            {/* Corner Bracket Accents */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-zinc-700 pointer-events-none group-hover:border-white transition-colors duration-500"></div>
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-zinc-700 pointer-events-none group-hover:border-white transition-colors duration-500"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-zinc-700 pointer-events-none group-hover:border-white transition-colors duration-500"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-zinc-700 pointer-events-none group-hover:border-white transition-colors duration-500"></div>

            <img 
              src={abhinayImg} 
              alt="Abhinay Saikrishna Portrait" 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 contrast-105 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
              referrerPolicy="no-referrer"
            />

            {/* Premium Interactive Laser Scan line */}
            <motion.div
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-0 right-0 h-[1.5px] bg-[var(--accent-color,white)]/60 pointer-events-none z-10 shadow-[0_0_6px_var(--accent-color)]"
            />

            {/* Ambient subtle label overlay */}
            <div className="absolute bottom-3 right-3 bg-black/95 px-2.5 py-1 border border-zinc-800 text-[8px] font-mono text-zinc-400 select-none tracking-widest uppercase">
              ABHINAY_NODE_01
            </div>
          </motion.div>
          
          {/* Dossier status tags */}
          <div className="w-full max-w-[340px] mt-4 font-mono text-[9px] text-zinc-500 flex justify-between px-1">
            <span>STATUS: ACTIVE_RESEARCHER</span>
            <span>IP: LOCAL_MESH_NODE</span>
          </div>
        </div>

        {/* Right Column: Bio & Comprehensive Education Milestones (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Bio Overview */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-mono flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[var(--accent-color,white)]" />
              Developer Dossier
            </h4>
            <p className="text-base font-light text-zinc-300 leading-relaxed">
              I am an Electronics and Communication Engineering (ECE) student specializing at the intersection of Artificial Intelligence, hardware-oriented Internet of Things (IoT), and full-stack software development. My engineering philosophy revolves around creating tight on-edge pipelines, robust automation systems, and responsive user-centric interfaces.
            </p>
          </div>

          <div className="h-px bg-zinc-900/60" />

          {/* Education Details Segment */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[var(--accent-color,white)]" />
              <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-mono">Education Timeline</h4>
            </div>

            <div className="border-l border-zinc-900 pl-6 ml-2 relative flex flex-col gap-8">
              
              {/* Primary Undergrad Degree */}
              <div className="relative">
                {/* Custom dot indicator */}
                <div className="absolute left-[-29px] top-1.5 w-2.5 h-2.5 bg-black border border-white rotate-45 flex items-center justify-center">
                  <div className="w-1 h-1 bg-[var(--accent-color,white)] rounded-full"></div>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 mb-2">
                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Undergraduate Degree</span>
                    <h5 className="text-base font-bold text-white uppercase mt-0.5">
                      B.Tech in Electronics & Communication Engineering
                    </h5>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-2.5 py-1 border border-zinc-900 self-start">
                    2022 — 2026 (Expected)
                  </span>
                </div>

                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-4">
                  Focused on deep learning models, advanced microcontroller register programming, digital signal processing, and low-latency wireless networks. Successfully maintained a premier academic ranking while engineering hardware prototypes and AI agents.
                </p>

                {/* KPI/Stats Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono mt-3">
                  <div className="border border-zinc-900/80 bg-zinc-950/20 p-3 flex flex-col gap-1">
                    <span className="text-[8px] text-zinc-500 uppercase tracking-wider">CUMULATIVE GPA</span>
                    <span className="text-sm font-bold text-white flex items-baseline gap-1">
                      9.45 <span className="text-[10px] text-zinc-500">/ 10</span>
                    </span>
                  </div>
                  <div className="border border-zinc-900/80 bg-zinc-950/20 p-3 flex flex-col gap-1">
                    <span className="text-[8px] text-zinc-500 uppercase tracking-wider">ACADEMIC STANDING</span>
                    <span className="text-sm font-bold text-[var(--accent-color,white)]">
                      Top 3% of Cohort
                    </span>
                  </div>
                  <div className="border border-zinc-900/80 bg-zinc-950/20 p-3 flex flex-col gap-1">
                    <span className="text-[8px] text-zinc-500 uppercase tracking-wider">HONORS LIST</span>
                    <span className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-500" /> Dean’s List
                    </span>
                  </div>
                </div>
              </div>

              {/* Research or Concentration Focus Modules */}
              <div className="relative">
                {/* Custom node indicator */}
                <div className="absolute left-[-27.5px] top-1.5 w-1.5 h-1.5 bg-zinc-700 rounded-full"></div>

                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Core Technical Focus Areas</span>
                <h6 className="text-xs font-bold text-zinc-300 uppercase mt-0.5 mb-2">Specialization & Electives</h6>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  <div className="flex gap-2.5 items-start">
                    <CornerDownRight className="w-3.5 h-3.5 text-zinc-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-white font-mono uppercase">AI & Deep Learning on Edge</p>
                      <p className="text-[11px] text-zinc-400 font-light mt-0.5">CNN hyperparameter optimization, speech classification, computer vision pipelines, and agentic workflows.</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <CornerDownRight className="w-3.5 h-3.5 text-zinc-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-white font-mono uppercase">IoT & Embedded Systems</p>
                      <p className="text-[11px] text-zinc-400 font-light mt-0.5">ESP32 registers, FreeRTOS task coordination, low-power BLE, MQTT stream broker integration, and smart solar tracking.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
