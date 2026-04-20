import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Learn from './components/Learn'
import Navbar from './components/Navbar'
import Practice from './components/Practice'
import { getDir, translations } from './utils/i18n'

function App() {
  const [activeSection, setActiveSection] = useState('learn')
  const [language, setLanguage] = useState('en')
  const t = useMemo(() => ({ ...translations[language], languageCode: language }), [language])

  return (
    <div className="relative overflow-hidden" dir={getDir(language)}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute right-[-100px] top-48 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal-100/30 blur-3xl" />
      </div>

      <Navbar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        language={language}
        onToggleLanguage={() => setLanguage((current) => (current === 'en' ? 'ar' : 'en'))}
        t={t}
      />

      <main className="mx-auto max-w-7xl px-4 pb-12 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <motion.section
          key={activeSection}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-8"
        >
          <div className="rounded-[2rem] border border-slate-200 bg-white/75 p-4 shadow-xl shadow-blue-100/40 backdrop-blur-sm sm:p-6">
            {activeSection === 'learn' && <Learn t={t} />}
            {activeSection === 'practice' && <Practice t={t} />}
          </div>
        </motion.section>

      </main>

      <footer className="mt-6 border-t border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-sm text-slate-500 sm:px-6 lg:px-8">
          <span>IP Quest</span>
          <span className="font-medium text-slate-600">Made by Leenah Alborsh</span>
        </div>
      </footer>
    </div>
  )
}

export default App
