import { useEffect, useState } from 'react';
import Header from './components/Header';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FaqSection from './components/FaqSection';
import ProductRelatedGuides from './components/ProductRelatedGuides';
import AiScoreHero from './components/aiscore/AiScoreHero';
import AiScoreQuiz from './components/aiscore/AiScoreQuiz';
import AiScoreResults from './components/aiscore/AiScoreResults';
import { AI_SCORE_FAQ } from './constants/faq';
import type { ConsultLang } from './constants/consult-languages';
import { useLang } from './i18n/useLang';
import { computeAiScore, type AiScoreAnswers } from './utils/ai-score';
import type { Lang } from './i18n/types';
import MarketingAnalytics from './components/MarketingAnalytics';

const AI_SCORE_META = {
  titleKey: 'aiscore.metaTitle',
  descriptionKey: 'aiscore.metaDescription',
} as const;

type Phase = 'intro' | 'quiz' | 'results';

function defaultAssessmentLang(pageLang: Lang): ConsultLang {
  return pageLang === 'el' ? 'el' : 'en';
}

export default function AiScoreApp() {
  const [lang, setLang] = useLang(AI_SCORE_META);
  const [assessmentLang, setAssessmentLang] = useState<ConsultLang>(() =>
    defaultAssessmentLang(lang),
  );
  const [phase, setPhase] = useState<Phase>('intro');
  const [answers, setAnswers] = useState<AiScoreAnswers>({});

  const result = computeAiScore(answers);

  useEffect(() => {
    setAssessmentLang(defaultAssessmentLang(lang));
  }, [lang]);

  function handleStart() {
    setPhase('quiz');
    requestAnimationFrame(() => {
      document.getElementById('ai-score-quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function handleComplete(nextAnswers: AiScoreAnswers) {
    setAnswers(nextAnswers);
    setPhase('results');
    requestAnimationFrame(() => {
      document.getElementById('ai-score-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function handleRetake() {
    setAnswers({});
    setPhase('quiz');
    requestAnimationFrame(() => {
      document.getElementById('ai-score-quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  return (
    <>
      <Header lang={lang} onLangChange={setLang} />
      <AiScoreHero lang={lang} onStart={handleStart} />
      <main>
        {phase === 'quiz' ? (
          <AiScoreQuiz
            assessmentLang={assessmentLang}
            onAssessmentLangChange={setAssessmentLang}
            answers={answers}
            onAnswersChange={setAnswers}
            onComplete={handleComplete}
          />
        ) : null}

        {phase === 'results' && result ? (
          <AiScoreResults
            assessmentLang={assessmentLang}
            result={result}
            onRetake={handleRetake}
          />
        ) : null}

        <ProductRelatedGuides lang={lang} productAppId="ai-score" />
        <FaqSection
          lang={lang}
          titleKey="aiscore.faq.title"
          subtitleKey="aiscore.faq.subtitle"
          items={AI_SCORE_FAQ}
        />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <MarketingAnalytics />
    </>
  );
}
