import { experience } from '../data/profile'
import { SectionTitle } from './About'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-white/30">
      <div className="max-w-4xl mx-auto">
        <SectionTitle label="Experience" />

        <div className="relative mt-12">
          {/* Timeline vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 timeline-line" />

          <div className="flex flex-col gap-10">
            {experience.map((job, i) => (
              <div key={i} className="relative pl-12 md:pl-20">
                {/* Timeline dot */}
                <div className="absolute left-2.5 md:left-6 top-2 w-4 h-4 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 shadow-md shadow-violet-300/50 ring-2 ring-white" />

                <div className="glass-card border border-slate-200 rounded-2xl p-6 card-glow shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <h3 className="text-slate-900 font-bold text-lg leading-tight">{job.role}</h3>
                    <span className="text-xs text-violet-700 font-medium bg-violet-100 px-3 py-1 rounded-full whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <p className="gradient-text font-semibold text-sm mb-1">{job.company}</p>
                  <p className="text-slate-400 text-xs mb-4 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {job.location}
                  </p>
                  {job.bullets.length > 0 && (
                    <ul className="space-y-2">
                      {job.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2 text-slate-700 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
