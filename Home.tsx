import { motion } from 'motion/react';
import { Mail, Phone, ExternalLink, ArrowRight } from 'lucide-react';

export default function Home() {
  const skills = ["C/C++", "Python", "TensorFlow", "PyTorch", "OpenCV", "Linux"];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        {/* Left Column: Hero Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 inline-flex items-center gap-4"
            >
                <div className="w-10 h-[1px] bg-white/30"></div>
                <span className="label-sophisticated tracking-[0.5em]">Systems Engineering & AI</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-7xl lg:text-9xl font-serif leading-[0.85] mb-12 font-light italic tracking-tight text-white"
            >
                Shriyans <br/><span className="pl-16 lg:pl-28">Bachu</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-white/50 text-xl leading-relaxed max-w-lg font-light italic border-l border-white/10 pl-8 mb-16"
            >
                A Computer Science researcher specializing in chip-level software and document recognition. Designing sanctuaries for data above the noise of routine computation.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex items-center gap-10"
            >
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group hover:bg-white hover:border-white transition-all cursor-pointer">
                    <ArrowRight className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-bold mb-1">Explore Portfolio</span>
                    <span className="text-[11px] text-white/30 italic font-serif">Selected works 2024–2026</span>
                </div>
            </motion.div>
        </div>

        {/* Right Column: Technical Focus */}
        <div className="w-full lg:w-1/2 flex gap-8 h-full min-h-[500px]">
            <div className="flex-1 flex flex-col gap-8">
                {/* Technical Abstract Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="flex-1 bg-white/[0.02] border border-white/5 rounded-[3rem] relative overflow-hidden group flex items-center justify-center p-12"
                >
                    <div className="absolute top-10 left-10">
                        <div className="text-[10px] uppercase tracking-[0.4em] text-white/10 mb-2 font-bold">Abstract Architecture</div>
                    </div>
                    <div className="text-center">
                        <div className="text-7xl font-serif italic text-white/5 group-hover:text-white/10 transition-colors duration-700 select-none">
                          Systems<br/>Intelligence
                        </div>
                    </div>
                    <div className="absolute bottom-10 right-10 flex gap-4">
                        <div className="w-1 h-1 rounded-full bg-white/20"></div>
                        <div className="w-1 h-1 rounded-full bg-white/10"></div>
                        <div className="w-1 h-1 rounded-full bg-white/5"></div>
                    </div>
                </motion.div>

                {/* Contact Card */}
                <div className="h-48 bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <span className="label-sophisticated tracking-[0.2em]">Connection Logic</span>
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]"></div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <a href="mailto:bachushriyans205@gmail.com" className="text-xl font-serif italic text-white/90 hover:text-white transition-colors flex items-center gap-3">
                            <Mail className="w-4 h-4 opacity-50" />
                            Email Inquiries
                        </a>
                        <div className="text-[11px] text-white/20 uppercase tracking-[0.2em]">Available for Summer Internship '25</div>
                    </div>
                </div>
            </div>

            {/* Vertical Sidebar Info */}
            <div className="w-24 border-l border-white/5 flex flex-col justify-between py-10 items-center bg-white/[0.01] rounded-r-[3rem]">
                <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase tracking-[0.6em] text-white/20 font-bold">17.4475° N, 78.3489° E</div>
                <div className="flex flex-col gap-6 items-center">
                    <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
                    <div className="flex flex-col gap-4 text-white/40">
                      {skills.slice(0, 3).map(s => <span key={s} className="text-[9px] font-serif italic uppercase tracking-widest">{s}</span>)}
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Footer Details */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-24 pt-16 border-t border-white/5 flex flex-wrap gap-20"
      >
          <div className="group">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/20 mb-4 font-bold group-hover:text-white/40 transition-colors">Education</div>
              <div className="text-2xl font-serif text-white/80">B.Tech CSE <span className="text-xs text-white/20 italic ml-2 font-sans tracking-tight">Mahindra University</span></div>
          </div>
          <div className="group">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/20 mb-4 font-bold group-hover:text-white/40 transition-colors">Status</div>
              <div className="text-2xl font-serif text-white/80">Active <span className="text-xs text-white/20 italic ml-2 font-sans tracking-tight">Research & Dev</span></div>
          </div>
          <div className="group">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/20 mb-4 font-bold group-hover:text-white/40 transition-colors">Experience</div>
              <div className="text-2xl font-serif text-white/80">Intern <span className="text-xs text-white/20 italic ml-2 font-sans tracking-tight">DigitalTrust Tech</span></div>
          </div>
      </motion.div>
    </div>
  );
}
