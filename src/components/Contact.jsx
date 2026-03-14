import { personal } from '../data/profile'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white/30">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
          Let's <span className="gradient-text">Connect</span>
        </h2>
        <p className="text-slate-600 mb-10 text-base leading-relaxed">
          Open to data engineering opportunities, consulting engagements, and interesting collaborations. Feel free to reach out!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-full gradient-bg text-white font-semibold shadow-lg shadow-violet-400/40 hover:opacity-90 transition-opacity"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {personal.email}
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-slate-300 bg-white/70 text-slate-800 font-semibold hover:border-cyan-500 hover:text-cyan-700 transition-colors shadow-sm"
          >
            <svg className="w-5 h-5 text-cyan-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn Profile
          </a>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 pt-8">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} {personal.name}. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  )
}
