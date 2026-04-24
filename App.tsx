/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Projects from './pages/Projects';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#080808] text-[#f5f2ed] selection:bg-white/10 selection:text-white">
        <Header />
        <main className="pb-32">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
        
        <footer className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/10 font-bold">
                Extending the limits of the known world
              </span>
              <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] mono">
                © 2026 Shriyans Bachu. Built with precision.
              </p>
            </div>
            <div className="flex gap-12">
              <a href="https://github.com/shriyans-bachu" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 hover:text-white transition-colors">GitHub</a>
              <a href="https://linkedin.com/in/shriyans-bachu-2884412b4" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
