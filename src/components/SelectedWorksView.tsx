import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { projects } from '../data';
import { ArrowLeft, Play, Pause, RefreshCw, Layers, Radio, Volume2, Plus, Trash2 } from 'lucide-react';

const TECH_DICTIONARY: Record<string, string> = {
  'Python': 'High-level programming language optimized for artificial intelligence, machine learning, and rapid backend logic.',
  'Raspberry Pi': 'Credit-card-sized single-board computer utilized for on-edge processing and direct hardware GPIO automation.',
  'Google Assistant': 'Cloud NLP service integrated via developer APIs to parse multi-dialect speech commands.',
  'IoT': 'Internet of Things paradigm linking physical hardware controllers and actuators to software interfaces.',
  'Wi-Fi': 'Local wireless networking protocol used for remote telemetry logging and cloud server synchronization.',
  'Bluetooth': 'Short-range wireless protocol used for peer-to-peer physical machine couplings and offline triggers.',
  'OpenCV': 'Open-source computer vision library used to read, manipulate, and extract features from video frames.',
  'TensorFlow': 'Open-source end-to-end framework optimized for training and deploying deep neural networks.',
  'Keras': 'User-friendly, high-level neural network API designed to prototype and run deep learning algorithms.',
  'CNN Models': 'Convolutional Neural Networks custom-trained to extract features and detect tampering in media files.',
  'Deep Learning': 'Advanced branch of machine learning modeling complex structural representations using dense neural nodes.',
  'NLP': 'Natural Language Processing techniques decoded to extract meaning, entities, and intents from human speech.',
  'Text-to-Speech': 'Speech synthesis technology translating processed system response strings into human voice waveforms.',
  'Speech Recognition': 'Acoustic modeling technology translating spoken audio signals into structured command characters.',
  'APIs': 'Application Programming Interfaces enabling secure data exchange and microservice triggers.',
  'AI/ML': 'Artificial Intelligence algorithms and predictive models designed to automate decision pipelines.',
  'Sound Classification': 'Digital signal processing and ML classifiers identifying emergency sound signatures under high noise.',
  'Alert Integrations': 'Automated notification pipelines via Twilio and N8n delivering real-time emergency SMS and phone calls.'
};

interface TechTagWithTooltipProps {
  key?: React.Key;
  techName: string;
  className?: string;
  isClickable?: boolean;
}

function TechTagWithTooltip({ techName, className = '', isClickable = true }: TechTagWithTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);
  const definition = TECH_DICTIONARY[techName] || TECH_DICTIONARY[techName.trim()] || 'Development and system integration tool.';

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.span 
        whileHover={isClickable ? { scale: 1.05, borderColor: 'var(--accent-color,white)', color: 'var(--accent-color,white)' } : undefined}
        className={`text-[9px] font-mono transition-colors cursor-help block select-none ${className}`}
      >
        {techName}
      </motion.span>
      
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            style={{ x: '-50%' }}
            className="absolute bottom-full left-1/2 mb-2 z-50 w-52 bg-[#0c0c0c]/98 border border-zinc-800 p-2.5 shadow-2xl pointer-events-none text-left"
          >
            {/* Minimalist Tech tag decoration line */}
            <div className="h-[2px] w-4 bg-[var(--accent-color,white)] mb-1.5" />
            
            <p className="text-[10px] font-bold text-white uppercase tracking-wider mb-1 font-mono">
              {techName}
            </p>
            <p className="text-[9px] text-zinc-400 normal-case leading-relaxed font-mono font-light">
              {definition}
            </p>
            
            {/* Tech Corner design decorations */}
            <div className="absolute top-1 right-1 w-1 h-1 border-t border-r border-zinc-700"></div>
            <div className="absolute bottom-1 right-1 w-1 h-1 border-b border-r border-zinc-700"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface SelectedWorksViewProps {
  onViewProject?: (id: string) => void;
}

