import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, FileText, Calendar, Compass, Star, Award, CornerDownRight } from 'lucide-react';

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PortfolioModal({ isOpen, onClose }: PortfolioModalProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      title: 'PROFILE & PHILOSOPHY',
      subtitle: 'PAGE 01 / 04',
      content: (
        <div className="flex flex-col gap-6">
          <p className="text-xl sm:text-2xl font-light leading-relaxed text-zinc-300">
            "Intelligent engineering is the seamless convergence of adaptive AI logic and robust hardware interfaces."
          </p>
          <div className="h-px bg-zinc-900 my-2"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs">
            <div className="flex flex-col gap-2">
              <span className="text-zinc-500 uppercase">PHILOSOPHY FRAMEWORK</span>
              <p className="text-zinc-400 font-light">
                Every software is a machine. We maximize edge computing efficiency, low latency, and structural robustness by building multi-agent AI pipelines and direct micro-controller integrations.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-zinc-500 uppercase">CORE VALUES</span>
              <p className="text-zinc-400 font-light">
                High precision over abstraction. Continuous on-edge telemetry monitoring. Robust data sanitization. Clean interactive layouts designed to bridge algorithms with human needs.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'ACADEMIC TIMELINE & SKILLS',
      subtitle: 'PAGE 02 / 04',
      content: (
        <div className="flex flex-col gap-4 font-mono text-xs">
          <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-2">
            
            <div className="border-l border-zinc-800 pl-4 relative">
              <div className="absolute left-[-4px] top-1 w-2 h-2 bg-white"></div>
              <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                <span>2022 - 2026 (CURRENT)</span>
                <span>ECE UNDERGRAD</span>
              </div>
              <p className="text-sm font-bold text-white uppercase">ELECTRONICS & COMMUNICATION ENGINEERING</p>
              <p className="text-zinc-400 font-light mt-1">Specializing in AI models, Deep Learning CNNs, Digital Signal Processing, and Internet of Things (IoT) systems.</p>
            </div>

            <div className="border-l border-zinc-800 pl-4 relative">
              <div className="absolute left-[-4px] top-1 w-2 h-2 bg-zinc-700"></div>
              <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                <span>PROJECT HIGHLIGHT • 2025</span>
                <span>IOT HOME AUTOMATION</span>
              </div>
              <p className="text-sm font-bold text-white uppercase">MULTILINGUAL VOICE RELAY NETWORK</p>
              <p className="text-zinc-400 font-light mt-1">Built a smart home controller utilizing Raspberry Pi Zero W and Google Assistant, enabling Hindi, English, and Telugu voice triggers.</p>
            </div>

            <div className="border-l border-zinc-800 pl-4 relative">
              <div className="absolute left-[-4px] top-1 w-2 h-2 bg-zinc-700"></div>
              <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                <span>AI DEVELOPMENT • 2025</span>
                <span>DEEP-FAKE-AI PLATFORM</span>
              </div>
              <p className="text-sm font-bold text-white uppercase">CONVOLUTIONAL DEEP LEARNING MODEL</p>
              <p className="text-zinc-400 font-light mt-1">Developed an automated deepfake video/image frame scanning algorithm utilizing custom CNN layers in TensorFlow and OpenCV.</p>
            </div>

          </div>
        </div>
      )
    },
    {
      title: 'TECHNICAL MATRICES',
      subtitle: 'PAGE 03 / 04',
      content: (
        <div className="flex flex-col gap-4 font-mono text-xs">
          <p className="text-zinc-400 font-light leading-relaxed">
            Proficient in writing performant system applications, full-stack microservices, and AI-driven workflow graphs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div className="border border-zinc-900 p-4 bg-zinc-950/40">
              <div className="flex items-center gap-2 mb-2 text-white">
                <Compass className="w-4 h-4 text-zinc-400" />
                <span className="font-bold">AI & EMBEDDED</span>
              </div>
              <ul className="flex flex-col gap-1 text-zinc-500 text-[10px]">
                <li>• LangChain, LangGraph AI Agents</li>
                <li>• TensorFlow, Keras CNNs, OpenCV</li>
                <li>• Raspberry Pi, ESP32, Blynk IoT</li>
                <li>• n8n Automation Workflows</li>
              </ul>
            </div>
            <div className="border border-zinc-900 p-4 bg-zinc-950/40">
              <div className="flex items-center gap-2 mb-2 text-white">
                <FileText className="w-4 h-4 text-zinc-400" />
                <span className="font-bold">SOFTWARE CORE</span>
              </div>
              <ul className="flex flex-col gap-1 text-zinc-400 text-[10px]">
                <li className="font-bold text-white">Languages & Frameworks</li>
                <li className="text-zinc-500">• Python, C, JavaScript, SQL</li>
                <li className="text-zinc-500">• React.js, Node.js, Flask, Flutter</li>
                <li className="text-zinc-500">• Git, GitHub, Linux Shell</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'PERFORMANCE SCHEMAS',
      subtitle: 'PAGE 04 / 04',
      content: (
        <div className="flex flex-col gap-4 font-mono text-xs">
          <span className="text-[10px] text-zinc-500 uppercase">Calculated Hardware / Model Metrics</span>
          
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-[10px] text-zinc-400 border-b border-zinc-900 pb-1">
              <span>METRIC SPECIFICATION</span>
              <span>MEASUREMENT</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Voice Relay Trigger Speed</span>
              <span className="text-zinc-200">&lt; 180ms Latency</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Deepfake Inference Rate</span>
              <span className="text-zinc-200">32 FPS Video Frame Scan</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Sound-Classification Accuracy</span>
              <span className="text-zinc-200">98% Recall Precision</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Relay Capacity Range</span>
              <span className="text-zinc-200">Up to 8 concurrent channels</span>
            </div>
          </div>

          <p className="text-[9px] text-zinc-600 mt-2 italic leading-relaxed">
            All code references are modularly structured utilizing tree-shaken Vite bundles, ensuring zero visual layout shifts and high-speed execution metrics.
          </p>
        </div>
      )
    }
  ];

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % pages.length);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050505] backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-[#0A0A0A] border border-zinc-800 p-6 sm:p-10 max-w-2xl w-full z-10 flex flex-col gap-6 rounded-none shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                  Abhinay Sai Krishna CV Booklet
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-white transition-colors cursor-pointer outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Area with simple page animation */}
            <div className="min-h-[280px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4 font-sans"
                >
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                      {pages[currentPage].subtitle}
                    </span>
                    <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-white uppercase font-display mt-1">
                      {pages[currentPage].title}
                    </h4>
                  </div>
                  
                  <div className="mt-2 text-zinc-300">
                    {pages[currentPage].content}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Pagination */}
            <div className="flex justify-between items-center border-t border-zinc-900 pt-6 mt-4">
              <div className="flex gap-1.5">
                {pages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`h-1.5 transition-all duration-300 outline-none cursor-pointer ${
                      currentPage === idx ? 'w-8 bg-white' : 'w-2 bg-zinc-800 hover:bg-zinc-600'
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="p-2 border border-zinc-900 hover:border-zinc-700 hover:bg-zinc-950 text-white transition-all cursor-pointer outline-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 border border-zinc-900 hover:border-zinc-700 hover:bg-zinc-950 text-white transition-all cursor-pointer outline-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
