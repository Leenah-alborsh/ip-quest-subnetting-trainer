import { useEffect, useRef, useState } from 'react'
import QuestionBox from './QuestionBox'
import { generatePracticeQuestion } from '../utils/subnetUtils'

const QUESTION_LOADING_DELAY = 650

function buildInitialAnswers(question) {
  return question.segments.reduce(
    (accumulator, segment) => ({
      ...accumulator,
      [segment.id]: {
        networkId: '',
        unused: '',
      },
    }),
    { total: '' },
  )
}

function buildSegmentExplanation(segment, question, index, t) {
  if (t.languageCode === 'ar') {
    if (index === 0) {
      return `هذا القسم يحتاج ${segment.hosts} جهازًا، لذلك نختار أقرب block size مناسب وهو ${segment.blockSize} عنوانًا، أي /${segment.prefix}. وبما أنه أول قسم، يبدأ من ${question.baseNetwork}.`
    }

    const previousSegment = question.segments[index - 1]
    return `هذا القسم يحتاج ${segment.hosts} جهازًا، لذلك نستخدم block size = ${segment.blockSize} مع /${segment.prefix}. ولأن التوزيع يجب أن يكون متتابعًا، يبدأ مباشرة بعد Broadcast القسم ${previousSegment.name} وهو ${previousSegment.broadcast}.`
  }

  if (index === 0) {
    return `This segment needs ${segment.hosts} hosts, so the nearest fitting block size is ${segment.blockSize} addresses, which means /${segment.prefix}. Since it is the first segment, it starts at ${question.baseNetwork}.`
  }

  const previousSegment = question.segments[index - 1]
  return `This segment needs ${segment.hosts} hosts, so it uses block size ${segment.blockSize} with /${segment.prefix}. Because the allocation must stay contiguous, it starts right after segment ${previousSegment.name}'s broadcast ${previousSegment.broadcast}.`
}

function buildUnusedExplanation(segment, t) {
  const usableHosts = segment.blockSize - 2

  if (t.languageCode === 'ar') {
    return `هذا الـ subnet يوفر ${usableHosts} عنوانًا usable، بينما القسم يحتاج ${segment.hosts} فقط. إذًا العناوين غير المستخدمة = ${usableHosts} - ${segment.hosts} = ${segment.unusedAddresses}.`
  }

  return `This subnet provides ${usableHosts} usable addresses, while the segment needs only ${segment.hosts}. So unused addresses = ${usableHosts} - ${segment.hosts} = ${segment.unusedAddresses}.`
}

function buildTotalExplanation(question, t) {
  const segmentSum = question.segments.reduce((sum, segment) => sum + segment.unusedAddresses, 0)

  if (t.languageCode === 'ar') {
    return `نجمع ${segmentSum} عنوانًا غير مستخدم داخل الأقسام نفسها، ثم نضيف ${question.trailingUnused} عنوانًا غير مخصص بعد آخر قسم، فيكون المجموع النهائي ${question.totalUnused}.`
  }

  return `We add ${segmentSum} unused addresses inside the allocated segments, then add ${question.trailingUnused} unallocated addresses after the last segment, giving a final total of ${question.totalUnused}.`
}

function Practice({ t }) {
  const [question, setQuestion] = useState(() => generatePracticeQuestion(t))
  const [answers, setAnswers] = useState(() => buildInitialAnswers(question))
  const [feedback, setFeedback] = useState(null)
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false)
  const questionTimerRef = useRef(null)

  useEffect(() => {
    const nextQuestion = generatePracticeQuestion(t)
    setQuestion(nextQuestion)
    setAnswers(buildInitialAnswers(nextQuestion))
    setFeedback(null)
    setIsLoadingQuestion(false)
  }, [t.languageCode])

  useEffect(() => {
    return () => {
      if (questionTimerRef.current) {
        window.clearTimeout(questionTimerRef.current)
      }
    }
  }, [])

  function handleAnswerChange(target, field, value) {
    setAnswers((current) => {
      if (target === 'total') {
        return {
          ...current,
          total: value,
        }
      }

      return {
        ...current,
        [target]: {
          ...current[target],
          [field]: value,
        },
      }
    })
  }

  function handleNext() {
    setIsLoadingQuestion(true)
    setFeedback(null)

    if (questionTimerRef.current) {
      window.clearTimeout(questionTimerRef.current)
    }

    questionTimerRef.current = window.setTimeout(() => {
      const nextQuestion = generatePracticeQuestion(t)
      setQuestion(nextQuestion)
      setAnswers(buildInitialAnswers(nextQuestion))
      setFeedback(null)
      setIsLoadingQuestion(false)
    }, QUESTION_LOADING_DELAY)
  }

  function handleSubmit() {
    const segmentFeedback = {}
    let hasErrors = false

    question.segments.forEach((segment, index) => {
      const currentAnswer = answers[segment.id]
      const networkId = currentAnswer.networkId.trim()
      const unused = Number(currentAnswer.unused)
      const networkCorrect = networkId === segment.networkId
      const unusedCorrect = unused === segment.unusedAddresses

      if (!networkCorrect || !unusedCorrect) {
        hasErrors = true
      }

      segmentFeedback[segment.id] = {
        networkId: {
          correct: networkCorrect,
          answer: segment.networkId,
          explanation: buildSegmentExplanation(segment, question, index, t),
        },
        unused: {
          correct: unusedCorrect,
          answer: segment.unusedAddresses,
          explanation: buildUnusedExplanation(segment, t),
        },
      }
    })

    const totalCorrect = Number(answers.total) === question.totalUnused
    if (!totalCorrect) {
      hasErrors = true
    }

    setFeedback({
      correct: !hasErrors,
      message:
        !hasErrors
          ? t.languageCode === 'ar'
            ? 'ممتاز. كل الحقول صحيحة، والشرح ظاهر تحت كل إجابة حتى يوضح الفكرة.'
            : 'Excellent. Every field is correct, and the explanation under each answer shows the reasoning.'
          : t.languageCode === 'ar'
            ? 'ستجد تحت كل حقل الإجابة الصحيحة مع شرح مختصر يوضح لماذا هي هذه القيمة.'
            : 'Under each field you will find the correct answer with a short explanation of why it is correct.',
      segments: segmentFeedback,
      total: {
        correct: totalCorrect,
        answer: question.totalUnused,
        explanation: buildTotalExplanation(question, t),
      },
    })
  }

  return (
    <section className="space-y-6">
      <QuestionBox
        question={question}
        answers={answers}
        onAnswerChange={handleAnswerChange}
        onSubmit={handleSubmit}
        onNext={handleNext}
        feedback={feedback}
        isLoading={isLoadingQuestion}
        t={t}
      />
    </section>
  )
}

export default Practice
