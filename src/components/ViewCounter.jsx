import { useEffect, useState } from 'react'

export default function ViewCounter() {
  const [views, setViews] = useState(0)

  useEffect(() => {
    const stored = parseInt(localStorage.getItem('profile_views') || '0', 10)
    const updated = stored + 1
    localStorage.setItem('profile_views', updated)
    setViews(updated)
  }, [])

  return (
    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-white/70 backdrop-blur-sm border border-slate-200 px-3 py-1.5 rounded-full shadow-sm">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <span>{views.toLocaleString()} profile views</span>
    </div>
  )
}
