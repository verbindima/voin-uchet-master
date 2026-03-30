'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { Shield, ArrowLeft, ArrowRight, CheckCircle, XCircle, AlertTriangle, FileText, Download } from 'lucide-react';
import { QUIZ_QUESTIONS, calculateResults, formatCurrency, type QuizResult } from '@/lib/quiz-data';
import clsx from 'clsx';

type Phase = 'quiz' | 'results';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [phase, setPhase] = useState<Phase>('quiz');
  const [result, setResult] = useState<QuizResult | null>(null);

  const question = QUIZ_QUESTIONS[currentQuestion];
  const progress = ((Object.keys(answers).length) / QUIZ_QUESTIONS.length) * 100;
  const isAnswered = question && answers[question.id] !== undefined;

  const handleAnswer = useCallback((answer: boolean) => {
    setAnswers(prev => ({ ...prev, [question.id]: answer }));
    // Auto-advance after short delay
    setTimeout(() => {
      if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      }
    }, 300);
  }, [question, currentQuestion]);

  const handleFinish = useCallback(() => {
    // Fill unanswered as false (worst case)
    const fullAnswers = { ...answers };
    QUIZ_QUESTIONS.forEach(q => {
      if (fullAnswers[q.id] === undefined) fullAnswers[q.id] = false;
    });
    const res = calculateResults(fullAnswers);
    setResult(res);
    setPhase('results');
  }, [answers]);

  if (phase === 'results' && result) {
    return <ResultsView result={result} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <Shield className="w-6 h-6 text-primary-600" />
          <span className="font-bold text-primary-800">Чеклист воинского учёта</span>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>Вопрос {currentQuestion + 1} из {QUIZ_QUESTIONS.length}</span>
            <span>{Math.round(progress)}% выполнено</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          {/* Category badge */}
          <div className="mb-4">
            <span className={clsx(
              'text-xs font-semibold px-3 py-1 rounded-full',
              question.category === 'documents' && 'bg-primary-100 text-primary-700',
              question.category === 'procedures' && 'bg-warning-100 text-warning-600',
              question.category === 'notifications' && 'bg-success-100 text-success-600',
            )}>
              {question.category === 'documents' && 'Документы'}
              {question.category === 'procedures' && 'Процедуры'}
              {question.category === 'notifications' && 'Уведомления'}
            </span>
          </div>

          {/* Question text */}
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
            {question.text}
          </h2>
          <p className="text-gray-600 mb-6">
            {question.description}
          </p>

          {/* Penalty info */}
          <div className="bg-danger-50 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-danger-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-danger-700">
                Штраф за нарушение: {formatCurrency(question.penaltyMin)} – {formatCurrency(question.penaltyMax)}
              </p>
              <p className="text-xs text-danger-600 mt-1">{question.penaltyArticle}</p>
            </div>
          </div>

          {/* Answer buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleAnswer(true)}
              className={clsx(
                'flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-lg transition-all border-2',
                answers[question.id] === true
                  ? 'bg-success-50 border-success-500 text-success-700'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-success-300 hover:bg-success-50'
              )}
              data-testid="answer-yes"
            >
              <CheckCircle className="w-6 h-6" />
              Да
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className={clsx(
                'flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-lg transition-all border-2',
                answers[question.id] === false
                  ? 'bg-danger-50 border-danger-500 text-danger-700'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-danger-300 hover:bg-danger-50'
              )}
              data-testid="answer-no"
            >
              <XCircle className="w-6 h-6" />
              Нет
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
            Назад
          </button>

          {currentQuestion < QUIZ_QUESTIONS.length - 1 ? (
            <button
              onClick={() => setCurrentQuestion(prev => prev + 1)}
              disabled={!isAnswered}
              className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Далее
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700 transition-colors"
              data-testid="finish-quiz"
            >
              Показать результат
            </button>
          )}
        </div>

        {/* Question dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {QUIZ_QUESTIONS.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setCurrentQuestion(i)}
              className={clsx(
                'w-3 h-3 rounded-full transition-all',
                i === currentQuestion && 'bg-primary-600 scale-125',
                i !== currentQuestion && answers[q.id] === true && 'bg-success-500',
                i !== currentQuestion && answers[q.id] === false && 'bg-danger-500',
                i !== currentQuestion && answers[q.id] === undefined && 'bg-gray-300',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultsView({ result }: { result: QuizResult }) {
  const riskColors = {
    low: { bg: 'bg-success-50', border: 'border-success-200', text: 'text-success-700', label: 'Низкий риск' },
    medium: { bg: 'bg-warning-50', border: 'border-warning-200', text: 'text-warning-700', label: 'Средний риск' },
    high: { bg: 'bg-danger-50', border: 'border-danger-200', text: 'text-danger-700', label: 'Высокий риск' },
    critical: { bg: 'bg-danger-50', border: 'border-danger-300', text: 'text-danger-700', label: 'Критический риск' },
  };

  const risk = riskColors[result.riskLevel];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <Shield className="w-6 h-6 text-primary-600" />
          <span className="font-bold text-primary-800">Результат проверки</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Risk level card */}
        <div className={clsx('rounded-2xl p-6 md:p-8 border-2 mb-6', risk.bg, risk.border)}>
          <div className={clsx('text-sm font-semibold mb-2', risk.text)}>{risk.label}</div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Найдено нарушений: {result.answeredNo} из {result.totalQuestions}
          </h1>
          {result.totalPenaltyMax > 0 && (
            <div className="bg-white/80 rounded-xl p-4">
              <p className="text-gray-600 text-sm mb-1">Возможные штрафы при проверке:</p>
              <p className="text-3xl font-bold text-danger-600" data-testid="penalty-amount">
                до {formatCurrency(result.totalPenaltyMax)}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                от {formatCurrency(result.totalPenaltyMin)} до {formatCurrency(result.totalPenaltyMax)}
              </p>
            </div>
          )}
          {result.totalPenaltyMax === 0 && (
            <div className="bg-white/80 rounded-xl p-4">
              <p className="text-xl font-bold text-success-600">
                Отлично! Нарушений не обнаружено
              </p>
            </div>
          )}
        </div>

        {/* Missing items */}
        {result.missingItems.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Что нужно исправить
            </h2>
            <div className="space-y-3">
              {result.missingItems.map(item => (
                <div key={item.id} className="flex items-start gap-3 p-3 bg-danger-50 rounded-lg border border-danger-100">
                  <XCircle className="w-5 h-5 text-danger-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">{item.text.replace('Есть ли у вас ', '').replace('?', '')}</p>
                    <p className="text-sm text-danger-600 mt-1">
                      Штраф: {formatCurrency(item.penaltyMin)} – {formatCurrency(item.penaltyMax)} ({item.penaltyArticle})
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documents CTA */}
        {result.availableDocuments.length > 0 && (
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 md:p-8 text-white">
            <h2 className="text-xl md:text-2xl font-bold mb-4">
              Готовые документы для вашей организации
            </h2>
            <p className="text-primary-100 mb-6">
              Мы подготовим {result.availableDocuments.length} документ(ов) под вашу организацию.
              Заполните данные один раз — скачайте готовые PDF.
            </p>
            <div className="space-y-2 mb-6">
              {result.availableDocuments.map((doc, i) => (
                <div key={i} className="flex items-center gap-2 text-primary-100">
                  <FileText className="w-4 h-4" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 transition-colors"
                data-testid="buy-cta"
              >
                <Download className="w-5 h-5" />
                Получить документы — 1 990 ₽
              </Link>
            </div>
            <p className="text-primary-200 text-sm mt-3">
              Мгновенное скачивание после оплаты • Готовые шаблоны по актуальному законодательству
            </p>
          </div>
        )}

        {/* Share results */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← Вернуться на главную
          </Link>
        </div>
      </div>
    </div>
  );
}
