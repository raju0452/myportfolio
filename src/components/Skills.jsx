import { skills } from '../data/profile'
import { SectionTitle } from './About'

const colorMap = {
  purple: 'bg-violet-100 text-violet-800 border-violet-200 hover:bg-violet-200',
  cyan:   'bg-cyan-100 text-cyan-800 border-cyan-200 hover:bg-cyan-200',
  pink:   'bg-pink-100 text-pink-800 border-pink-200 hover:bg-pink-200',
  yellow: 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200',
  green:  'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200',
  orange: 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200',
}

const headerMap = {
  purple: 'text-violet-700',
  cyan:   'text-cyan-700',
  pink:   'text-pink-700',
  yellow: 'text-yellow-700',
  green:  'text-emerald-700',
  orange: 'text-orange-700',
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="Skills" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skills.map((group) => (
            <div
              key={group.category}
              className="glass-card border border-slate-200 rounded-2xl p-6 card-glow shadow-sm"
            >
              <h3 className={`font-bold text-sm uppercase tracking-wider mb-4 ${headerMap[group.color]}`}>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-default ${colorMap[group.color]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
