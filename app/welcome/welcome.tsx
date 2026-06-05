import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="min-h-screen text-slate-200 p-8 pt-24 font-sans selection:bg-cyan-500/30 flex items-center justify-center">
      <div className="max-w-2xl w-full border border-slate-800 p-8 rounded-2xl bg-[#0f172a]/40 backdrop-blur-sm shadow-2xl shadow-cyan-500/5">
        <div className="mb-8 border-b border-cyan-500/20 pb-4">
          <h1 className="text-4xl font-black tracking-tighter text-cyan-400 uppercase italic drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
            Karl so tuff
          </h1>
        </div>
        
        <section className="mb-8">
          <h3 className="text-sm font-bold text-cyan-500/80 mb-2 uppercase tracking-[0.2em]">About me</h3>
          <p className="text-slate-400 leading-relaxed text-lg">
            I am a tuff guy, I am very tall, I am very good at volleyball.
          </p>
        </section>

        <section>
          <h3 className="text-sm font-bold text-cyan-500/80 mb-4 uppercase tracking-[0.2em]">Vital Data</h3>
          <ul className="space-y-3"> 
            <li className="flex items-center gap-3 group">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)] group-hover:scale-125 transition-transform"></span>
              <span className="group-hover:text-cyan-100 transition-colors">I am 6'ft"</span>
            </li>
            <li className="flex items-center gap-3 group">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)] group-hover:scale-125 transition-transform"></span>
              <span className="group-hover:text-cyan-100 transition-colors">I am 150 pounds</span>
            </li>
            <li className="flex items-center gap-3 group">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)] group-hover:scale-125 transition-transform"></span>
              <span className="group-hover:text-cyan-100 transition-colors">I have a cat named fufu</span>
            </li>
          </ul>
        </section>
      </div>
    </main>)
}