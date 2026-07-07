/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Tab } from './types';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import SelectedWorksView from './components/SelectedWorksView';
import ExpertiseView from './components/ExpertiseView';
import ContactView from './components/ContactView';
import CredentialsView from './components/CredentialsView';
import Footer from './components/Footer';
import PortfolioModal from './components/PortfolioModal';
import SectionConnector from './components/SectionConnector';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
  const [btnTimeVisible, setBtnTimeVisible] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragThresholdMet, setDragThresholdMet] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setMagneticPos({ x: x * 0.4, y: y * 0.4 });
  };

  const handleMouseLeave = () => {
    setMagneticPos({ x: 0, y: 0 });
  };

  // Track visibility duration for Scroll to Top button label
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (showScrollTop) {
      timer = setTimeout(() => {
        setBtnTimeVisible(true);
      }, 3000);
    } else {
      setBtnTimeVisible(false);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [showScrollTop]);

  // Set a subtle discreet film grain opacity globally once on load
  useEffect(() => {
    document.documentElement.style.setProperty('--grain-opacity', '0.025');
  }, []);

  // Scroll listener to show/hide Scroll to Top button after passing Hero section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Discovery / reading progress milestones
  const [exploredMilestones, setExploredMilestones] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('elias_milestones');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return ['section_home'];
  });

  // Track section visits
  useEffect(() => {
    const milestoneMap: Record<Tab, string> = {
      home: 'section_home',
      about: 'section_about',
      works: 'section_works',
      expertise: 'section_expertise',
      credentials: 'section_credentials',
      contact: 'section_contact',
    };
    const milestone = milestoneMap[activeTab];
    if (milestone) {
      setExploredMilestones((prev) => {
        if (prev.includes(milestone)) return prev;
        const updated = [...prev, milestone];
        localStorage.setItem('elias_milestones', JSON.stringify(updated));
        return updated;
      });
    }
  }, [activeTab]);

  const handleViewProject = (projectId: string) => {
    const milestone = `case_study_${projectId}`;
    setExploredMilestones((prev) => {
      if (prev.includes(milestone)) return prev;
      const updated = [...prev, milestone];
      localStorage.setItem('elias_milestones', JSON.stringify(updated));
      return updated;
    });
  };

  const handleResetProgress = () => {
    const reset = ['section_home'];
    setExploredMilestones(reset);
    localStorage.setItem('elias_milestones', JSON.stringify(reset));
    handleTabClick('home');
  };

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    const element = document.getElementById(tab);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSectionFocus = (tab: Tab) => {
    if (activeTab === tab) return;
    setActiveTab(tab);
    const element = document.getElementById(tab);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Set up intersection observer to detect the active section as we scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px', // High-fidelity window of attention
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id as Tab;
          setActiveTab(id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = ['home', 'about', 'expertise', 'works', 'credentials', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const totalMilestones = 8;
  const progressPercent = Math.round((exploredMilestones.length / totalMilestones) * 100);

  // Track cursor position to update CSS custom variables
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Detect local time and set CSS color variables (warmer in the evening, cooler in the morning)
  useEffect(() => {
    const updateTimeBasedColors = () => {
      const hour = new Date().getHours();
      let leak1, leak2, leak3, accent, accentGlow, timeLabel;

      if (hour >= 5 && hour < 12) {
        // Morning: Cool, crisp, icy sky blue/cyan
        leak1 = 'rgba(224, 242, 254, 0.04)'; 
        leak2 = 'rgba(56, 189, 248, 0.015)'; 
        leak3 = 'rgba(14, 165, 233, 0.008)'; 
        accent = 'rgb(56, 189, 248)'; 
        accentGlow = 'rgba(56, 189, 248, 0.3)';
        timeLabel = 'Morning (Cool)';
      } else if (hour >= 12 && hour < 18) {
        // Afternoon: Balanced, neutral gold and amber sunlight
        leak1 = 'rgba(255, 255, 255, 0.035)'; 
        leak2 = 'rgba(251, 191, 36, 0.012)'; 
        leak3 = 'rgba(249, 115, 22, 0.008)'; 
        accent = 'rgb(251, 191, 36)'; 
        accentGlow = 'rgba(251, 191, 36, 0.25)';
        timeLabel = 'Afternoon (Golden)';
      } else {
        // Evening / Night: Warm cozy ember (rose, deep orange, purple)
        leak1 = 'rgba(254, 215, 170, 0.04)'; 
        leak2 = 'rgba(244, 63, 94, 0.015)'; 
        leak3 = 'rgba(147, 51, 234, 0.012)'; 
        accent = 'rgb(244, 63, 94)'; 
        accentGlow = 'rgba(244, 63, 94, 0.3)';
        timeLabel = 'Evening (Warm)';
      }

      const root = document.documentElement;
      root.style.setProperty('--leak-color-1', leak1);
      root.style.setProperty('--leak-color-2', leak2);
      root.style.setProperty('--leak-color-3', leak3);
      root.style.setProperty('--accent-color', accent);
      root.style.setProperty('--accent-color-glow', accentGlow);
      root.style.setProperty('--time-theme-label', timeLabel);
    };

    updateTimeBasedColors();
    const interval = setInterval(updateTimeBasedColors, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-[#F0F0F0] font-sans flex flex-col justify-between p-6 sm:p-14 relative overflow-x-hidden selection:bg-white selection:text-black pt-10 sm:pt-16">
      
      {/* Interactive Light Leak Layer */}
      <div className="fixed inset-0 light-leak-glow z-0 pointer-events-none" />

      {/* Film Grain Overlay Layer */}
      <div className="fixed inset-0 grain-overlay z-50 pointer-events-none" />

      {/* Slim Persistent Top Progress Bar */}

      <div className="fixed top-0 left-0 right-0 h-[3px] bg-zinc-950 z-50 overflow-hidden">
        <motion.div 
          className="h-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.7)]"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
        />
      </div>

      {/* Structural Bounds Container */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col justify-between z-10">
        
        {/* Navigation */}
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={handleTabClick} 
        />

        {/* Dynamic Transition Area */}
        <main className="flex-1 flex flex-col my-10 sm:my-14 relative">
          <div className="flex flex-col gap-24 sm:gap-36">
            
            <motion.section 
              id="home" 
              tabIndex={0}
              onFocus={() => handleSectionFocus('home')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-28 min-h-[70vh] flex flex-col justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-color,white)]/20 rounded-xs p-2 transition-all duration-300"
            >
              <HomeView 
                onExploreWorks={() => handleTabClick('works')} 
                openPortfolioModal={() => setIsModalOpen(true)} 
              />
            </motion.section>

            <SectionConnector delay={0} label="SYS_LINK_01_ABOUT" />

            <motion.section 
              id="about" 
              tabIndex={0}
              onFocus={() => handleSectionFocus('about')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group scroll-mt-28 pt-12 border-t border-zinc-900/60 focus-visible:outline-none focus-visible:border-[var(--accent-color,white)]/60 transition-all duration-300"
            >
              <div className="mb-10 flex items-center gap-4">
                <span className="text-[10px] font-mono text-zinc-500 group-focus-visible:text-[var(--accent-color,white)] uppercase tracking-[0.25em] transition-colors duration-300">02 // ABOUT & EDUCATION DOSSIER</span>
                <div className="h-px bg-zinc-900/40 group-focus-visible:bg-[var(--accent-color,white)]/50 flex-1 transition-colors duration-300"></div>
              </div>
              <AboutView />
            </motion.section>

            <SectionConnector delay={0.8} label="SYS_LINK_02_SKILLS" />

            <motion.section 
              id="expertise" 
              tabIndex={0}
              onFocus={() => handleSectionFocus('expertise')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group scroll-mt-28 pt-12 border-t border-zinc-900/60 focus-visible:outline-none focus-visible:border-[var(--accent-color,white)]/60 transition-all duration-300"
            >
              <div className="mb-10 flex items-center gap-4">
                <span className="text-[10px] font-mono text-zinc-500 group-focus-visible:text-[var(--accent-color,white)] uppercase tracking-[0.25em] transition-colors duration-300">03 // SKILLS & CAPABILITY ANALYZER</span>
                <div className="h-px bg-zinc-900/40 group-focus-visible:bg-[var(--accent-color,white)]/50 flex-1 transition-colors duration-300"></div>
              </div>
              <ExpertiseView />
            </motion.section>

            <SectionConnector delay={1.6} label="SYS_LINK_03_PROJECTS" />

            <motion.section 
              id="works" 
              tabIndex={0}
              onFocus={() => handleSectionFocus('works')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group scroll-mt-28 pt-12 border-t border-zinc-900/60 focus-visible:outline-none focus-visible:border-[var(--accent-color,white)]/60 transition-all duration-300"
            >
              <div className="mb-10 flex items-center gap-4">
                <span className="text-[10px] font-mono text-zinc-500 group-focus-visible:text-[var(--accent-color,white)] uppercase tracking-[0.25em] transition-colors duration-300">04 // SELECTED CASE STUDIES & PROJECTS</span>
                <div className="h-px bg-zinc-900/40 group-focus-visible:bg-[var(--accent-color,white)]/50 flex-1 transition-colors duration-300"></div>
              </div>
              <SelectedWorksView onViewProject={handleViewProject} />
            </motion.section>

            <SectionConnector delay={2.4} label="SYS_LINK_04_CREDENTIALS" />

            <motion.section 
              id="credentials" 
              tabIndex={0}
              onFocus={() => handleSectionFocus('credentials')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group scroll-mt-28 pt-12 border-t border-zinc-900/60 focus-visible:outline-none focus-visible:border-[var(--accent-color,white)]/60 transition-all duration-300"
            >
              <div className="mb-10 flex items-center gap-4">
                <span className="text-[10px] font-mono text-zinc-500 group-focus-visible:text-[var(--accent-color,white)] uppercase tracking-[0.25em] transition-colors duration-300">05 // CERTIFICATES & ACHIEVEMENTS</span>
                <div className="h-px bg-zinc-900/40 group-focus-visible:bg-[var(--accent-color,white)]/50 flex-1 transition-colors duration-300"></div>
              </div>
              <CredentialsView />
            </motion.section>

            <SectionConnector delay={3.2} label="SYS_LINK_05_CONTACT" />

            <motion.section 
              id="contact" 
              tabIndex={0}
              onFocus={() => handleSectionFocus('contact')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group scroll-mt-28 pt-12 border-t border-zinc-900/60 focus-visible:outline-none focus-visible:border-[var(--accent-color,white)]/60 transition-all duration-300"
            >
              <div className="mb-10 flex items-center gap-4">
                <span className="text-[10px] font-mono text-zinc-500 group-focus-visible:text-[var(--accent-color,white)] uppercase tracking-[0.25em] transition-colors duration-300">06 // CONNECT & CONTACT INTERACTION</span>
                <div className="h-px bg-zinc-900/40 group-focus-visible:bg-[var(--accent-color,white)]/50 flex-1 transition-colors duration-300"></div>
              </div>
              <ContactView />
            </motion.section>

          </div>
        </main>

        {/* Footer */}
        <Footer activeTab={activeTab} />
      </div>

      {/* Decorative Circles matching Brutalist Aesthetic */}
      <div className="absolute right-[-100px] sm:right-[-150px] top-[150px] w-[350px] h-[350px] border border-zinc-900/40 rounded-full pointer-events-none z-0"></div>
      <div className="absolute left-[-200px] bottom-[100px] w-[500px] h-[500px] border border-zinc-900/10 rounded-full pointer-events-none z-0"></div>

      {/* Portfolio Booklet Slide Overlay */}
      <PortfolioModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            key="scroll-to-top-container"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ type: 'spring', stiffness: 100, damping: 12, mass: 0.3 }}
            className="fixed bottom-6 left-6 sm:bottom-10 sm:left-10 md:left-auto md:right-[230px] lg:right-[260px] z-50 flex items-center flex-row md:flex-row-reverse gap-3 pointer-events-none"
          >
            <motion.button
              key="scroll-to-top"
              drag="y"
              dragConstraints={{ top: -120, bottom: 0 }}
              dragElastic={{ top: 0.15, bottom: 0.05 }}
              dragSnapToOrigin={true}
              dragTransition={{ bounceStiffness: 350, bounceDamping: 10 }}
              onDragStart={() => {
                setIsDragging(true);
              }}
              onDrag={(event, info) => {
                if (info.offset.y < -40) {
                  if (!dragThresholdMet) setDragThresholdMet(true);
                } else {
                  if (dragThresholdMet) setDragThresholdMet(false);
                }
              }}
              onDragEnd={(event, info) => {
                setIsDragging(false);
                setDragThresholdMet(false);
                if (info.offset.y < -40) {
                  scrollToTop();
                }
              }}
              animate={isDragging ? { x: 0 } : { 
                x: magneticPos.x, 
                y: magneticPos.y 
              }}
              transition={isDragging ? undefined : {
                x: { type: 'spring', stiffness: 150, damping: 15, mass: 0.1 },
                y: { type: 'spring', stiffness: 350, damping: 10, mass: 0.55 }
              }}
              whileHover={{ 
                scale: 1.08, 
                borderColor: 'var(--accent-color)', 
                color: 'var(--accent-color)',
                boxShadow: '0 0 15px var(--accent-color-glow)' 
              }}
              whileTap={{ scale: 0.92 }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsBtnHovered(true)}
              onMouseLeave={() => {
                setIsBtnHovered(false);
                handleMouseLeave();
              }}
              onClick={scrollToTop}
              className="pointer-events-auto w-11 h-11 rounded-full bg-black/90 backdrop-blur-md border border-zinc-900 flex items-center justify-center text-zinc-400 cursor-pointer outline-none transition-all duration-300 touch-none"
              title="Scroll to Top"
              id="scroll-to-top-btn"
            >
              {/* Subtle premium breathing pulse ring */}
              <motion.div
                className="absolute -inset-[1px] rounded-full border border-[var(--accent-color,white)]/40 pointer-events-none"
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <ArrowUp className="w-5 h-5 stroke-[2.5]" />
            </motion.button>

            <AnimatePresence>
              {(isBtnHovered || btnTimeVisible || isDragging) && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="pointer-events-auto text-[9px] font-mono tracking-[0.2em] text-zinc-400 uppercase select-none whitespace-nowrap bg-black/90 backdrop-blur-md border border-zinc-900 px-3 py-1.5 rounded-none"
                >
                  {isDragging 
                    ? (dragThresholdMet ? "Release to Scroll" : "Pull Upward") 
                    : "Scroll to Top"}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
