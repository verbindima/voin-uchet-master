import { validateCompanyData, EMPTY_COMPANY, type CompanyData } from '@/lib/company-form';

describe('validateCompanyData', () => {
  it('should return errors for empty form', () => {
    const errors = validateCompanyData(EMPTY_COMPANY);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors).toContain('Укажите полное наименование организации');
    expect(errors).toContain('Укажите ИНН');
  });

  it('should validate INN format', () => {
    const data: CompanyData = {
      ...EMPTY_COMPANY,
      companyName: 'ООО Тест',
      inn: '123', // invalid
      directorName: 'Иванов И.И.',
      responsibleName: 'Петров П.П.',
      legalAddress: 'г. Москва',
      militaryOffice: 'ВК Москвы',
    };
    const errors = validateCompanyData(data);
    expect(errors).toContain('ИНН должен содержать 10 или 12 цифр');
  });

  it('should return no errors for valid data', () => {
    const data: CompanyData = {
      ...EMPTY_COMPANY,
      companyName: 'ООО "Ромашка"',
      inn: '7707083893',
      directorName: 'Иванов Иван Иванович',
      responsibleName: 'Петров Пётр Петрович',
      legalAddress: 'г. Москва, ул. Ленина, д. 1',
      militaryOffice: 'Военный комиссариат г. Москвы',
    };
    const errors = validateCompanyData(data);
    expect(errors.length).toBe(0);
  });
});
