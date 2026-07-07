import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldCheck, Trophy, Calendar, Copy, Check, ChevronRight, Bookmark } from 'lucide-react';
import { certificates, achievements } from '../data';
import { Certificate, Achievement } from '../types';

export default function CredentialsView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(achievements[0]);

  const handleCopyId = (certId: string) => {
    if (!certId) return;
    navigator.clipboard.writeText(certId);
    setCopiedId(certId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col z-10 w-full font-sans">
      
      {/* Visual Header */}
      <div className="border-b border-zinc-900 pb-4 flex justify-between items-end mb-10">
        <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white">Credentials & Accolades</h3>
        <span className="text-[10px] font-mono text-zinc-500 uppercase">Verification Hub</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Side: Professional Certifications (8 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-color,white)]" />
            <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-mono">Verified Certifications</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificates.map((cert) => (
              <motion.div
                key={cert.id}
                whileHover={{ 
                  y: -4,
                  borderColor: 'var(--accent-color, #ffffff)',
                  backgroundColor: 'rgba(14, 14, 14, 0.4)'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="border border-zinc-900 bg-[#0E0E0E]/40 p-5 flex flex-col justify-between gap-4 relative overflow-hidden group"
              >
                {/* Background decorative corner grids */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-zinc-900/40 pointer-events-none group-hover:border-zinc-700/60 transition-colors" />
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">{cert.issuer}</span>
                    <span className="text-[9px] font-mono text-zinc-500">{cert.date}</span>
                  </div>
                  
                  <h5 className="text-sm font-bold text-white group-hover:text-[var(--accent-color,white)] transition-colors line-clamp-1">
                    {cert.title}
                  </h5>
                </div>

                <div className="flex flex-col gap-3">
                  {/* Skills pill tags */}
                  <div className="flex flex-wrap gap-1">
                    {cert.skillsCovered.map((skill) => (
                      <span 
                        key={skill} 
                        className="text-[9px] font-mono text-zinc-400 bg-zinc-950 px-2 py-0.5 border border-zinc-900/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* ID Field with single-tap copy */}
                  {cert.credentialId && (
                    <div className="flex justify-between items-center border-t border-zinc-900/60 pt-3 mt-1">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-wider">Credential ID</span>
                        <span className="text-[10px] font-mono text-zinc-300 font-semibold truncate max-w-[150px]">
                          {cert.credentialId}
                        </span>
                      </div>
                      
                      <button
                        onClick={() => handleCopyId(cert.credentialId!)}
                        className="p-1.5 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-none text-zinc-500 hover:text-white transition-all outline-none cursor-pointer"
                        title="Copy License ID"
                      >
                        {copiedId === cert.credentialId ? (
                          <Check className="w-3.5 h-3.5 text-green-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Major Achievements Timeline / Details (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-mono">Key Accomplishments</h4>
            </div>
            <span className="text-[9px] font-mono text-zinc-500 uppercase">Interactive Log</span>
          </div>

          <div className="flex flex-col gap-3">
            {achievements.map((ach) => {
              const isSelected = selectedAchievement?.id === ach.id;
              return (
                <button
                  key={ach.id}
                  onClick={() => setSelectedAchievement(ach)}
                  className={`w-full text-left p-4 border transition-all cursor-pointer outline-none relative group ${
                    isSelected 
                      ? 'border-white bg-[#111111]/80 shadow-[0_0_15px_rgba(255,255,255,0.03)]' 
                      : 'border-zinc-900 bg-transparent hover:border-zinc-800 hover:bg-[#0A0A0A]'
                  }`}
                >
                  {/* Selected Indicator bar */}
                  {isSelected && (
                    <motion.div 
                      layoutId="activeAchLine" 
                      className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-white" 
                    />
                  )}

                  <div className="flex justify-between items-start gap-3">
                    <div className="flex flex-col gap-1 flex-1">
                      <div className="flex items-center gap-2 justify-between">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">{ach.issuer}</span>
                        <span className="text-[9px] font-mono text-zinc-400 font-bold">{ach.date}</span>
                      </div>
                      <h5 className="text-xs font-bold text-white group-hover:text-white transition-colors">
                        {ach.title}
                      </h5>
                    </div>
                    <ChevronRight className={`w-4 h-4 mt-1 text-zinc-600 group-hover:text-white transition-all ${isSelected ? 'translate-x-1 text-white' : ''}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Achievement Detail Reader Card */}
          <AnimatePresence mode="wait">
            {selectedAchievement && (
              <motion.div
                key={selectedAchievement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="border border-zinc-900 bg-zinc-950/40 p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                  <Bookmark className="w-3.5 h-3.5 text-zinc-500" />
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Detail compilation</span>
                </div>
                
                <div className="flex flex-col gap-1">
                  <h6 className="text-[11px] font-mono uppercase text-white font-semibold">
                    {selectedAchievement.highlight}
                  </h6>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light mt-1">
                    {selectedAchievement.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
