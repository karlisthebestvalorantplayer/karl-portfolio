export function Project() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-cyan-400 mb-8 tracking-tighter uppercase italic">
          Project Log
        </h1>
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0f172a]/50 backdrop-blur-md shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50">
                <th className="p-4 text-cyan-500 font-mono text-xs uppercase tracking-[0.2em]">Project Name</th>
                <th className="p-4 text-cyan-500 font-mono text-xs uppercase tracking-[0.2em]">Finished date</th>
                <th className="p-4 text-cyan-500 font-mono text-xs uppercase tracking-[0.2em]">Topic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              <tr className="hover:bg-cyan-500/5 transition-colors group">
                <td className="p-4 font-medium group-hover:text-cyan-400 transition-colors">6 7 6</td>
                <td className="p-4 text-slate-400 font-mono text-sm">1650-01-01</td>
                <td className="p-4 text-slate-400">Online web</td>
              </tr>
              <tr className="hover:bg-cyan-500/5 transition-colors group">
                <td className="p-4 font-medium group-hover:text-cyan-400 transition-colors">Iso Neon, Reyna 2</td>
                <td className="p-4 text-slate-400 font-mono text-sm">1650-03-01</td>
                <td className="p-4 text-slate-400">Valorant</td>
              </tr>
              <tr className="hover:bg-cyan-500/5 transition-colors group">
                <td className="p-4 font-medium group-hover:text-cyan-400 transition-colors">sigma, alpha, tuff 3</td>
                <td className="p-4 text-slate-400 font-mono text-sm">1650-05-01</td>
                <td className="p-4 text-slate-400">Words</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}