import { personal } from '../data/profile'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Soft color blobs over marble */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-300/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-violet-700 font-semibold text-sm tracking-widest uppercase mb-3">
              Welcome to my portfolio
            </p>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-2">
              {personal.name.split(' ')[0]}{' '}
              <span className="gradient-text">{personal.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-pink-600 font-bold text-lg mb-2">{personal.credentials}</p>
            <p className="text-slate-700 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
              {personal.title}
            </p>
            <p className="text-slate-500 text-sm mb-8 flex items-center gap-2 justify-center md:justify-start">
              <svg className="w-4 h-4 text-violet-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {personal.location}
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="px-6 py-3 rounded-full font-semibold text-white gradient-bg text-sm hover:opacity-90 transition-opacity shadow-lg shadow-violet-400/40"
              >
                Get In Touch
              </a>
              <a
                href="#experience"
                className="px-6 py-3 rounded-full font-semibold text-slate-700 border border-slate-300 bg-white/60 text-sm hover:border-violet-500 hover:text-violet-700 transition-colors"
              >
                View Experience
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 animate-float">
            <div className="relative">
              {/* Gradient border wrapper */}
              <div className="gradient-bg p-[3px] rounded-2xl animate-pulse-glow shadow-2xl shadow-violet-400/30">
                <div className="bg-white p-1 rounded-2xl">
                  <img
                    src={personal.photo}
                    alt={personal.name}
                    className="w-56 md:w-72 rounded-xl object-cover block"
                  />
                </div>
              </div>
              {/* Decorative corner dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-violet-400 rounded-full opacity-70 blur-sm" />
              <div className="absolute -bottom-3 -left-3 w-5 h-5 bg-cyan-400 rounded-full opacity-70 blur-sm" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 text-xs">
          <span>Scroll down</span>
          <div className="w-px h-8 bg-gradient-to-b from-violet-500 to-transparent" />
        </div>
      </div>
    </section>
  )
}
