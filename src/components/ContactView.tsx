import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ContactMessage } from '../types';
import { Mail, Github, Twitter, Linkedin, Send, FileText, CheckCircle2 } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Inquiry',
    message: ''
  });
  
  const [submittedMessage, setSubmittedMessage] = useState<ContactMessage | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [history, setHistory] = useState<ContactMessage[]>([]);

  // Load message history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('elias_messages');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate small latency
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const updatedHistory = [newMessage, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('elias_messages', JSON.stringify(updatedHistory));

      setSubmittedMessage(newMessage);
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: 'Project Inquiry', message: '' });
    }, 800);
  };

  const deleteMessageFromHistory = (id: string) => {
    const updated = history.filter((msg) => msg.id !== id);
    setHistory(updated);
    localStorage.setItem('elias_messages', JSON.stringify(updated));
  };

  return (
    <div className="flex-1 flex flex-col z-10 w-full">
      <div className="border-b border-zinc-900 pb-4 flex justify-between items-end mb-8">
        <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white">Get in Touch</h3>
        <span className="text-[10px] font-mono text-zinc-500 uppercase">Available for select projects</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Contact Form or Success Screen */}
        <div className="lg:col-span-7 border border-zinc-900 bg-black/40 p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {!submittedMessage ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">SEND ENQUIRY</span>
                  <p className="text-sm text-zinc-400 font-light">Fill out the console parameters below to compile a message directly to Abhinay's local queue.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Satoshi Nakamoto"
                      className="bg-black border border-zinc-900 p-3 text-xs text-white placeholder-zinc-700 outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. satoshi@bitcoin.org"
                      className="bg-black border border-zinc-900 p-3 text-xs text-white placeholder-zinc-700 outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase text-zinc-400">Subject Parameter</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="bg-black border border-zinc-900 p-3 text-xs text-white outline-none focus:border-white transition-colors cursor-pointer"
                  >
                    <option value="Project Inquiry">Project Inquiry [Creative Engineering]</option>
                    <option value="Speaker Opportunity">Speaker Opportunity [Tech Talks]</option>
                    <option value="NPM Collaboration">NPM Library Partnership</option>
                    <option value="General Hello">General Coffee / Hello</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase text-zinc-400">Message Body *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter details of your project, timeline, constraints..."
                    className="bg-black border border-zinc-900 p-3 text-xs text-white placeholder-zinc-700 outline-none focus:border-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white hover:bg-zinc-200 text-black font-bold uppercase tracking-widest text-[10px] py-4 px-6 mt-2 flex items-center justify-center gap-3 cursor-pointer outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <span>COMPILING MESSAGE ...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>COMPILE & DISPATCH MESSAGE</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center py-10"
              >
                <CheckCircle2 className="w-12 h-12 text-white mb-4" />
                <h4 className="text-[80px] font-black tracking-tighter text-white font-display leading-none mb-2">
                  DISPATCHED
                </h4>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-6">
                  Message written successfully to local storage cache
                </p>

                <div className="bg-[#050505] border border-zinc-900 p-5 rounded-none max-w-md w-full text-left font-mono text-[11px] text-zinc-400 mb-8 flex flex-col gap-2">
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-600 uppercase">SYS_TXID:</span>
                    <span className="text-white font-bold">{submittedMessage.id}</span>
                  </div>
                  <div>
                    <span className="text-zinc-600 uppercase">SENDER: </span>
                    <span className="text-zinc-200">{submittedMessage.name} ({submittedMessage.email})</span>
                  </div>
                  <div>
                    <span className="text-zinc-600 uppercase">SUBJECT: </span>
                    <span className="text-zinc-200 font-bold uppercase">{submittedMessage.subject}</span>
                  </div>
                  <div className="border-t border-zinc-900 pt-2 mt-1">
                    <p className="text-zinc-600 uppercase mb-1">PAYLOAD:</p>
                    <p className="text-zinc-300 italic font-light">"{submittedMessage.message}"</p>
                  </div>
                </div>

                <button
                  onClick={() => setSubmittedMessage(null)}
                  className="border border-zinc-800 text-zinc-400 hover:text-white hover:border-white uppercase font-bold text-[9px] px-6 py-3 tracking-widest cursor-pointer outline-none transition-colors"
                >
                  Write Another Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Network Channels & Queue History */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Social Channels */}
          <div className="border border-zinc-900 bg-black p-5 flex flex-col gap-4">
            <h4 className="text-[11px] font-mono uppercase text-zinc-500 tracking-widest border-b border-zinc-900 pb-2">
              EXTERNAL COMM CHANNELS
            </h4>
            
            <div className="flex flex-col gap-2">
              <a 
                href="mailto:kondapalliabhinaysaikrishna@gmail.com" 
                className="flex items-center justify-between p-3 border border-zinc-950 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-800 transition-all font-mono text-xs text-zinc-400 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-zinc-500" />
                  <span>kondapalliabhinaysaikrishna@gmail.com</span>
                </div>
                <span className="text-[9px] uppercase tracking-wider text-zinc-600">Primary</span>
              </a>

              <a 
                href="https://github.com/Abhinay-sai-krishna" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-between p-3 border border-zinc-950 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-800 transition-all font-mono text-xs text-zinc-400 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-zinc-500" />
                  <span>github.com/Abhinay-sai-krishna</span>
                </div>
                <span className="text-[9px] uppercase tracking-wider text-zinc-600">Codebase</span>
              </a>

              <a 
                href="https://linkedin.com/in/abhinaysaikrishna" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-between p-3 border border-zinc-950 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-800 transition-all font-mono text-xs text-zinc-400 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-zinc-500" />
                  <span>linkedin.com/in/abhinaysaikrishna</span>
                </div>
                <span className="text-[9px] uppercase tracking-wider text-zinc-600">Connect</span>
              </a>
            </div>
          </div>

          {/* Local message queue queue history */}
          {history.length > 0 && (
            <div className="border border-zinc-900 bg-[#0E0E0E]/40 p-5 font-mono">
              <h4 className="text-[10px] uppercase text-zinc-500 tracking-widest border-b border-zinc-900 pb-2 mb-3">
                LOCAL OUTBOX QUEUE ({history.length})
              </h4>
              <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
                {history.map((msg) => (
                  <div key={msg.id} className="text-[10px] border-b border-zinc-900/60 pb-3 flex justify-between items-start gap-3">
                    <div className="truncate">
                      <div className="flex gap-2 text-zinc-500 text-[8px] uppercase">
                        <span>{msg.timestamp}</span>
                        <span>•</span>
                        <span className="truncate text-white">{msg.name}</span>
                      </div>
                      <p className="text-zinc-300 font-light truncate mt-1">"{msg.message}"</p>
                    </div>
                    <button 
                      onClick={() => deleteMessageFromHistory(msg.id)}
                      className="text-zinc-600 hover:text-white transition-colors cursor-pointer text-[8px] border border-zinc-900 hover:border-zinc-700 px-1 py-0.5"
                    >
                      CLEAR
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
