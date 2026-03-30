// Данные воинского учёта — основа чеклиста и расчёта штрафов
// Источники: ФЗ-53, КоАП РФ ст.21.1-21.4, Постановление Правительства РФ №719

export interface QuizQuestion {
  id: string;
  text: string;
  description: string;
  required: boolean; // true = обязательный документ/действие
  category: 'documents' | 'procedures' | 'notifications';
  penaltyArticle: string;
  penaltyMin: number; // руб
  penaltyMax: number; // руб
  documentName?: string; // название документа который генерируем
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'form18',
    text: 'Есть ли у вас заполненная карточка учёта организации (Форма 18)?',
    description: 'Форма 18 — основной документ, который подаётся в военкомат при постановке организации на воинский учёт.',
    required: true,
    category: 'documents',
    penaltyArticle: 'КоАП РФ ст. 21.1',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'Форма 18',
  },
  {
    id: 'order',
    text: 'Издан ли приказ о назначении ответственного за воинский учёт?',
    description: 'Приказ руководителя о назначении работника, ответственного за ведение воинского учёта.',
    required: true,
    category: 'documents',
    penaltyArticle: 'КоАП РФ ст. 21.1',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'Приказ об ответственном',
  },
  {
    id: 'workplan',
    text: 'Составлен ли план работы по воинскому учёту на текущий год?',
    description: 'Ежегодный план работы по ведению воинского учёта и бронированию граждан, согласованный с военкоматом.',
    required: true,
    category: 'documents',
    penaltyArticle: 'КоАП РФ ст. 21.1',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'План работы',
  },
  {
    id: 'cards',
    text: 'Ведёте ли вы карточки учёта (Форма 10) на всех военнообязанных сотрудников?',
    description: 'Карточки гражданина, подлежащего воинскому учёту — заводятся на каждого военнообязанного.',
    required: true,
    category: 'documents',
    penaltyArticle: 'КоАП РФ ст. 21.4',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'Карточка Ф-10',
  },
  {
    id: 'notify_hire',
    text: 'Уведомляете ли вы военкомат о приёме военнообязанных сотрудников?',
    description: 'Организация обязана в 5-дневный срок уведомить военкомат о приёме на работу гражданина, подлежащего воинскому учёту.',
    required: true,
    category: 'notifications',
    penaltyArticle: 'КоАП РФ ст. 21.4',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'Уведомление о приёме',
  },
  {
    id: 'notify_fire',
    text: 'Уведомляете ли вы военкомат об увольнении военнообязанных?',
    description: 'Аналогично приёму — уведомление об увольнении в 5-дневный срок.',
    required: true,
    category: 'notifications',
    penaltyArticle: 'КоАП РФ ст. 21.4',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'Уведомление об увольнении',
  },
  {
    id: 'notify_changes',
    text: 'Уведомляете ли вы военкомат об изменениях данных сотрудников (семейное положение, образование, адрес)?',
    description: 'При изменении семейного положения, образования, должности, места жительства — уведомить военкомат в 5-дневный срок.',
    required: true,
    category: 'notifications',
    penaltyArticle: 'КоАП РФ ст. 21.4',
    penaltyMin: 40000,
    penaltyMax: 50000,
    documentName: 'Уведомление об изменениях',
  },
  {
    id: 'annual_report',
    text: 'Сдаёте ли вы ежегодную отчётность в военкомат до 31 декабря?',
    description: 'Списки граждан мужского пола, подлежащих первоначальной постановке на воинский учёт в следующем году.',
    required: true,
    category: 'procedures',
    penaltyArticle: 'КоАП РФ ст. 21.1',
    penaltyMin: 40000,
    penaltyMax: 50000,
  },
  {
    id: 'check_documents',
    text: 'Проверяете ли вы наличие военного билета при приёме на работу?',
    description: 'Работодатель обязан проверять наличие документов воинского учёта у принимаемых на работу.',
    required: true,
    category: 'procedures',
    penaltyArticle: 'КоАП РФ ст. 21.4',
    penaltyMin: 40000,
    penaltyMax: 50000,
  },
  {
    id: 'reconciliation',
    text: 'Проводите ли вы сверку данных воинского учёта с военкоматом?',
    description: 'Ежегодная сверка сведений о воинском учёте с данными военного комиссариата.',
    required: true,
    category: 'procedures',
    penaltyArticle: 'КоАП РФ ст. 21.1',
    penaltyMin: 40000,
    penaltyMax: 50000,
  },
];

export interface QuizResult {
  totalQuestions: number;
  answeredYes: number;
  answeredNo: number;
  missingItems: QuizQuestion[];
  totalPenaltyMin: number;
  totalPenaltyMax: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  availableDocuments: string[];
}

export function calculateResults(answers: Record<string, boolean>): QuizResult {
  const missingItems = QUIZ_QUESTIONS.filter(q => answers[q.id] === false);
  const answeredYes = QUIZ_QUESTIONS.filter(q => answers[q.id] === true).length;

  const totalPenaltyMin = missingItems.reduce((sum, q) => sum + q.penaltyMin, 0);
  const totalPenaltyMax = missingItems.reduce((sum, q) => sum + q.penaltyMax, 0);

  const missingCount = missingItems.length;
  let riskLevel: QuizResult['riskLevel'] = 'low';
  if (missingCount >= 7) riskLevel = 'critical';
  else if (missingCount >= 4) riskLevel = 'high';
  else if (missingCount >= 2) riskLevel = 'medium';
  else if (missingCount >= 1) riskLevel = 'low';

  const availableDocuments = missingItems
    .filter(q => q.documentName)
    .map(q => q.documentName!);

  return {
    totalQuestions: QUIZ_QUESTIONS.length,
    answeredYes,
    answeredNo: missingCount,
    missingItems,
    totalPenaltyMin,
    totalPenaltyMax,
    riskLevel,
    availableDocuments,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(amount);
}
