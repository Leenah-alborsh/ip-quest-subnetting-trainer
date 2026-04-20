import { motion } from 'framer-motion'
import logo from '../assets/ip-quest-logo.svg'

const links = [{ id: 'learn' }, { id: 'practice' }]

function Navbar({ activeSection, onNavigate, language, onToggleLanguage, t }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/90 bg-white/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('learn')}
          className="flex min-w-0 items-center gap-2.5 text-left sm:gap-3"
        >
          <img
            src={logo}
            alt="IP Quest logo"
            className="h-12 w-12 shrink-0 rounded-2xl object-contain shadow-lg shadow-blue-100 sm:h-14 sm:w-14"
          />
          <div className="min-w-0">
            <p className="text-base font-semibold text-slate-900 sm:text-lg">IP Quest</p>
            <p className="hidden max-w-[8.5rem] text-[10px] uppercase tracking-[0.22em] text-slate-500 sm:block sm:max-w-none sm:text-xs sm:tracking-[0.3em]">
              {t.appTagline}
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 md:flex">
          {links.map((link) => {
            const active = link.id === activeSection

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {link.id === 'learn' ? t.learnMode : t.practiceMode}
              </button>
            )
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-2 text-xs leading-5 text-cyan-700 transition hover:bg-cyan-100 sm:px-4 sm:text-sm"
          >
            <span className="hidden sm:inline">{t.language}: </span>
            {language === 'en' ? t.arabic : t.english}
          </button>
        </div>
      </div>

      <div className="px-3 pb-3 md:hidden">
        <nav className="grid grid-cols-2 gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-2">
          {links.map((link) => {
            const active = link.id === activeSection

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {link.id === 'learn' ? t.learnMode : t.practiceMode}
              </button>
            )
          })}
        </nav>
      </div>
    </motion.header>
  )
}

export default Navbar
