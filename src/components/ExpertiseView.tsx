import { useState } from 'react';
import { motion } from 'motion/react';
import { skillGroups } from '../data';

export default function ExpertiseView() {
  const [selectedGroupIdx, setSelectedGroupIdx] = useState(0);

  return (
    <div className="flex-1 flex flex-col z-10 w-full">
      <div className="border-b border-zinc-900 pb-4 flex justify-between items-end mb-8">
        <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white">Expertise & Skill Matrix</h3>
        <span className="text-[10px] font-mono text-zinc-500 uppercase">Interactive Build Analyzer</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side: Skill Category Selector & Skills Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-8 flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row border border-zinc-900 divide-y sm:divide-y-0 sm:divide-x divide-zinc-900">
            {skillGroups.map((group, idx) => (
              <button
                key={group.category}
                onClick={() => setSelectedGroupIdx(idx)}
                className={`flex-1 py-4 px-5 text-[10px] font-bold uppercase tracking-widest text-left transition-all cursor-pointer outline-none ${
                  selectedGroupIdx === idx 
                    ? 'bg-white text-black' 
                    : 'bg-[#0A0A0A] text-zinc-500 hover:text-white hover:bg-zinc-950'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>

          <div className="border border-zinc-900 bg-[#0E0E0E]/50 p-6 flex flex-col gap-6">
            <h4 className="text-[11px] font-mono uppercase text-zinc-500 tracking-widest border-b border-zinc-900 pb-2">
              COMPILING SKILL DETAILS
            </h4>

            <div className="flex flex-col gap-6">
              {skillGroups[selectedGroupIdx].skills.map((skill, sIdx) => (
                <div key={skill.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-white tracking-tight">{skill.name}</span>
                    <span className="text-[10px] font-mono text-zinc-400 font-bold">{skill.level}% CAPABILITY</span>
                  </div>
                  
                  {/* Progress Line */}
                  <div className="w-full h-1 bg-zinc-900 relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="absolute left-0 top-0 bottom-0 bg-white"
                    />
                  </div>

                  <p className="text-xs text-zinc-500 leading-relaxed font-light">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Quick Stats Column */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-4 flex flex-col gap-4 h-full"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.25 }}
            className="border border-zinc-900 p-6 bg-[#0E0E0E]/20 flex-1 flex flex-col justify-center min-h-[140px]"
          >
            <p className="text-[9px] text-zinc-600 font-mono uppercase mb-1">TOTAL EXP</p>
            <p className="text-3xl font-bold font-display text-white">4+ YEARS</p>
            <p className="text-xs text-zinc-500 mt-1 font-light leading-relaxed">Interactive prototyping and hardware-software systems engineering.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.35 }}
            className="border border-zinc-900 p-6 bg-[#0E0E0E]/20 flex-1 flex flex-col justify-center min-h-[140px]"
          >
            <p className="text-[9px] text-zinc-600 font-mono uppercase mb-1">CONTRIBUTIONS</p>
            <p className="text-3xl font-bold font-display text-white">12+ PROJECTS</p>
            <p className="text-xs text-zinc-500 mt-1 font-light leading-relaxed">Deployments across AI tools, IoT nodes, and custom simulator pipelines.</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
