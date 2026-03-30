'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, ArrowLeft, CreditCard, Lock, FileText, AlertCircle } from 'lucide-react';
import { EMPTY_COMPANY, validateCompanyData, type CompanyData } from '@/lib/company-form';

export default function CheckoutPage() {
  const [formData, setFormData] = useState<CompanyData>(EMPTY_COMPANY);
  const [errors, setErrors] = useState<string[]>([]);
  const [step, setStep] = useState<'form' | 'payment'>('form');

  const handleChange = (field: keyof CompanyData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const validationErrors = validateCompanyData(formData);
    setErrors(validationErrors);
    if (validationErrors.length === 0) {
      // Save data to localStorage for PDF generation
      localStorage.setItem('companyData', JSON.stringify(formData));
      setStep('payment');
    }
  };

  const handlePay = () => {
    // TODO: integrate LemonSqueezy / ЮKassa
    // For now, redirect to download page
    localStorage.setItem('paymentStatus', 'paid');
    window.location.href = '/download';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/quiz" className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <Shield className="w-6 h-6 text-primary-600" />
          <span className="font-bold text-primary-800">
            {step === 'form' ? 'Данные организации' : 'Оплата'}
          </span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {step === 'form' ? (
          <CompanyForm
            data={formData}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        ) : (
          <PaymentView onPay={handlePay} />
        )}
      </div>
    </div>
  );
}

function CompanyForm({
  data,
  errors,
  onChange,
  onSubmit,
}: {
  data: CompanyData;
  errors: string[];
  onChange: (field: keyof CompanyData, value: string | number) => void;
  onSubmit: () => void;
}) {
  return (
    <>
      <div className="bg-primary-50 rounded-xl p-4 mb-6 flex items-start gap-3 border border-primary-100">
        <FileText className="w-5 h-5 text-primary-600 mt-0.5" />
        <div>
          <p className="font-medium text-primary-800">Заполните данные один раз</p>
          <p className="text-sm text-primary-600">Мы автоматически подставим их во все 5 документов</p>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="bg-danger-50 rounded-xl p-4 mb-6 border border-danger-200">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-danger-600" />
            <span className="font-medium text-danger-700">Исправьте ошибки:</span>
          </div>
          <ul className="list-disc list-inside text-sm text-danger-600 space-y-1">
            {errors.map((err, i) => <li key={i}>{err}</li>)}
          </ul>
        </div>
      )}

      <div className="space-y-6">
        {/* Организация */}
        <FormSection title="Организация">
          <FormField label="Полное наименование *" value={data.companyName} onChange={v => onChange('companyName', v)} placeholder="ООО «Ромашка»" />
          <FormField label="Краткое наименование" value={data.companyShort} onChange={v => onChange('companyShort', v)} placeholder="ООО «Ромашка»" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="ИНН *" value={data.inn} onChange={v => onChange('inn', v)} placeholder="7707083893" />
            <FormField label="ОГРН" value={data.ogrn} onChange={v => onChange('ogrn', v)} placeholder="1027700132195" />
            <FormField label="КПП" value={data.kpp} onChange={v => onChange('kpp', v)} placeholder="770701001" />
          </div>
          <FormField label="Юридический адрес *" value={data.legalAddress} onChange={v => onChange('legalAddress', v)} placeholder="г. Москва, ул. Ленина, д. 1" />
          <FormField label="Фактический адрес" value={data.actualAddress} onChange={v => onChange('actualAddress', v)} placeholder="Если отличается от юридического" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Телефон" value={data.phone} onChange={v => onChange('phone', v)} placeholder="+7 (495) 123-45-67" />
            <FormField label="Email" value={data.email} onChange={v => onChange('email', v)} placeholder="info@company.ru" />
          </div>
        </FormSection>

        {/* Руководитель */}
        <FormSection title="Руководитель">
          <FormField label="ФИО руководителя *" value={data.directorName} onChange={v => onChange('directorName', v)} placeholder="Иванов Иван Иванович" />
          <FormField label="Должность" value={data.directorPosition} onChange={v => onChange('directorPosition', v)} placeholder="Генеральный директор" />
        </FormSection>

        {/* Ответственный за ВУ */}
        <FormSection title="Ответственный за воинский учёт">
          <FormField label="ФИО ответственного *" value={data.responsibleName} onChange={v => onChange('responsibleName', v)} placeholder="Петров Пётр Петрович" />
          <FormField label="Должность" value={data.responsiblePosition} onChange={v => onChange('responsiblePosition', v)} placeholder="Начальник отдела кадров" />
        </FormSection>

        {/* Сотрудники */}
        <FormSection title="Сотрудники">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <FormField label="Всего" value={String(data.totalEmployees)} onChange={v => onChange('totalEmployees', parseInt(v) || 0)} placeholder="0" type="number" />
            <FormField label="Мужчин" value={String(data.maleEmployees)} onChange={v => onChange('maleEmployees', parseInt(v) || 0)} placeholder="0" type="number" />
            <FormField label="В запасе" value={String(data.reservists)} onChange={v => onChange('reservists', parseInt(v) || 0)} placeholder="0" type="number" />
            <FormField label="Призывников" value={String(data.conscripts)} onChange={v => onChange('conscripts', parseInt(v) || 0)} placeholder="0" type="number" />
          </div>
        </FormSection>

        {/* Военкомат */}
        <FormSection title="Военкомат">
          <FormField label="Наименование военкомата *" value={data.militaryOffice} onChange={v => onChange('militaryOffice', v)} placeholder="Военный комиссариат г. Москвы" />
          <FormField label="ФИО военного комиссара" value={data.militaryOfficeName} onChange={v => onChange('militaryOfficeName', v)} placeholder="Для уведомлений (если знаете)" />
        </FormSection>

        {/* Приказ */}
        <FormSection title="Приказ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Номер приказа" value={data.orderNumber} onChange={v => onChange('orderNumber', v)} placeholder="1" />
            <FormField label="Дата приказа" value={data.orderDate} onChange={v => onChange('orderDate', v)} type="date" />
          </div>
        </FormSection>
      </div>

      <div className="mt-8">
        <button
          onClick={onSubmit}
          className="w-full bg-primary-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-colors"
          data-testid="submit-form"
        >
          Перейти к оплате — 1 990 ₽
        </button>
        <p className="text-center text-sm text-gray-500 mt-3 flex items-center justify-center gap-1">
          <Lock className="w-4 h-4" />
          Данные хранятся только в вашем браузере
        </p>
      </div>
    </>
  );
}

function PaymentView({ onPay }: { onPay: () => void }) {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Оплата</h2>
        <p className="text-gray-600 mb-6">Пакет документов воинского учёта</p>

        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Пакет из 5 документов</span>
            <span className="text-xl font-bold text-gray-900">1 990 ₽</span>
          </div>
        </div>

        <div className="space-y-3 mb-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-500" />
            Форма 18 — карточка организации
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-500" />
            Приказ о назначении ответственного
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-500" />
            План работы по воинскому учёту
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-500" />
            Уведомление о приёме
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-500" />
            Уведомление об увольнении
          </div>
        </div>

        <button
          onClick={onPay}
          className="w-full bg-primary-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
          data-testid="pay-button"
        >
          <CreditCard className="w-5 h-5" />
          Оплатить 1 990 ₽
        </button>
        <p className="text-center text-xs text-gray-500 mt-3">
          После оплаты документы скачаются автоматически
        </p>
      </div>
    </div>
  );
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
      />
    </div>
  );
}
