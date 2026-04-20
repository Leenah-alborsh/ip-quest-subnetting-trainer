import { motion } from 'framer-motion'

function FieldExplanation({ item, t }) {
  if (!item) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-3 rounded-2xl border p-4 ${
        item.correct ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'
      }`}
    >
      <p className={`text-sm font-semibold ${item.correct ? 'text-emerald-700' : 'text-amber-800'}`}>
        {item.correct
          ? t.languageCode === 'ar'
            ? 'إجابتك صحيحة'
            : 'Your answer is correct'
          : t.languageCode === 'ar'
            ? `الإجابة الصحيحة: ${item.answer}`
            : `Correct answer: ${item.answer}`}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{item.explanation}</p>
    </motion.div>
  )
}

function SegmentCard({ segment, values, onChange, t, feedback }) {
  return (
    <div className="rounded-[1.4rem] border border-[#d9ece8] bg-white p-4 shadow-sm shadow-[#d9ece8]/30 sm:rounded-[1.75rem] sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:mb-5 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-3">
        <div>
          <h4 className="text-lg font-semibold text-[#1f5f59] sm:text-xl">
            {t.languageCode === 'ar'
              ? `القسم ${segment.name} (${segment.hosts} جهاز)`
              : `Segment ${segment.name} (${segment.hosts} devices)`}
          </h4>
        </div>
        <span className="text-xs font-medium text-[#7c918e] sm:text-sm">{segment.positionHint}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="block">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#1f5f59]">
              {segment.fieldNumber}) Network ID
            </span>
            <input
              type="text"
              value={values.networkId}
              onChange={(event) => onChange(segment.id, 'networkId', event.target.value)}
              placeholder="192.168.10.0"
            className="w-full rounded-2xl border border-[#d9ece8] bg-[#fbfffd] px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-[#62b6a8] focus:ring-2 focus:ring-[#62b6a8]/20 sm:px-4 sm:text-base"
            />
            <p className="mt-2 text-xs text-[#8da19e]">
              {t.languageCode === 'ar' ? 'الصيغة المتوقعة: x.x.x.x' : 'Expected format: x.x.x.x'}
            </p>
          </label>
          <FieldExplanation item={feedback?.networkId} t={t} />
        </div>

        <div className="block">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#1f5f59]">
              {segment.unusedFieldNumber}) Unused addresses in this subnet
            </span>
            <input
              type="number"
              value={values.unused}
              onChange={(event) => onChange(segment.id, 'unused', event.target.value)}
              placeholder="0"
            className="w-full rounded-2xl border border-[#d9ece8] bg-[#fbfffd] px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-[#62b6a8] focus:ring-2 focus:ring-[#62b6a8]/20 sm:px-4 sm:text-base"
            />
            <p className="mt-2 text-xs text-[#8da19e]">
              {t.languageCode === 'ar' ? 'الصيغة المتوقعة: رقم صحيح' : 'Expected format: integer'}
            </p>
          </label>
          <FieldExplanation item={feedback?.unused} t={t} />
        </div>
      </div>
    </div>
  )
}

function LoadingCard({ t }) {
  return (
    <div className="rounded-[2rem] border border-[#d9ece8] bg-[#f9fffd] p-4 shadow-xl shadow-[#d9ece8]/40 sm:p-6">
      <div className="rounded-[1.8rem] border border-[#e4efec] bg-white p-6 shadow-sm">
        <div className="text-center">
          <div className="mx-auto h-9 w-72 max-w-full animate-pulse rounded-2xl bg-[#deefea]" />
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-[#dcefeb] bg-[#f4fbf8] p-5">
          <div className="h-4 w-full animate-pulse rounded-full bg-[#deefea]" />
          <div className="mt-3 h-4 w-5/6 animate-pulse rounded-full bg-[#deefea]" />
        </div>

        <div className="mt-4 rounded-[1.5rem] border border-[#efdca8] bg-[#fff8e8] p-5">
          <div className="h-4 w-32 animate-pulse rounded-full bg-[#f3e7bf]" />
          <div className="mt-4 space-y-3">
            <div className="h-3 w-full animate-pulse rounded-full bg-[#f3e7bf]" />
            <div className="h-3 w-11/12 animate-pulse rounded-full bg-[#f3e7bf]" />
            <div className="h-3 w-4/5 animate-pulse rounded-full bg-[#f3e7bf]" />
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[1.75rem] border border-[#d9ece8] bg-white p-5 shadow-sm shadow-[#d9ece8]/30"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="h-6 w-52 animate-pulse rounded-full bg-[#deefea]" />
                <div className="h-4 w-32 animate-pulse rounded-full bg-[#edf6f3]" />
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {Array.from({ length: 2 }).map((__, inputIndex) => (
                  <div key={inputIndex}>
                    <div className="mb-2 h-4 w-44 animate-pulse rounded-full bg-[#deefea]" />
                    <div className="h-12 animate-pulse rounded-2xl bg-[#f4fbf8]" />
                    <div className="mt-2 h-3 w-28 animate-pulse rounded-full bg-[#edf6f3]" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-[1.75rem] border border-[#d9ece8] bg-white p-5 shadow-sm shadow-[#d9ece8]/30">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="h-6 w-36 animate-pulse rounded-full bg-[#deefea]" />
            <div className="h-4 w-52 animate-pulse rounded-full bg-[#edf6f3]" />
          </div>
          <div className="mb-2 h-4 w-56 animate-pulse rounded-full bg-[#deefea]" />
          <div className="h-12 animate-pulse rounded-2xl bg-[#f4fbf8]" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="h-11 w-36 animate-pulse rounded-2xl bg-[#1f7a6b]/20" />
          <div className="h-11 w-36 animate-pulse rounded-2xl bg-[#edf6f3]" />
          <div className="flex items-center gap-3 text-sm text-[#5f7a74]">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#1f7a6b]" />
            <span>{t.languageCode === 'ar' ? 'يتم تجهيز السؤال التالي...' : 'Preparing the next question...'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuestionBox({
  question,
  answers,
  onAnswerChange,
  onSubmit,
  onNext,
  feedback,
  isLoading = false,
  t,
}) {
  if (isLoading) {
    return <LoadingCard t={t} />
  }

  return (
    <div className="rounded-[1.5rem] border border-[#d9ece8] bg-[#f9fffd] p-3 shadow-xl shadow-[#d9ece8]/40 sm:rounded-[2rem] sm:p-6">
      <div className="rounded-[1.3rem] border border-[#e4efec] bg-white p-4 shadow-sm sm:rounded-[1.8rem] sm:p-6">
        <div className="text-center">
          <h2 className="text-[2rem] font-bold leading-tight tracking-tight text-[#1f5f59] sm:text-3xl">
            {question.title}
          </h2>
        </div>

        <div className="mt-5 rounded-[1.25rem] border border-[#dcefeb] bg-[#f4fbf8] p-4 sm:mt-6 sm:rounded-[1.5rem] sm:p-5">
          <p className="text-sm leading-7 text-[#385f59] sm:text-base">{question.prompt}</p>
        </div>

        <div className="mt-4 rounded-[1.25rem] border border-[#efdca8] bg-[#fff8e8] p-4 sm:rounded-[1.5rem] sm:p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7b2e] sm:text-sm">
            {t.languageCode === 'ar' ? 'التعليمات' : 'Instructions'}
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6f5c28]">
            {question.instructions.map((instruction) => (
              <li key={instruction}>• {instruction}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-5">
          {question.segments.map((segment) => (
            <SegmentCard
              key={segment.id}
              segment={segment}
              values={answers[segment.id]}
              onChange={onAnswerChange}
              feedback={feedback?.segments?.[segment.id]}
              t={t}
            />
          ))}
        </div>

        <div className="mt-5 rounded-[1.4rem] border border-[#d9ece8] bg-white p-4 shadow-sm shadow-[#d9ece8]/30 sm:rounded-[1.75rem] sm:p-5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-3">
            <h4 className="text-lg font-semibold text-[#1f5f59] sm:text-xl">
              {t.languageCode === 'ar' ? 'المجموع النهائي' : 'Totals'}
            </h4>
            <span className="text-xs font-medium leading-5 text-[#7c918e] sm:text-sm">
              {t.languageCode === 'ar'
                ? 'يشمل أي جزء غير مخصص بعد آخر قسم'
                : 'Includes any unallocated space after the last segment'}
            </span>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#1f5f59]">
              7) {t.languageCode === 'ar' ? 'إجمالي العناوين غير المستخدمة' : 'Grand total unused addresses'}
            </span>
            <input
              type="number"
              value={answers.total}
              onChange={(event) => onAnswerChange('total', 'value', event.target.value)}
              placeholder="0"
              className="w-full rounded-2xl border border-[#d9ece8] bg-[#fbfffd] px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-[#62b6a8] focus:ring-2 focus:ring-[#62b6a8]/20 sm:px-4 sm:text-base"
            />
            <p className="mt-2 text-xs text-[#8da19e]">
              {t.languageCode === 'ar' ? 'الصيغة المتوقعة: رقم صحيح' : 'Expected format: integer'}
            </p>
          </label>

          <FieldExplanation item={feedback?.total} t={t} />
        </div>

        <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-2xl bg-[#1f7a6b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#196659]"
          >
            {t.languageCode === 'ar' ? 'تحقق من الحل' : 'Check Answers'}
          </button>
          <button
            type="button"
            onClick={onNext}
            className="rounded-2xl border border-[#d9ece8] bg-white px-6 py-3 text-sm font-semibold text-[#315a53] transition hover:bg-[#f4fbf8]"
          >
            {t.languageCode === 'ar' ? 'سؤال جديد' : 'New Question'}
          </button>
        </div>

        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 rounded-[1.5rem] border p-5 ${
              feedback.correct ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'
            }`}
          >
            <p className={`text-lg font-semibold ${feedback.correct ? 'text-emerald-700' : 'text-rose-700'}`}>
              {feedback.correct
                ? t.languageCode === 'ar'
                  ? 'كل الإجابات صحيحة'
                  : 'All answers are correct'
                : t.languageCode === 'ar'
                  ? 'ظهر الشرح تحت الحقول'
                  : 'Explanations are shown under the fields'}
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">{feedback.message}</p>
          </motion.div>
        )}

        <p className="mt-6 text-sm leading-7 text-[#7c918e]">{question.note}</p>
      </div>
    </div>
  )
}

export default QuestionBox
