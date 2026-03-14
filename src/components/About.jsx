import { summary, stats, languages } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="About Me" />

        <div className="grid md:grid-cols-2 gap-12 items-start mt-12">
          {/* Summary */}
          <div>
            {summary.split('\n\n').map((para, i) => (
              <p key={i} className="text-slate-800 leading-relaxed text-base mb-4">
                {para}
              </p>
            ))}
            <div className="mt-6">
              <p className="text-sm text-slate-500 mb-2 font-medium uppercase tracking-wider">Languages</p>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span key={lang} className="px-3 py-1 bg-white/70 border border-slate-200 rounded-full text-sm text-slate-700 shadow-sm">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-card border border-slate-200 rounded-2xl p-6 card-glow text-center shadow-sm"
              >
                <p className="text-4xl font-black gradient-text mb-1">{s.value}</p>
                <p className="text-slate-600 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionTitle({ label }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-3xl md:text-4xl font-black text-slate-900">{label}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-violet-400/60 to-transparent" />
    </div>
  )
}
