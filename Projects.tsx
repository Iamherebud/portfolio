import { motion } from 'motion/react';
import { Github, Cpu, FileText, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Chip-Level System Simulator",
      category: "Systems Engineering",
      description: "Developed a simplified CPU scheduling and memory management simulator using C and C++ on Linux. Implemented multithreading and inter-process communication.",
      image: "https://picsum.photos/seed/sb-chip/1000/600",
      tags: ["C++", "Linux", "Thread Management"],
      github: "https://github.com/shriyans-bachu/chip-simulator",
      stats: { efficiency: "+30%", environment: "R&D Lab" },
      icon: <Cpu className="w-5 h-5 text-white/50" />
    },
    {
      title: "Intelligent OCR Pipeline",
      category: "Computer Vision",
      description: "Built an OCR-based document processing system using Python and OpenCV to extract structured data from passports with 95% consistency.",
      image: "https://picsum.photos/seed/sb-ocr/1000/600",
      tags: ["Python", "EasyOCR", "Tesseract"],
      github: "https://github.com/shriyans-bachu/ocr-pipeline",
      stats: { accuracy: "95.4%", latency: "250ms" },
      icon: <FileText className="w-5 h-5 text-white/50" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-24 flex flex-col items-start gap-4"
      >
        <div className="w-12 h-[1px] bg-white/30"></div>
        <span className="label-sophisticated tracking-[0.4em]">Current Destinations</span>
        <h2 className="text-6xl font-serif text-white tracking-tight">Technical Portfolio</h2>
      </motion.div>

      <div className="flex flex-col gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex flex-col lg:flex-row gap-12"
          >
            {/* Minimalist Info Card (No Image) */}
            <div className="w-full lg:w-1/3 bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between group hover:bg-white/[0.04] transition-all duration-500">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-all">
                  {project.icon}
                </div>
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white group/btn transition-all"
                >
                  <ArrowUpRight className="w-4 h-4 text-white group-hover/btn:text-black" />
                </a>
              </div>
              <div>
                <span className="label-sophisticated block mb-2">{project.category}</span>
                <div className="text-xl font-serif text-white/30 tracking-widest group-hover:text-white/60 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6 justify-center">
              <div>
                <h3 className="text-4xl font-serif text-white mb-6 group-hover:italic transition-all duration-500">
                  {project.title}
                </h3>
                <p className="text-white/40 text-lg leading-relaxed font-light italic pl-8 border-l border-white/10 max-w-2xl">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-full text-[9px] uppercase tracking-widest text-white/60">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-12 pt-8 border-t border-white/5">
                {Object.entries(project.stats).map(([label, value]) => (
                  <div key={label}>
                    <div className="text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold mb-2">{label}</div>
                    <div className="text-xl font-serif text-white/70 italic tracking-wide">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
