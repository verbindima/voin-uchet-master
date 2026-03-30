import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { CompanyData } from './company-form';

// Register a font that supports Cyrillic
// Using system-available approach — works in browser
const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 11,
    fontFamily: 'Helvetica',
    lineHeight: 1.5,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
  },
  text: {
    fontSize: 11,
    marginBottom: 5,
  },
  textBold: {
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  label: {
    width: '40%',
    fontSize: 11,
  },
  value: {
    width: '60%',
    fontSize: 11,
    fontWeight: 'bold',
  },
  signatureBlock: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  signatureLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    width: 200,
    marginTop: 30,
  },
  stamp: {
    textAlign: 'center',
    fontSize: 10,
    color: '#666',
    marginTop: 5,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: 4,
  },
  tableCell: {
    flex: 1,
    fontSize: 10,
    paddingHorizontal: 4,
  },
  tableCellHeader: {
    flex: 1,
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 4,
  },
  rightAlign: {
    textAlign: 'right',
  },
  centerAlign: {
    textAlign: 'center',
  },
  indent: {
    marginLeft: 20,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginVertical: 10,
  },
});

function formatDate(dateStr: string): string {
  if (!dateStr) return '«___» ___________ 2026 г.';
  const d = new Date(dateStr);
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} г.`;
}

// ====================
// 1. Форма 18 — Карточка учёта организации
// ====================
export function Form18Document({ data }: { data: CompanyData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>КАРТОЧКА{'\n'}учёта организации</Text>
        <Text style={styles.subtitle}>(Форма 18)</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Наименование организации:</Text>
          <Text style={styles.value}>{data.companyName}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>ИНН/КПП:</Text>
          <Text style={styles.value}>{data.inn}{data.kpp ? `/${data.kpp}` : ''}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>ОГРН:</Text>
          <Text style={styles.value}>{data.ogrn || '—'}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Юридический адрес:</Text>
          <Text style={styles.value}>{data.legalAddress}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Фактический адрес:</Text>
          <Text style={styles.value}>{data.actualAddress || data.legalAddress}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Телефон:</Text>
          <Text style={styles.value}>{data.phone || '—'}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{data.email || '—'}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.header}>Руководитель организации</Text>
        <View style={styles.row}>
          <Text style={styles.label}>ФИО:</Text>
          <Text style={styles.value}>{data.directorName}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Должность:</Text>
          <Text style={styles.value}>{data.directorPosition}</Text>
        </View>

        <Text style={styles.header}>Ответственный за ВУ</Text>
        <View style={styles.row}>
          <Text style={styles.label}>ФИО:</Text>
          <Text style={styles.value}>{data.responsibleName}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Должность:</Text>
          <Text style={styles.value}>{data.responsiblePosition || '—'}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.header}>Сведения о работающих</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Всего работающих:</Text>
          <Text style={styles.value}>{data.totalEmployees}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Из них мужчин:</Text>
          <Text style={styles.value}>{data.maleEmployees}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Пребывающих в запасе:</Text>
          <Text style={styles.value}>{data.reservists}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Призывников:</Text>
          <Text style={styles.value}>{data.conscripts}</Text>
        </View>

        <View style={styles.signatureBlock}>
          <View>
            <Text style={styles.text}>{data.directorPosition}</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.stamp}>(подпись)    {data.directorName}</Text>
          </View>
        </View>

        <Text style={[styles.text, { marginTop: 20 }]}>М.П.</Text>
        <Text style={styles.text}>Дата: {formatDate(data.orderDate)}</Text>
      </Page>
    </Document>
  );
}

// ====================
// 2. Приказ о назначении ответственного
// ====================
export function OrderDocument({ data }: { data: CompanyData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={[styles.text, styles.rightAlign]}>
          {data.companyShort || data.companyName}
        </Text>

        <Text style={[styles.title, { marginTop: 30 }]}>
          ПРИКАЗ
        </Text>
        <Text style={styles.subtitle}>
          о назначении ответственного за ведение воинского учёта
        </Text>

        <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 20 }]}>
          <Text style={styles.text}>от {formatDate(data.orderDate)}</Text>
          <Text style={styles.text}>No {data.orderNumber}</Text>
        </View>

        <Text style={styles.text}>
          В соответствии с Федеральным законом от 28.03.1998 No 53-ФЗ
          «О воинской обязанности и военной службе», Постановлением
          Правительства Российской Федерации от 27.11.2006 No 719
          «Об утверждении Положения о воинском учёте»
        </Text>

        <Text style={[styles.header, { marginTop: 15 }]}>ПРИКАЗЫВАЮ:</Text>

        <Text style={[styles.text, styles.indent]}>
          1. Назначить {data.responsibleName}
          {data.responsiblePosition ? `, ${data.responsiblePosition},` : ''}
          {' '}ответственным за ведение воинского учёта в {data.companyShort || data.companyName}.
        </Text>

        <Text style={[styles.text, styles.indent]}>
          2. При временном убытии {data.responsibleName} временное исполнение
          обязанностей по ведению воинского учёта возложить на _______________.
        </Text>

        <Text style={[styles.text, styles.indent]}>
          3. Контроль за исполнением настоящего приказа оставляю за собой.
        </Text>

        <View style={styles.signatureBlock}>
          <View>
            <Text style={styles.text}>{data.directorPosition}</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.stamp}>(подпись)    {data.directorName}</Text>
          </View>
        </View>

        <Text style={[styles.text, { marginTop: 30 }]}>
          С приказом ознакомлен(а):
        </Text>
        <View style={styles.signatureLine} />
        <Text style={styles.stamp}>{data.responsibleName}</Text>
      </Page>
    </Document>
  );
}

// ====================
// 3. План работы по воинскому учёту
// ====================
export function WorkPlanDocument({ data }: { data: CompanyData }) {
  const year = new Date().getFullYear();
  const planItems = [
    { month: 'Январь', task: 'Сверка данных воинского учёта с военным комиссариатом' },
    { month: 'Февраль', task: 'Подготовка и уточнение плана работы на текущий год' },
    { month: 'Март', task: 'Проверка наличия и подлинности документов воинского учёта' },
    { month: 'Апрель', task: 'Обновление карточек учёта (Ф-10) сотрудников' },
    { month: 'Май', task: 'Направление сведений об изменениях в учётных данных' },
    { month: 'Июнь', task: 'Сверка учётных данных с личными карточками сотрудников' },
    { month: 'Июль', task: 'Оповещение работников о вызовах в военкомат' },
    { month: 'Август', task: 'Направление в военкомат списков граждан мужского пола 15-16 лет' },
    { month: 'Сентябрь', task: 'Проверка полноты и достоверности учётных данных' },
    { month: 'Октябрь', task: 'Сверка данных воинского учёта с военным комиссариатом' },
    { month: 'Ноябрь', task: 'Подготовка списков граждан, подлежащих постановке на ВУ' },
    { month: 'Декабрь', task: 'Подготовка отчётности и плана на следующий год' },
  ];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 20 }]}>
          <View>
            <Text style={styles.text}>СОГЛАСОВАНО</Text>
            <Text style={styles.text}>Военный комиссар</Text>
            <Text style={styles.text}>{data.militaryOffice}</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.stamp}>{data.militaryOfficeName || '(ФИО)'}</Text>
          </View>
          <View>
            <Text style={styles.text}>УТВЕРЖДАЮ</Text>
            <Text style={styles.text}>{data.directorPosition}</Text>
            <Text style={styles.text}>{data.companyShort || data.companyName}</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.stamp}>{data.directorName}</Text>
          </View>
        </View>

        <Text style={styles.title}>
          ПЛАН{'\n'}работы по ведению воинского учёта и бронированию граждан,
          {'\n'}пребывающих в запасе, на {year} год
        </Text>

        {/* Table header */}
        <View style={[styles.tableRow, { backgroundColor: '#f0f0f0' }]}>
          <Text style={[styles.tableCellHeader, { flex: 0.5 }]}>No</Text>
          <Text style={[styles.tableCellHeader, { flex: 1 }]}>Месяц</Text>
          <Text style={[styles.tableCellHeader, { flex: 3 }]}>Наименование мероприятия</Text>
          <Text style={[styles.tableCellHeader, { flex: 1 }]}>Ответственный</Text>
        </View>

        {planItems.map((item, i) => (
          <View key={i} style={styles.tableRow}>
            <Text style={[styles.tableCell, { flex: 0.5 }]}>{i + 1}</Text>
            <Text style={[styles.tableCell, { flex: 1 }]}>{item.month}</Text>
            <Text style={[styles.tableCell, { flex: 3 }]}>{item.task}</Text>
            <Text style={[styles.tableCell, { flex: 1 }]}>
              {data.responsibleName.split(' ')[0] || '—'}
            </Text>
          </View>
        ))}

        <View style={[styles.row, { marginTop: 30 }]}>
          <Text style={styles.text}>
            Ответственный за ВУ: {data.responsibleName}
          </Text>
        </View>
      </Page>
    </Document>
  );
}

// ====================
// 4. Уведомление о приёме на работу
// ====================
export function HireNotificationDocument({ data }: { data: CompanyData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.row, { justifyContent: 'space-between' }]}>
          <View style={{ width: '45%' }}>
            <Text style={styles.text}>{data.companyShort || data.companyName}</Text>
            <Text style={styles.text}>ИНН: {data.inn}</Text>
            <Text style={styles.text}>{data.legalAddress}</Text>
            <Text style={styles.text}>Тел: {data.phone || '___________'}</Text>
          </View>
          <View style={{ width: '45%' }}>
            <Text style={styles.text}>Военному комиссару</Text>
            <Text style={styles.text}>{data.militaryOffice}</Text>
            <Text style={styles.text}>{data.militaryOfficeName || '___________________'}</Text>
          </View>
        </View>

        <Text style={[styles.title, { marginTop: 30 }]}>
          УВЕДОМЛЕНИЕ{'\n'}о приёме на работу гражданина,{'\n'}подлежащего воинскому учёту
        </Text>

        <Text style={styles.text}>
          В соответствии с пп. «а» п. 32 Положения о воинском учёте,
          утверждённого Постановлением Правительства РФ от 27.11.2006 No 719,
          сообщаем, что гражданин:
        </Text>

        <View style={[styles.row, { marginTop: 10 }]}>
          <Text style={styles.label}>ФИО:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Дата рождения:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Воинское звание:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>ВУС:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Адрес м/ж:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>

        <Text style={[styles.text, { marginTop: 15 }]}>
          принят на работу в {data.companyShort || data.companyName}
        </Text>
        <View style={styles.row}>
          <Text style={styles.label}>на должность:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>приказ от:</Text>
          <Text style={styles.value}>_______________ No _______________</Text>
        </View>

        <View style={[styles.signatureBlock, { marginTop: 40 }]}>
          <View>
            <Text style={styles.text}>{data.directorPosition}</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.stamp}>{data.directorName}</Text>
          </View>
        </View>
        <Text style={[styles.text, { marginTop: 10 }]}>Дата: ________________</Text>
        <Text style={styles.text}>М.П.</Text>
      </Page>
    </Document>
  );
}

// ====================
// 5. Уведомление об увольнении
// ====================
export function FireNotificationDocument({ data }: { data: CompanyData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.row, { justifyContent: 'space-between' }]}>
          <View style={{ width: '45%' }}>
            <Text style={styles.text}>{data.companyShort || data.companyName}</Text>
            <Text style={styles.text}>ИНН: {data.inn}</Text>
            <Text style={styles.text}>{data.legalAddress}</Text>
            <Text style={styles.text}>Тел: {data.phone || '___________'}</Text>
          </View>
          <View style={{ width: '45%' }}>
            <Text style={styles.text}>Военному комиссару</Text>
            <Text style={styles.text}>{data.militaryOffice}</Text>
            <Text style={styles.text}>{data.militaryOfficeName || '___________________'}</Text>
          </View>
        </View>

        <Text style={[styles.title, { marginTop: 30 }]}>
          УВЕДОМЛЕНИЕ{'\n'}об увольнении гражданина,{'\n'}подлежащего воинскому учёту
        </Text>

        <Text style={styles.text}>
          В соответствии с пп. «а» п. 32 Положения о воинском учёте,
          утверждённого Постановлением Правительства РФ от 27.11.2006 No 719,
          сообщаем, что гражданин:
        </Text>

        <View style={[styles.row, { marginTop: 10 }]}>
          <Text style={styles.label}>ФИО:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Дата рождения:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Воинское звание:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>ВУС:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Адрес м/ж:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>

        <Text style={[styles.text, { marginTop: 15 }]}>
          уволен из {data.companyShort || data.companyName}
        </Text>
        <View style={styles.row}>
          <Text style={styles.label}>с должности:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>приказ от:</Text>
          <Text style={styles.value}>_______________ No _______________</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>основание:</Text>
          <Text style={styles.value}>_________________________________</Text>
        </View>

        <View style={[styles.signatureBlock, { marginTop: 40 }]}>
          <View>
            <Text style={styles.text}>{data.directorPosition}</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.stamp}>{data.directorName}</Text>
          </View>
        </View>
        <Text style={[styles.text, { marginTop: 10 }]}>Дата: ________________</Text>
        <Text style={styles.text}>М.П.</Text>
      </Page>
    </Document>
  );
}

export const PDF_DOCUMENTS = [
  { id: 'form18', name: 'Форма 18 — Карточка учёта организации', Component: Form18Document },
  { id: 'order', name: 'Приказ о назначении ответственного', Component: OrderDocument },
  { id: 'workplan', name: 'План работы по воинскому учёту', Component: WorkPlanDocument },
  { id: 'hire_notification', name: 'Уведомление о приёме на работу', Component: HireNotificationDocument },
  { id: 'fire_notification', name: 'Уведомление об увольнении', Component: FireNotificationDocument },
] as const;