export default function SelectedWorksView({ onViewProject }: SelectedWorksViewProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col z-10 w-full">
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-8 w-full"
          >
            <div className="border-b border-zinc-900 pb-4 flex justify-between items-end">
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white">Selected Works</h3>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">4 Production Modules</span>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-col divide-y divide-zinc-900"
            >
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.01, 
                    x: 6,
                    backgroundColor: 'rgba(12, 12, 12, 0.95)',
                    borderColor: 'var(--accent-color)'
                  }}
                  whileTap={{ scale: 0.995 }}
                  className="group py-8 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-6 px-4 -mx-4 border-l-2 border-transparent transition-all font-sans"
                  onClick={() => {
                    setSelectedProject(project);
                    if (onViewProject) onViewProject(project.id);
                  }}
                >
                  <div className="flex items-start gap-8 md:gap-16">
                    <span className="text-[40px] md:text-[60px] font-light font-display leading-none text-zinc-800 group-hover:text-[var(--accent-color)] transition-colors duration-300">
                      {project.id}/
                    </span>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
                        {project.category}
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:translate-x-2 transition-transform duration-300 mt-1">
                        {project.title}
                      </h4>
                      <p className="text-sm text-zinc-400 mt-2 max-w-xl font-light">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end md:self-auto" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      {project.tech.slice(0, 3).map((t) => (
                        <TechTagWithTooltip 
                          key={t}
                          techName={t}
                          className="text-zinc-500 uppercase border border-zinc-900 px-2 py-0.5"
                        />
                      ))}
                    </div>
                    <motion.div 
                      whileHover={{ scale: 1.15, rotate: 45, borderColor: 'var(--accent-color)', color: 'var(--accent-color)' }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-[var(--accent-color)] group-hover:text-[var(--accent-color)] transition-all"
                    >
                      <span className="text-xs font-mono font-bold">→</span>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-8 w-full"
          >
            {/* Back Button */}
            <motion.button
              whileHover={{ x: -6, scale: 1.02, color: 'var(--accent-color)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={() => setSelectedProject(null)}
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-[var(--accent-color)] transition-colors cursor-pointer w-fit outline-none"
            >
              <ArrowLeft className="w-4 h-4 text-current" />
              <span>Back to Selection</span>
            </motion.button>

            {/* Project Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="lg:col-span-8"
              >
                <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="text-5xl sm:text-7xl font-extrabold tracking-tighter text-white uppercase font-display mt-2 leading-[0.95]">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-zinc-500 uppercase tracking-widest font-mono mt-1">
                  {selectedProject.subtitle}
                </p>
                <p className="text-base text-zinc-300 font-light mt-6 leading-relaxed max-w-2xl">
                  {selectedProject.fullDescription}
                </p>
              </motion.div>

              {/* Specs Panel */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
                className="lg:col-span-4 bg-zinc-950 p-6 border border-zinc-900 font-mono text-xs"
              >
                <p className="text-[10px] uppercase text-zinc-500 tracking-widest mb-4 border-b border-zinc-900 pb-2">METRIC TELEMETRY</p>
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-[9px] text-zinc-600 uppercase">ROLE</p>
                    <p className="text-xs text-white font-bold uppercase">{selectedProject.role}</p>
                  </div>
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-[9px] text-zinc-600 uppercase">{m.label}</p>
                      <p className="text-sm text-white font-bold uppercase">{m.value}</p>
                    </div>
                  ))}
                  <div>
                    <p className="text-[9px] text-zinc-600 uppercase">TECH STACK</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedProject.tech.map((t) => (
                        <TechTagWithTooltip 
                          key={t}
                          techName={t}
                          className="bg-zinc-900 text-zinc-400 border border-transparent hover:border-zinc-800 px-2 py-0.5"
                          isClickable={false}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Interactive Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
              {/* Features List */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="lg:col-span-6 flex flex-col gap-4"
              >
                <h4 className="text-sm font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">Key Features</h4>
                <ul className="flex flex-col gap-4">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <span className="text-xs font-mono text-zinc-600 font-bold mt-1">[{idx + 1}]</span>
                      <p className="text-sm text-zinc-400 font-light leading-relaxed">{feature}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Simulated Feature Playground (LIVE) */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
                className="lg:col-span-6 flex flex-col gap-4"
              >
                <h4 className="text-sm font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Interactive Core Simulation
                </h4>
                
                {selectedProject.id === '01' && <IotAutomationSimulator />}
                {selectedProject.id === '02' && <DeepFakeDetectorSimulator />}
                {selectedProject.id === '03' && <AiVoiceAssistantSimulator />}
                {selectedProject.id === '04' && <ProjectJeevanSimulator />}
              </motion.div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================
   01/ IoT Home Automation Simulator
   ========================================== */
function IotAutomationSimulator() {
  const [appliances, setAppliances] = useState({
    lights: false,
    fan: false,
    ac: false,
    pump: false,
  });
  const [logs, setLogs] = useState<string[]>([
    '[SYSTEM] Booted Raspberry Pi Zero W',
    '[SYSTEM] Connected to Google Assistant APIs',
    '[SYSTEM] Wi-Fi Status: Connected (IP: 192.168.1.45)',
    '[IDLE] Waiting for multilingual voice command...'
  ]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs((prev) => [`[${timestamp}] ${message}`, ...prev.slice(0, 7)]);
  };

  const handleToggle = (key: keyof typeof appliances) => {
    setAppliances((prev) => {
      const newState = !prev[key];
      addLog(`MANUAL SWITCH: Toggled ${String(key).toUpperCase()} to ${newState ? 'ON' : 'OFF'}`);
      return { ...prev, [key]: newState };
    });
  };

  const simulateVoiceCommand = (commandText: string, action: string, key: keyof typeof appliances, value: boolean) => {
    addLog(`INCOMING VOICE: "${commandText}"`);
    setTimeout(() => {
      addLog(`PARSED NLP: Intent=${action}, Target=${String(key)}, Lang=Detect`);
      setTimeout(() => {
        setAppliances((prev) => ({ ...prev, [key]: value }));
        addLog(`RELAY TRIGGER: GPIO pin activated successfully (<180ms latency) -> ${String(key).toUpperCase()} ${value ? 'ON' : 'OFF'}`);
      }, 150);
    }, 150);
  };

  return (
    <div className="bg-black border border-zinc-900 p-4 flex flex-col gap-4 font-mono text-xs">
      <div className="flex justify-between items-center text-[10px] text-zinc-500">
        <span>RASPBERRY PI ZERO W INTERFACE</span>
        <span className="text-green-500 font-bold animate-pulse">● LIVE NODE</span>
      </div>

      {/* Grid of Appliance Relays */}
      <div className="grid grid-cols-2 gap-3">
        {(Object.keys(appliances) as Array<keyof typeof appliances>).map((key) => {
          const active = appliances[key];
          return (
            <motion.button
              key={key}
              whileHover={{ scale: 1.02, borderColor: active ? '#ffffff' : '#3f3f46' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleToggle(key)}
              className={`p-3 border flex flex-col items-start gap-1 justify-between text-left transition-all cursor-pointer outline-none ${
                active 
                  ? 'bg-white text-black border-white shadow-[0_0_12px_rgba(255,255,255,0.15)] font-medium' 
                  : 'bg-zinc-950/60 text-zinc-400 border-zinc-900'
              }`}
            >
              <span className="text-[9px] uppercase opacity-60 font-mono">RELAY {key === 'lights' ? '01' : key === 'fan' ? '02' : key === 'ac' ? '03' : '04'}</span>
              <span className="text-sm font-bold uppercase mt-1 font-mono">{key}</span>
              <span className={`text-[10px] uppercase font-bold mt-2 font-mono ${active ? 'text-black' : 'text-zinc-600'}`}>
                {active ? '● ON' : '○ OFF'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Simulated Multilingual Speech Intents */}
      <div className="flex flex-col gap-2">
        <span className="text-[10px] text-zinc-500 font-mono">SIMULATE VOICE COMMANDS:</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
          <button 
            onClick={() => simulateVoiceCommand('Turn on the bedroom light', 'turn_on', 'lights', true)}
            className="border border-zinc-900 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-700 p-1.5 text-[9px] text-zinc-400 uppercase text-left truncate cursor-pointer outline-none"
          >
            En: "Turn on lights"
          </button>
          <button 
            onClick={() => simulateVoiceCommand('पंखा बंद करो (Fan off)', 'turn_off', 'fan', false)}
            className="border border-zinc-900 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-700 p-1.5 text-[9px] text-zinc-400 uppercase text-left truncate cursor-pointer outline-none"
          >
            Hi: "पंखा बंद करो"
          </button>
          <button 
            onClick={() => simulateVoiceCommand('ఏసీ ఆన్ చేయి (Turn on AC)', 'turn_on', 'ac', true)}
            className="border border-zinc-900 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-700 p-1.5 text-[9px] text-zinc-400 uppercase text-left truncate cursor-pointer outline-none"
          >
            Te: "ఏసీ ఆన్ చేయి"
          </button>
        </div>
      </div>

      {/* Real-time GPIO relay logger */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] text-zinc-500 font-mono">GPIO TELEMETRY LOGS:</span>
        <div className="bg-[#050505] border border-zinc-900 p-3 rounded-none h-28 overflow-y-auto flex flex-col-reverse gap-1 select-none text-[9px] text-zinc-500 font-mono">
          {logs.map((log, idx) => (
            <div key={idx} className={log.includes('SUCCESS') || log.includes('ON') ? 'text-white' : log.includes('INCOMING') ? 'text-[var(--accent-color)] font-bold' : ''}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   02/ DeepFake Detection System Simulator
   ========================================== */
function DeepFakeDetectorSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isFake, setIsFake] = useState(false);
  const [sensitivity, setSensitivity] = useState(85);
  const [scanning, setScanning] = useState(true);
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let scanY = 0;
    let scanDirection = 1;

    const animate = () => {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Draw horizontal grids
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < height; i += 15) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      // Draw virtual facial landmarks map
      ctx.fillStyle = isFake ? '#ec4899' : '#22c55e';
      const centerX = width / 2;
      const centerY = height / 2;

      // Draw a subtle wireframe face
      ctx.strokeStyle = isFake ? 'rgba(236,72,153,0.2)' : 'rgba(34,197,94,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 45, 60, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Landmarks dots
      const landmarks = [
        { x: centerX - 20, y: centerY - 20 }, // left eye
        { x: centerX + 20, y: centerY - 20 }, // right eye
        { x: centerX, y: centerY },       // nose tip
        { x: centerX - 15, y: centerY + 20 }, // left mouth
        { x: centerX + 15, y: centerY + 20 }, // right mouth
        { x: centerX, y: centerY + 28 },      // chin
        { x: centerX - 40, y: centerY },      // left cheek
        { x: centerX + 40, y: centerY },      // right cheek
      ];

      landmarks.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x + (Math.random() - 0.5) * 1.2, pt.y + (Math.random() - 0.5) * 1.2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Target Scanning Square Box
      ctx.strokeStyle = isFake ? '#ec4899' : '#22c55e';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(centerX - 55, centerY - 70, 110, 140);

      // Drawing target bracket corners
      const r = 12;
      const bx = centerX - 55;
      const by = centerY - 70;
      const bw = 110;
      const bh = 140;

      ctx.lineWidth = 3;
      // Top-Left corner
      ctx.beginPath(); ctx.moveTo(bx, by + r); ctx.lineTo(bx, by); ctx.lineTo(bx + r, by); ctx.stroke();
      // Top-Right corner
      ctx.beginPath(); ctx.moveTo(bx + bw, by + r); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw - r, by); ctx.stroke();
      // Bottom-Left corner
      ctx.beginPath(); ctx.moveTo(bx, by + bh - r); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + r, by + bh); ctx.stroke();
      // Bottom-Right corner
      ctx.beginPath(); ctx.moveTo(bx + bw, by + bh - r); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw - r, by + bh); ctx.stroke();

      // Laser scanner bar
      if (scanning) {
        scanY += scanDirection * 1.5;
        if (scanY > height - 10 || scanY < 10) scanDirection *= -1;

        ctx.strokeStyle = isFake ? 'rgba(236,72,153,0.7)' : 'rgba(34,197,94,0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 80, scanY);
        ctx.lineTo(centerX + 80, scanY);
        ctx.stroke();

        // Glow under the scanning line
        const scanGlow = ctx.createLinearGradient(centerX, scanY, centerX, scanY + 12 * scanDirection);
        scanGlow.addColorStop(0, isFake ? 'rgba(236,72,153,0.15)' : 'rgba(34,197,94,0.15)');
        scanGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = scanGlow;
        ctx.fillRect(centerX - 80, scanDirection > 0 ? scanY : scanY - 12, 160, 12);
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [isFake, scanning]);

  const score = isFake 
    ? Math.min(100, Math.max(90, 94 + sensitivity * 0.05 + Math.random())) 
    : Math.max(0, Math.min(10, 2 + (100 - sensitivity) * 0.06 + Math.random()));

  return (
    <div className="bg-black border border-zinc-900 p-4 flex flex-col gap-4 font-mono text-xs">
      <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
        <span>CNN AUDIO-VIDEO DETECTOR</span>
        <span className={isFake ? 'text-pink-500 font-bold' : 'text-green-500 font-bold'}>
          {isFake ? '● DEEPFAKE INJECTED' : '● MEDIA SECURE'}
        </span>
      </div>

      {/* Frame canvas */}
      <div className="relative h-44 border border-zinc-900 overflow-hidden bg-[#050505]">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2 left-2 text-[8px] bg-black/80 px-1.5 py-0.5 text-zinc-400 font-mono">
          CONVOLUTIONAL NEURAL NETWORKS (CNN) MODEL FEED
        </div>

        {/* Floating results overlay */}
        <div className="absolute bottom-2 right-2 bg-black/90 p-2 border border-zinc-800 text-[9px] flex flex-col gap-1 font-mono">
          <div className="flex justify-between gap-4">
            <span className="text-zinc-500">CLASSIFICATION:</span>
            <span className={isFake ? 'text-pink-500 font-bold' : 'text-green-500 font-bold'}>
              {isFake ? 'ALTERED / FAKE' : 'AUTHENTIC / REAL'}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-zinc-500">CONFIDENCE:</span>
            <span className="text-white font-bold">{score.toFixed(2)}%</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 text-[10px] font-mono">
        <div className="flex justify-between text-zinc-400">
          <span>MODEL INFERENCE SENSITIVITY ({sensitivity}%)</span>
          <button 
            onClick={() => setIsFake(!isFake)}
            className={`text-[9px] uppercase border px-2 py-0.5 font-bold cursor-pointer outline-none transition-all ${
              isFake 
                ? 'border-pink-500 bg-pink-950/20 text-pink-500' 
                : 'border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600'
            }`}
          >
            {isFake ? 'Revert to Real' : 'Inject Deepfake'}
          </button>
        </div>
        <input 
          type="range" 
          min="10" 
          max="100" 
          value={sensitivity} 
          onChange={(e) => setSensitivity(Number(e.target.value))}
          className="w-full h-[1px] bg-zinc-900 appearance-none cursor-pointer accent-[var(--accent-color)]" 
        />

        <div className="flex justify-between text-zinc-400 mt-1">
          <span>REAL-TIME SCANNERS ACTIVE</span>
          <button 
            onClick={() => setScanning(!scanning)}
            className="text-[8px] uppercase text-zinc-500 border border-zinc-900 px-1.5 py-0.5 hover:text-white cursor-pointer outline-none"
          >
            {scanning ? 'PAUSE SCAN' : 'START SCAN'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   03/ AI Voice Assistant Simulator
   ========================================== */
function AiVoiceAssistantSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [responseLog, setResponseLog] = useState<string>('Ready for voice prompt interaction. Click a preset query below to synthesize voice response.');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const animationRef = useRef<number | null>(null);

  const presets = [
    { label: 'Greet Me', cmd: 'Hello assistant, who are you?', resp: 'Greetings! I am your multi-language AI Voice Assistant. Powered by speech-to-text algorithms and local NLP processors.', pitch: 290 },
    { label: 'Check Hardware', cmd: 'Check IoT home system nodes.', resp: 'Polling active hardware modules: Raspberry Pi Zero is online, 4 relays configured, current signal ping is 12 milliseconds.', pitch: 220 },
    { label: 'Telugu Query', cmd: 'ఏసీ ఆన్ చేయి (Turn on AC)', resp: 'సరే, బెడ్ రూమ్ ఎయిర్ కండీషనర్ ఆన్ చేస్తున్నాను. Relay 03 activated successfully.', pitch: 360 }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    let offset = 0;

    const draw = () => {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < width; i += 20) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
      }

      // Draw elegant mathematical voice frequency waves
      ctx.lineWidth = 1.5;
      const lines = isSpeaking ? 3 : 1;

      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        ctx.strokeStyle = l === 0 ? 'rgba(255,255,255,0.8)' : l === 1 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)';
        
        const amplitude = isSpeaking ? (25 - l * 7) : 3;
        const speed = isSpeaking ? (0.08 + l * 0.03) : 0.02;
        const frequency = isSpeaking ? (0.015 - l * 0.003) : 0.008;

        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * frequency + offset * (l % 2 === 0 ? 1 : -1)) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      offset += isSpeaking ? 0.06 : 0.01;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isSpeaking]);

  const speakPreset = (cmd: string, resp: string, pitch: number) => {
    if (isSpeaking) return;
    
    setIsSpeaking(true);
    setResponseLog(`[SPEECH RECOGNIZED]: "${cmd}"\nProcessing natural language syntax...`);

    try {
      // Lazy init AudioContext
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      // Play synthesized vocal frequencies (beeps/chords) representing voice response
      const playBeep = (timeOffset: number, hz: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(hz, ctx.currentTime + timeOffset);
        
        gain.gain.setValueAtTime(0, ctx.currentTime + timeOffset);
        gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + timeOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + timeOffset + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + timeOffset);
        osc.stop(ctx.currentTime + timeOffset + duration);
      };

      // Play vocal cadence chords representing speaking
      setTimeout(() => {
        setResponseLog(`[TTS SYNTHESIS RESPONSE]: "${resp}"`);
        playBeep(0, pitch, 0.15);
        playBeep(0.12, pitch + 40, 0.12);
        playBeep(0.24, pitch - 20, 0.2);
        playBeep(0.4, pitch + 20, 0.15);
        playBeep(0.55, pitch + 80, 0.25);
        
        setTimeout(() => {
          setIsSpeaking(false);
        }, 800);
      }, 700);

    } catch (err) {
      setTimeout(() => {
        setResponseLog(`[TTS RESPONSE]: "${resp}"`);
        setIsSpeaking(false);
      }, 700);
    }
  };

  return (
    <div className="bg-black border border-zinc-900 p-4 flex flex-col gap-4 font-mono text-xs">
      <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
        <span>SPEECH ENVELOPE OSCILLOSCOPE</span>
        <span className={isSpeaking ? 'text-[var(--accent-color)] font-bold animate-pulse' : 'text-zinc-600'}>
          {isSpeaking ? '● PROCESSING SPEECH' : '○ STANDBY'}
        </span>
      </div>

      {/* Waveform Canvas */}
      <div className="relative h-20 bg-[#050505] border border-zinc-900">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2 left-2 text-[8px] bg-black/80 px-1.5 py-0.5 text-zinc-600 font-mono">
          AMBIENT MICROPHONE SPECTRUM INDEX
        </div>
      </div>

      {/* Buttons to trigger speak */}
      <div className="flex flex-col gap-2 font-mono text-[10px]">
        <span className="text-[10px] text-zinc-500">TRIGGER PRESET NLP QUERY:</span>
        <div className="grid grid-cols-3 gap-2">
          {presets.map((p, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.03, borderColor: '#ffffff' }}
              whileTap={{ scale: 0.95 }}
              disabled={isSpeaking}
              onClick={() => speakPreset(p.cmd, p.resp, p.pitch)}
              className="border border-zinc-900 bg-zinc-950 p-2.5 text-[9px] text-zinc-400 uppercase text-center cursor-pointer outline-none transition-all disabled:opacity-40 font-mono"
            >
              {p.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Response Box */}
      <div className="bg-[#050505] border border-zinc-900 p-3 h-24 overflow-y-auto font-mono text-[9px] leading-relaxed text-zinc-400 select-none">
        <span className="text-zinc-600 uppercase block mb-1 font-mono">TTS Synthesizer Output Logs:</span>
        <div className="whitespace-pre-line text-white font-mono">
          {responseLog}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   04/ Project Jeevan - Healthcare Emergency Simulator
   ========================================== */
function ProjectJeevanSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ambientMode, setAmbientMode] = useState<'normal' | 'cough' | 'fall'>('normal');
  const [alertLogs, setAlertLogs] = useState<string[]>([
    '[INIT] Ambient Audio Sensor calibrated.',
    '[MONITOR] Sound-classification network: ACTIVE',
    '[MONITOR] Listening for fall, crash, or coughing fits...'
  ]);
  const requestRef = useRef<number | null>(null);

  const triggerMode = (mode: 'normal' | 'cough' | 'fall') => {
    setAmbientMode(mode);
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    if (mode === 'normal') {
      setAlertLogs((prev) => [`[${timestamp}] MONITOR: Reset environment. Sound signatures stable.`, ...prev.slice(0, 5)]);
    } else if (mode === 'cough') {
      setAlertLogs((prev) => [
        `[${timestamp}] 🚨 WARNING: High-amplitude rhythmic cough spikes identified (Confidence: 91.4%)`,
        `[${timestamp}] SMS DISPATCHED: "Emergency - Severe Cough detected" -> broadcast to +91 77024 10619`,
        ...prev.slice(0, 5)
      ]);
    } else if (mode === 'fall') {
      setAlertLogs((prev) => [
        `[${timestamp}] 🚨 CRITICAL: High-impact shock collision detected (Confidence: 97.8%)`,
        `[${timestamp}] EMERGENCY CALL: caregiver phone lines dialed automatically via Twilio / N8n pipeline (<1.2s)`,
        `[${timestamp}] BROADCAST SENT: Alerts dispatched to +91 77024 10619`,
        ...prev.slice(0, 5)
      ]);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight;
    let frame = 0;

    const draw = () => {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Draw grid lines
      ctx.strokeStyle = '#141414';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < height; i += 10) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
      }

      ctx.beginPath();
      ctx.lineWidth = 1.5;

      if (ambientMode === 'normal') {
        ctx.strokeStyle = '#3f3f46';
        // Smooth idle wave
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * 0.05 + frame * 0.05) * 4;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      } else if (ambientMode === 'cough') {
        ctx.strokeStyle = '#eab308';
        // Rhythmic cough spikes
        for (let x = 0; x < width; x++) {
          let y = height / 2;
          const segment = Math.floor(x / 50) % 2;
          if (segment === 0) {
            y += Math.sin(x * 0.6 + frame * 0.4) * (20 * Math.random());
          } else {
            y += Math.sin(x * 0.05 + frame * 0.05) * 3;
          }
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      } else if (ambientMode === 'fall') {
        ctx.strokeStyle = '#ec4899';
        // Massive shock collision spike
        for (let x = 0; x < width; x++) {
          let y = height / 2;
          const distanceToCenter = Math.abs(x - width / 2);
          if (distanceToCenter < 40) {
            y += Math.sin(x * 0.8 + frame * 0.8) * ((40 - distanceToCenter) * 1.8 * (Math.random() * 0.5 + 0.5));
          } else {
            y += Math.sin(x * 0.05 + frame * 0.05) * 2;
          }
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      frame++;
      requestRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [ambientMode]);

  return (
    <div className="bg-black border border-zinc-900 p-4 flex flex-col gap-4 font-mono text-xs">
      <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
        <span>AMBIENT AUDIO SPECTROGRAM</span>
        <span className={ambientMode !== 'normal' ? 'text-pink-500 font-bold animate-pulse' : 'text-zinc-500'}>
          {ambientMode === 'normal' ? '● MONITORING HEALTH' : '● HAZARD TRIGGERED'}
        </span>
      </div>

      {/* Scope Canvas */}
      <div className="relative h-20 bg-[#050505] border border-zinc-900">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2 left-2 text-[8px] bg-black/80 px-1.5 py-0.5 text-zinc-500 font-mono">
          SOUND PATTERN FREQUENCY SIGNATURE
        </div>
      </div>

      {/* Action triggers */}
      <div className="flex flex-col gap-2 font-mono">
        <span className="text-[10px] text-zinc-500">SIMULATE AMBIENT HAZARD INPUTS:</span>
        <div className="grid grid-cols-3 gap-2">
          <button 
            onClick={() => triggerMode('normal')}
            className={`p-2 border text-[9px] uppercase text-center cursor-pointer outline-none transition-all ${
              ambientMode === 'normal' ? 'bg-white text-black border-white font-bold' : 'bg-zinc-950 border-zinc-900 text-zinc-400'
            }`}
          >
            Stable Room
          </button>
          <button 
            onClick={() => triggerMode('cough')}
            className={`p-2 border text-[9px] uppercase text-center cursor-pointer outline-none transition-all ${
              ambientMode === 'cough' ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500 font-bold' : 'bg-zinc-950 border-zinc-900 text-zinc-400'
            }`}
          >
            Coughing Fit
          </button>
          <button 
            onClick={() => triggerMode('fall')}
            className={`p-2 border text-[9px] uppercase text-center cursor-pointer outline-none transition-all ${
              ambientMode === 'fall' ? 'bg-pink-500/20 text-pink-500 border-pink-500 font-bold' : 'bg-zinc-950 border-zinc-900 text-zinc-400'
            }`}
          >
            Sudden Fall
          </button>
        </div>
      </div>

      {/* Broadcast Log */}
      <div className="flex flex-col gap-1.5 font-mono">
        <span className="text-[10px] text-zinc-500">EMERGENCY DISPATCH OUTBOX FEED:</span>
        <div className="bg-[#050505] border border-zinc-900 p-2.5 h-24 overflow-y-auto flex flex-col gap-1.5 text-[8px] leading-relaxed text-zinc-500 select-none">
          {alertLogs.map((log, idx) => (
            <div key={idx} className={log.includes('🚨') || log.includes('ALERT') || log.includes('SMS') ? 'text-pink-400 font-medium' : ''}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
