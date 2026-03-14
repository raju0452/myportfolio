import { education } from '../data/profile'
import { SectionTitle } from './About'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-white/30">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="Education" />

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {education.map((edu, i) => (
            <div
              key={i}
              className="glass-card border border-slate-200 rounded-2xl p-8 card-glow flex gap-5 shadow-sm"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0121 13c0 5.523-4.477 10-10 10S1 18.523 1 13c0-.97.132-1.91.375-2.8L12 14z" />
                </svg>
              </div>
              <div>
                <h3 className="text-slate-900 font-bold text-base">{edu.institution}</h3>
                <p className="gradient-text font-semibold text-sm mt-1">{edu.degree}</p>
                <p className="text-slate-500 text-xs mt-1">{edu.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
