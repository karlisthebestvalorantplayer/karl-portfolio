import { NavLink } from "react-router";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-500/10 bg-[#020617]/80 backdrop-blur-md">
      <div className="max-w-4xl mx-auto px-8 h-16 flex items-center justify-between">
        <NavLink to="/" className="group flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)] group-hover:animate-ping"></div>
          <span className="font-black tracking-tighter text-cyan-400 uppercase italic text-lg drop-shadow-[0_0_5px_rgba(34,211,238,0.3)]">
            karl  tuff mode
          </span>
        </NavLink>
        
        <div className="flex gap-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:text-cyan-400 ${
                isActive ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500'
              }`
            }
          >
            [ // home ]
          </NavLink>
          <NavLink 
            to="/project" 
            className={({ isActive }) => 
              `text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:text-cyan-400 ${
                isActive ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500'
              }`
            }
          >
            [ // projects ]
          </NavLink>
        </div>
      </div>
    </nav>
  );
}