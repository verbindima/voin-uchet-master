export interface CompanyData {
  // Организация
  companyName: string;        // Полное наименование
  companyShort: string;       // Краткое наименование
  inn: string;
  ogrn: string;
  kpp: string;
  legalAddress: string;       // Юридический адрес
  actualAddress: string;      // Фактический адрес
  phone: string;
  email: string;

  // Руководитель
  directorName: string;       // ФИО руководителя
  directorPosition: string;   // Должность

  // Ответственный за ВУ
  responsibleName: string;    // ФИО ответственного
  responsiblePosition: string; // Должность

  // Сотрудники
  totalEmployees: number;     // Всего сотрудников
  maleEmployees: number;      // Мужчин
  reservists: number;         // Пребывающих в запасе
  conscripts: number;         // Призывников

  // Военкомат
  militaryOffice: string;     // Наименование военкомата
  militaryOfficeName: string; // ФИО военкома (для уведомлений)

  // Дата
  orderDate: string;          // Дата приказа
  orderNumber: string;        // Номер приказа
}

export const EMPTY_COMPANY: CompanyData = {
  companyName: '',
  companyShort: '',
  inn: '',
  ogrn: '',
  kpp: '',
  legalAddress: '',
  actualAddress: '',
  phone: '',
  email: '',
  directorName: '',
  directorPosition: 'Генеральный директор',
  responsibleName: '',
  responsiblePosition: '',
  totalEmployees: 0,
  maleEmployees: 0,
  reservists: 0,
  conscripts: 0,
  militaryOffice: '',
  militaryOfficeName: '',
  orderDate: new Date().toISOString().split('T')[0],
  orderNumber: '1',
};

export function validateCompanyData(data: CompanyData): string[] {
  const errors: string[] = [];

  if (!data.companyName.trim()) errors.push('Укажите полное наименование организации');
  if (!data.inn.trim()) errors.push('Укажите ИНН');
  if (data.inn.trim() && !/^\d{10,12}$/.test(data.inn.trim())) errors.push('ИНН должен содержать 10 или 12 цифр');
  if (!data.directorName.trim()) errors.push('Укажите ФИО руководителя');
  if (!data.responsibleName.trim()) errors.push('Укажите ФИО ответственного за ВУ');
  if (!data.legalAddress.trim()) errors.push('Укажите юридический адрес');
  if (!data.militaryOffice.trim()) errors.push('Укажите наименование военкомата');

  return errors;
}
