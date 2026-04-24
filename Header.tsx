import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#080808]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center">
            <span className="text-xl font-serif tracking-[0.3em] font-semibold uppercase text-white">Shriyans</span>
          </div>
          <nav className="flex gap-10">
            {[
              { name: 'Experience', path: '/' },
              { name: 'Destinations', path: '/projects' },
            ].map((item) => (
              <NavLink 
                key={item.name}
                to={item.path} 
                className={({ isActive }) => 
                  `text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 ${
                    isActive 
                      ? 'text-white border-b border-white/40 pb-1' 
                      : 'text-white/40 hover:text-white'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
          <div className="hidden md:block">
            <div className="px-6 py-2.5 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
              Download CV
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
