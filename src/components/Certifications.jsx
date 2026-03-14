import { certifications } from '../data/profile'
import { SectionTitle } from './About'

const issuerColors = {
  PMI:    'text-violet-700 bg-violet-100 border-violet-200',
  Oracle: 'text-orange-700 bg-orange-100 border-orange-200',
  edX:    'text-cyan-700 bg-cyan-100 border-cyan-200',
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className="glass-card border border-slate-200 rounded-2xl p-6 card-glow flex gap-4 shadow-sm"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-cyan-100 flex items-center justify-center border border-violet-200">
                <svg className="w-5 h-5 text-violet-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-slate-900 text-sm font-semibold leading-snug">{cert.name}</p>
                <span className={`inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded-full border ${issuerColors[cert.issuer] || 'text-slate-600 bg-slate-100 border-slate-200'}`}>
                  {cert.issuer}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
