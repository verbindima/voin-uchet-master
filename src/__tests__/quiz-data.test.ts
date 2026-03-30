import { QUIZ_QUESTIONS, calculateResults, formatCurrency } from '@/lib/quiz-data';

describe('Quiz Data', () => {
  it('should have 10 questions', () => {
    expect(QUIZ_QUESTIONS.length).toBe(10);
  });

  it('every question should have required fields', () => {
    QUIZ_QUESTIONS.forEach(q => {
      expect(q.id).toBeTruthy();
      expect(q.text).toBeTruthy();
      expect(q.penaltyMin).toBeGreaterThan(0);
      expect(q.penaltyMax).toBeGreaterThanOrEqual(q.penaltyMin);
      expect(q.penaltyArticle).toContain('КоАП');
    });
  });
});

describe('calculateResults', () => {
  it('should return critical risk when all answers are No', () => {
    const answers: Record<string, boolean> = {};
    QUIZ_QUESTIONS.forEach(q => { answers[q.id] = false; });
    const result = calculateResults(answers);

    expect(result.riskLevel).toBe('critical');
    expect(result.answeredNo).toBe(10);
    expect(result.answeredYes).toBe(0);
    expect(result.totalPenaltyMin).toBeGreaterThan(0);
    expect(result.totalPenaltyMax).toBeGreaterThanOrEqual(result.totalPenaltyMin);
  });

  it('should return low risk when all answers are Yes', () => {
    const answers: Record<string, boolean> = {};
    QUIZ_QUESTIONS.forEach(q => { answers[q.id] = true; });
    const result = calculateResults(answers);

    expect(result.missingItems.length).toBe(0);
    expect(result.totalPenaltyMin).toBe(0);
    expect(result.totalPenaltyMax).toBe(0);
  });

  it('should list available documents for missing items', () => {
    const answers: Record<string, boolean> = {};
    QUIZ_QUESTIONS.forEach(q => { answers[q.id] = true; });
    answers['form18'] = false;
    answers['order'] = false;

    const result = calculateResults(answers);
    expect(result.availableDocuments).toContain('Форма 18');
    expect(result.availableDocuments).toContain('Приказ об ответственном');
  });

  it('should calculate penalties correctly for partial answers', () => {
    const answers: Record<string, boolean> = {};
    QUIZ_QUESTIONS.forEach(q => { answers[q.id] = true; });
    answers['form18'] = false; // 40000-50000

    const result = calculateResults(answers);
    expect(result.totalPenaltyMin).toBe(40000);
    expect(result.totalPenaltyMax).toBe(50000);
    expect(result.riskLevel).toBe('low');
  });
});

describe('formatCurrency', () => {
  it('should format as Russian rubles', () => {
    const formatted = formatCurrency(40000);
    expect(formatted).toContain('40');
    expect(formatted).toContain('₽');
  });
});
