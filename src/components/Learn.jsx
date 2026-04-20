import { motion } from 'framer-motion'
import { getLearnContent } from '../data/learnContent'
import { prefixToMask } from '../utils/subnetUtils'
import Visualizer from './Visualizer'

function Learn({ t }) {
  const { formulaCards, subnetExamples } = getLearnContent(t)
  const isArabic = t.languageCode === 'ar'

  const learningSteps = isArabic
    ? [
        {
          number: '01',
          title: 'ابدأ بتحديد الفئة',
          text: 'انظر إلى أول رقم في عنوان IP. إذا كان 192 إلى 223 فهي Class C، وإذا كان 128 إلى 191 فهي Class B.',
          note: 'الفئة تحدد القناع الطبيعي أولًا.',
        },
        {
          number: '02',
          title: 'حدّد القناع الطبيعي و CIDR',
          text: 'Class A = /8 ، Class B = /16 ، Class C = /24. بعد ذلك قارن القناع الطبيعي مع قيمة CIDR الحالية.',
          note: 'مثال: 192.168.10.15/26 يعني Class C وقناع طبيعي /24.',
        },
        {
          number: '03',
          title: 'احسب البتات والشبكات والمضيفين',
          text: 'Masked bits = CIDR - natural mask. Host bits = 32 - CIDR. ثم استخدم 2^n للشبكات و 2^h - 2 للمضيفين.',
          note: 'Block size = 2^h ويعطيك قفزات الشبكات الصحيحة.',
        },
        {
          number: '04',
          title: 'في VLSM رتّب من الأكبر إلى الأصغر',
          text: 'ابدأ بأكبر عدد من المضيفين، أضف 2 للشبكة والبث، ثم خذ أقرب block size مناسب وبعدها استخرج الـ prefix.',
          note: 'هذا يقلل عدد العناوين المهدورة.',
        },
      ]
    : [
        {
          number: '01',
          title: 'Start with the class',
          text: 'Look at the first octet of the IP address. If it is 192 to 223, it is Class C. If it is 128 to 191, it is Class B.',
          note: 'The class tells you the natural mask first.',
        },
        {
          number: '02',
          title: 'Find the natural mask and CIDR',
          text: 'Class A = /8, Class B = /16, and Class C = /24. Then compare the natural mask with the CIDR value.',
          note: 'Example: 192.168.10.15/26 is Class C with a natural /24.',
        },
        {
          number: '03',
          title: 'Compute bits, subnets, and hosts',
          text: 'Masked bits = CIDR - natural mask. Host bits = 32 - CIDR. Then use 2^n for subnets and 2^h - 2 for hosts.',
          note: 'Block size = 2^h and gives the valid subnet jumps.',
        },
        {
          number: '04',
          title: 'In VLSM, sort from largest to smallest',
          text: 'Start with the largest host requirement, add 2 for network and broadcast, choose the next fitting block size, then convert it to a prefix.',
          note: 'This reduces wasted IP addresses.',
        },
      ]

  const workedExample = isArabic
    ? [
        ['العنوان', '192.168.10.15/26'],
        ['الفئة', 'Class C'],
        ['القناع الطبيعي', '/24'],
        ['عدد البتات المقنعة', '26 - 24 = 2'],
        ['عدد الشبكات', '2^2 = 4'],
        ['بتات المضيف', '32 - 26 = 6'],
        ['حجم البلوك', '2^6 = 64'],
        ['عدد المضيفين', '64 - 2 = 62'],
        ['القفزات الصحيحة', '0, 64, 128, 192'],
      ]
    : [
        ['Address', '192.168.10.15/26'],
        ['Class', 'Class C'],
        ['Natural mask', '/24'],
        ['Masked bits', '26 - 24 = 2'],
        ['Number of subnets', '2^2 = 4'],
        ['Host bits', '32 - 26 = 6'],
        ['Block size', '2^6 = 64'],
        ['Usable hosts', '64 - 2 = 62'],
        ['Valid subnet jumps', '0, 64, 128, 192'],
      ]

  const vlsmChecklist = isArabic
    ? [
        'اكتب عدد المضيفين المطلوب لكل قسم.',
        'رتّب الأقسام من الأكبر إلى الأصغر.',
        'أضف 2 لكل قسم.',
        'اختر أقرب Block size مناسب.',
        'حوّل Block size إلى prefix.',
        'ابدأ التوزيع من أول شبكة متاحة.',
      ]
    : [
        'Write the host need for each department.',
        'Sort departments from largest to smallest.',
        'Add 2 for each network.',
        'Choose the next fitting block size.',
        'Convert the block size to a prefix.',
        'Assign ranges from the first available network.',
      ]

  return (
    <section className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[1.5rem] border border-slate-200 bg-white/95 p-4 shadow-xl shadow-blue-100/40 sm:rounded-[2rem] sm:p-8"
      >
        <div className="grid gap-5 sm:gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-700 sm:text-sm sm:tracking-[0.35em]">{t.learnLabel}</p>
            <h1 className="mt-2 max-w-3xl text-[2.2rem] font-black leading-[1.08] text-slate-900 sm:mt-4 sm:text-5xl">
              {isArabic ? 'تعلّم subnetting خطوة بخطوة' : 'Learn subnetting one clear step at a time'}
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
              {isArabic
                ? 'رتبنا الشرح هنا بنفس تسلسل الفصل: الفئة، القناع الطبيعي، CIDR، الشبكات، المضيفين، ثم VLSM. الهدف أن يرى الطالب الطريق كاملًا بدون تشتت.'
                : 'This lesson is arranged in the same order as the chapter: class, natural mask, CIDR, subnets, hosts, and then VLSM. The goal is to make the path easy to follow without visual overload.'}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 sm:text-sm sm:tracking-[0.25em]">
              {isArabic ? 'تذكّر سريع' : 'Quick Memory'}
            </p>
            <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">{isArabic ? 'Class A' : 'Class A'}</p>
                <p className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">/8</p>
                <p className="mt-2 text-sm text-slate-600">{prefixToMask(8)}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">{isArabic ? 'Class B' : 'Class B'}</p>
                <p className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">/16</p>
                <p className="mt-2 text-sm text-slate-600">{prefixToMask(16)}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">{isArabic ? 'Class C' : 'Class C'}</p>
                <p className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">/24</p>
                <p className="mt-2 text-sm text-slate-600">{prefixToMask(24)}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {learningSteps.map((step, index) => (
          <motion.article
            key={step.number}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-blue-100/30"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 text-sm font-bold text-white">
                {step.number}
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">{step.title}</h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{step.text}</p>
                <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm leading-6 text-cyan-800">
                  {step.note}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <motion.section
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-blue-100/30"
        >
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">
              {isArabic ? 'مثال محلول' : 'Worked Example'}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-900">
              {isArabic ? 'حل سريع من نفس فكرة الفصل' : 'A chapter-style example'}
            </h3>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200">
            {workedExample.map(([label, value], index) => (
              <div
                key={label}
                className={`grid grid-cols-[0.9fr_1.1fr] gap-4 px-5 py-4 ${
                  index % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                }`}
              >
                <span className="text-sm font-medium text-slate-500">{label}</span>
                <span className="text-sm font-semibold text-slate-900">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm leading-7 text-slate-600">
              {isArabic
                ? 'إذا حفظت هذا الترتيب، ستتمكن من حل أغلب أسئلة subnetting بسرعة: الفئة -> القناع الطبيعي -> البتات المقنعة -> المضيف -> حجم البلوك -> القفزات.'
                : 'If you remember this order, you can solve most subnetting questions quickly: class -> natural mask -> masked bits -> host bits -> block size -> valid jumps.'}
            </p>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-blue-100/30">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-700">
              {isArabic ? 'القوانين المهمة' : 'Important Formulas'}
            </p>
            <div className="mt-5 grid gap-4">
              {formulaCards.map((formula) => (
                <div key={formula.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">{formula.title}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">{formula.expression}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{formula.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-blue-100/30">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
              {isArabic ? 'خطة VLSM' : 'VLSM Recipe'}
            </p>
            <div className="mt-5 space-y-3">
              {vlsmChecklist.map((item, index) => (
                <div key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-6 text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-blue-100/30">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            {t.quickReference}
          </p>
          <div className="mt-5 space-y-4">
            {subnetExamples.map((example) => (
              <div key={example.cidr} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-lg font-semibold text-slate-900">{example.cidr}</span>
                  <span className="rounded-xl bg-white px-3 py-2 text-sm text-cyan-600 border border-cyan-100">
                    {example.mask}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  {example.hosts} {t.usableHosts}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{example.note}</p>
              </div>
            ))}
          </div>
        </div>

        <Visualizer
          title={t.visualSubnetMap}
          subtitle={
            isArabic
              ? 'جرّب كتابة عنوان IP وتغيير قيمة الـ prefix لتشاهد كيف يتم تقسيم الشبكة مباشرة مع جميع التفاصيل.'
              : 'Type an IP address and change the prefix to see the network split update instantly with full subnet details.'
          }
          t={t}
          interactive
          initialIp="192.168.10.15"
          initialPrefix={26}
        />
      </div>
    </section>
  )
}

export default Learn
