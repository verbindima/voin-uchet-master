import Link from 'next/link';
import { Shield, FileText, AlertTriangle, CheckCircle, Clock, Download } from 'lucide-react';

const PENALTY_FACTS = [
  { amount: '40 000 – 50 000 ₽', description: 'за каждое нарушение воинского учёта', article: 'КоАП ст. 21.1-21.4' },
  { amount: 'до 500 000 ₽', description: 'суммарно при комплексной проверке', article: 'При 10+ нарушениях' },
  { amount: '5 дней', description: 'срок уведомления военкомата о приёме/увольнении', article: 'ФЗ-53' },
];

const DOCUMENTS = [
  'Форма 18 — карточка учёта организации',
  'Приказ о назначении ответственного',
  'План работы по воинскому учёту',
  'Уведомления в военкомат (приём, увольнение, изменения)',
  'Карточки учёта сотрудников',
];

const STEPS = [
  { icon: CheckCircle, title: 'Пройдите чеклист', desc: 'Ответьте на 10 вопросов за 2 минуты — узнайте свои риски' },
  { icon: FileText, title: 'Получите отчёт', desc: 'Увидите недостающие документы и сумму возможных штрафов' },
  { icon: Download, title: 'Скачайте документы', desc: '5 готовых документов — заполните данные и отправьте в военкомат' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-primary-800">ВоинУчётМастер</span>
          </div>
          <Link
            href="/quiz"
            className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm"
          >
            Проверить бесплатно
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-danger-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-danger-100 text-danger-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <AlertTriangle className="w-4 h-4" />
              Штрафы выросли в 10 раз с октября 2023
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Воинский учёт
              <br />
              <span className="text-primary-600">без кадровика</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
              Проверьте организацию за 2 минуты. Узнайте сумму штрафов и получите
              готовые документы для военкомата — Форма 18, приказ, план работы, уведомления.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25"
                data-testid="hero-cta"
              >
                Пройти чеклист бесплатно
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-primary-300 hover:text-primary-700 transition-colors"
              >
                Как это работает
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4 flex items-center gap-1">
              <Clock className="w-4 h-4" />
              Занимает 2 минуты • Без регистрации • Бесплатно
            </p>
          </div>
        </div>
      </section>

      {/* Penalty Alert */}
      <section className="bg-danger-50 border-y border-danger-100 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">
            Штрафы за нарушения воинского учёта
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {PENALTY_FACTS.map((fact, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-danger-100">
                <p className="text-3xl font-bold text-danger-600 mb-2">{fact.amount}</p>
                <p className="text-gray-700 mb-1">{fact.description}</p>
                <p className="text-sm text-gray-500">{fact.article}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            Как это работает
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-sm font-semibold text-primary-600 mb-2">Шаг {i + 1}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents list */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-4">
            Пакет документов за 1 990 ₽
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Все документы для воинского учёта — заполните данные организации один раз, скачайте готовые PDF
          </p>
          <div className="max-w-2xl mx-auto">
            {DOCUMENTS.map((doc, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-white rounded-lg p-4 mb-3 border border-gray-100 shadow-sm"
              >
                <FileText className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-800">{doc}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-colors"
              data-testid="documents-cta"
            >
              Сначала пройти чеклист бесплатно
            </Link>
          </div>
        </div>
      </section>

      {/* Who needs this */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
            Кому нужен воинский учёт
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
              <h3 className="font-bold text-lg text-gray-900 mb-3">Обязаны вести учёт:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />Все ООО и АО с сотрудниками</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />ИП с наёмными работниками</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />Бюджетные организации</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />НКО с сотрудниками</li>
              </ul>
            </div>
            <div className="bg-danger-50 rounded-xl p-6 border border-danger-100">
              <h3 className="font-bold text-lg text-gray-900 mb-3">Частые ошибки:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-danger-500 mt-0.5 flex-shrink-0" />«У нас мало сотрудников — не надо»</li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-danger-500 mt-0.5 flex-shrink-0" />«Мы ИП — нас не касается»</li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-danger-500 mt-0.5 flex-shrink-0" />«Военкомат к нам не придёт»</li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-danger-500 mt-0.5 flex-shrink-0" />«Достаточно вести 1С»</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Проверьте за 2 минуты
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Узнайте сумму возможных штрафов и какие документы нужно оформить.
            Бесплатно и без регистрации.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 transition-colors shadow-lg"
            data-testid="final-cta"
          >
            Начать проверку
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm">
          <p className="mb-2">
            ВоинУчётМастер — сервис подготовки документов воинского учёта
          </p>
          <p>
            Основано на ФЗ-53 «О воинской обязанности», Постановлении Правительства РФ №719, КоАП РФ ст. 21.1-21.4
          </p>
          <p className="mt-4 text-gray-600">© {new Date().getFullYear()} ВоинУчётМастер</p>
        </div>
      </footer>
    </div>
  );
}
