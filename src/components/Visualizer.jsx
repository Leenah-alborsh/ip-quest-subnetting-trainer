import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { generateSubnetMap, getPrefixOptionsForIp, isValidIpv4 } from '../utils/subnetUtils'

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2">
      <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-900">{value}</span>
    </div>
  )
}

function MeaningCard({ label, value }) {
  return (
    <div className="rounded-2xl bg-white px-4 py-3">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  )
}

function Visualizer({
  title,
  subtitle,
  t,
  interactive = false,
  initialIp = '192.168.10.15',
  initialPrefix = 26,
  ipAddress,
  prefix,
  status = 'idle',
  expectedAnswer,
  userAnswer,
  showSolution = true,
  onShowSolution,
}) {
  const [inputIp, setInputIp] = useState(initialIp)
  const [selectedPrefix, setSelectedPrefix] = useState(initialPrefix)
  const [expandedCard, setExpandedCard] = useState(null)

  useEffect(() => {
    if (!interactive) return
    setInputIp(initialIp)
    setSelectedPrefix(initialPrefix)
  }, [interactive, initialIp, initialPrefix])

  useEffect(() => {
    if (interactive) return
    if (ipAddress) setInputIp(ipAddress)
    if (prefix) setSelectedPrefix(prefix)
  }, [interactive, ipAddress, prefix])

  const activeIp = interactive ? inputIp : ipAddress || inputIp
  const prefixOptions = useMemo(() => getPrefixOptionsForIp(activeIp), [activeIp])
  const fallbackPrefix = prefixOptions.includes(selectedPrefix) ? selectedPrefix : prefixOptions[0]
  const activePrefix = interactive ? fallbackPrefix : prefix || fallbackPrefix
  const subnetMap = useMemo(() => generateSubnetMap(activeIp, activePrefix), [activeIp, activePrefix])

  useEffect(() => {
    if (!subnetMap.subnets.length) {
      setExpandedCard(null)
      return
    }

    if (!expandedCard || !subnetMap.subnets.some((subnet) => subnet.id === expandedCard)) {
      setExpandedCard(subnetMap.subnets[0].id)
    }
  }, [subnetMap, expandedCard])

  const banner =
    status === 'correct'
      ? {
          tone: 'border-emerald-200 bg-emerald-50 text-emerald-700',
          title: t.languageCode === 'ar' ? 'إجابة صحيحة' : 'Correct answer',
          text:
            t.languageCode === 'ar'
              ? 'هذا العرض يوضح شكل الـ subnet فعليًا: أين يبدأ، أين ينتهي، وما هو الجزء القابل للاستخدام للأجهزة.'
              : 'This view shows what the subnet really means: where it starts, where it ends, and which part is usable for devices.',
        }
      : status === 'incorrect'
        ? {
            tone: 'border-rose-200 bg-rose-50 text-rose-700',
            title: t.languageCode === 'ar' ? 'يوجد فرق في الإجابة' : 'There is a mismatch',
            text:
              t.languageCode === 'ar'
                ? `إجابتك: ${userAnswer || '-'} | الصحيح: ${expectedAnswer ?? '-'}`
                : `Your answer: ${userAnswer || '-'} | Correct answer: ${expectedAnswer ?? '-'}`,
          }
        : null

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-blue-100/40">
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{subtitle}</p>
          </div>
          <div className="rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-700">
            {subnetMap.addressClass} Class • /{subnetMap.prefix} • {subnetMap.subnetMask}
          </div>
        </div>

        {interactive && (
          <div className="flex flex-col gap-4 lg:flex-row">
            <label className="min-w-0 flex-1">
              <span className="mb-2 block text-sm font-medium text-slate-600">
                {t.languageCode === 'ar' ? 'عنوان IP' : 'IP address'}
              </span>
              <input
                value={inputIp}
                onChange={(event) => setInputIp(event.target.value)}
                placeholder="192.168.10.15"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
              {!isValidIpv4(inputIp) && (
                <p className="mt-2 text-xs text-rose-500">
                  {t.languageCode === 'ar' ? 'أدخل عنوان IPv4 صحيحًا.' : 'Enter a valid IPv4 address.'}
                </p>
              )}
            </label>

            <label className="lg:w-52">
              <span className="mb-2 block text-sm font-medium text-slate-600">
                {t.languageCode === 'ar' ? 'قيمة prefix' : 'Subnet prefix'}
              </span>
              <select
                value={activePrefix}
                onChange={(event) => setSelectedPrefix(Number(event.target.value))}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              >
                {prefixOptions.map((option) => (
                  <option key={option} value={option}>
                    /{option}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        {!interactive && onShowSolution && status === 'incorrect' && !showSolution && (
          <div className="flex justify-start">
            <button
              type="button"
              onClick={onShowSolution}
              className="rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.01]"
            >
              {t.languageCode === 'ar' ? 'إظهار الحل' : 'Show Solution'}
            </button>
          </div>
        )}
      </div>

      {banner && (
        <div className={`mb-5 rounded-2xl border px-4 py-3 ${banner.tone}`}>
          <p className="font-semibold">{banner.title}</p>
          <p className="mt-1 text-sm">{banner.text}</p>
        </div>
      )}

      <div className="mb-6 grid gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{t.languageCode === 'ar' ? 'الشبكة الأصلية' : 'Base network'}</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{subnetMap.networkAddress}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{t.languageCode === 'ar' ? 'عدد الشبكات' : 'Total subnets'}</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{subnetMap.totalSubnets}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{t.languageCode === 'ar' ? 'حجم البلوك' : 'Block size'}</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{subnetMap.blockSize}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{t.languageCode === 'ar' ? 'المضيفون المتاحون' : 'Usable hosts'}</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{subnetMap.usableHosts}</p>
        </div>
      </div>

      <div className="mb-6 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex min-h-16 flex-wrap gap-2">
          {subnetMap.subnets.map((subnet) => (
            <motion.button
              key={subnet.id}
              layout
              type="button"
              onClick={() => setExpandedCard(subnet.id)}
              whileHover={{ y: -2 }}
              className={`min-w-32 flex-1 rounded-2xl border bg-gradient-to-r px-3 py-4 text-left transition ${
                subnet.colorClass
              } ${expandedCard === subnet.id ? 'ring-2 ring-cyan-300/60' : ''} ${
                status === 'incorrect' && !showSolution ? 'opacity-60 grayscale-[0.1]' : ''
              }`}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700">{subnet.label}</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{subnet.networkAddress}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {subnetMap.subnets.map((subnet, index) => {
            const expanded = subnet.id === expandedCard

            return (
              <motion.div
                key={subnet.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setExpandedCard(subnet.id)}
                className={`cursor-pointer rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-100 transition ${
                  expanded ? 'scale-[1.01]' : 'hover:-translate-y-1'
                } ${status === 'incorrect' && !showSolution ? 'opacity-70' : ''}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{subnet.label}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {subnet.networkAddress}/{subnet.prefix}
                    </p>
                  </div>
                  <span className="rounded-2xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700">
                    {subnet.hostBits} {t.hostBits}
                  </span>
                </div>

                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {t.languageCode === 'ar' ? 'شرح سريع' : 'Quick meaning'}
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <MeaningCard
                      label={t.languageCode === 'ar' ? 'المدى الكامل' : 'Full range'}
                      value={`${subnet.networkAddress} - ${subnet.broadcastAddress}`}
                    />
                    <MeaningCard
                      label={t.languageCode === 'ar' ? 'مدى الأجهزة' : 'Usable device range'}
                      value={`${subnet.firstUsableIp} - ${subnet.lastUsableIp}`}
                    />
                    <MeaningCard
                      label={t.languageCode === 'ar' ? 'العناوين المحجوزة' : 'Reserved'}
                      value={t.languageCode === 'ar' ? 'عنوان الشبكة + عنوان البث' : 'Network + Broadcast'}
                    />
                    <MeaningCard
                      label={t.languageCode === 'ar' ? 'عدد الأجهزة المتاح' : 'Usable hosts count'}
                      value={subnet.usableHosts}
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-2">
                  <DetailRow label={t.languageCode === 'ar' ? 'الشبكة' : 'Network'} value={subnet.networkAddress} />
                  <DetailRow
                    label={t.languageCode === 'ar' ? 'أول IP صالح' : 'First usable'}
                    value={subnet.firstUsableIp}
                  />
                  <DetailRow
                    label={t.languageCode === 'ar' ? 'آخر IP صالح' : 'Last usable'}
                    value={subnet.lastUsableIp}
                  />
                </div>

                <AnimatePresence>
                  {expanded && (showSolution || interactive || status !== 'incorrect') && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <DetailRow
                          label={t.languageCode === 'ar' ? 'عنوان البث' : 'Broadcast'}
                          value={subnet.broadcastAddress}
                        />
                        <DetailRow
                          label={t.languageCode === 'ar' ? 'المضيفون المتاحون' : 'Usable hosts'}
                          value={subnet.usableHosts}
                        />
                        <DetailRow
                          label={t.languageCode === 'ar' ? 'حجم البلوك' : 'Block size'}
                          value={subnet.blockSize}
                        />
                        <DetailRow
                          label={t.languageCode === 'ar' ? 'بتات المضيف' : 'Host bits'}
                          value={subnet.hostBits}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Visualizer
