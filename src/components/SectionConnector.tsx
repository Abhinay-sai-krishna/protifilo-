import { motion } from 'motion/react';

interface SectionConnectorProps {
  delay?: number;
  label?: string;
}

export default function SectionConnector({ delay = 0, label }: SectionConnectorProps) {
  return (
    <div className="flex flex-col items-center justify-center h-24 sm:h-36 -my-12 sm:-my-18 relative z-20 pointer-events-none select-none">
      {/* Centered high-tech visual connector */}
      <div className="w-[1px] h-full bg-gradient-to-b from-zinc-900/10 via-zinc-800/80 to-zinc-900/10 relative">
        {/* Animated fluid data stream signal flowing down */}
        <motion.div
          initial={{ top: "-30%", opacity: 0 }}
          animate={{ 
            top: ["-30%", "100%"],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay
          }}
          className="absolute left-1/2 -translate-x-1/2 w-[2px] h-14 bg-gradient-to-b from-transparent via-white to-transparent"
        />
        
        {/* Floating crosshair or hardware node in the middle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0.5 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-2.5 h-2.5 bg-black border border-zinc-800 rotate-45 flex items-center justify-center shadow-[0_0_8px_rgba(255,255,255,0.05)]"
          >
            <div className="w-1 h-1 bg-[var(--accent-color,white)] rounded-full"></div>
          </motion.div>
          {label && (
            <motion.span 
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 0.4, y: 0 }}
              viewport={{ once: true }}
              className="text-[8px] font-mono text-zinc-400 uppercase tracking-[0.25em] mt-3 bg-[#0A0A0A] px-2 py-0.5 border border-zinc-900/40 whitespace-nowrap"
            >
              {label}
            </motion.span>
          )}
        </div>
      </div>
    </div>
  );
}
