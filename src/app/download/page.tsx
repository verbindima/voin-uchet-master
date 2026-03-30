'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Shield, ArrowLeft, Download, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { type CompanyData } from '@/lib/company-form';
import { PDF_DOCUMENTS } from '@/lib/pdf-templates';

// Dynamic import for PDFDownloadLink — @react-pdf/renderer only works client-side
const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then(mod => mod.PDFDownloadLink),
  { ssr: false, loading: () => <span className="text-gray-400">Подготовка...</span> }
);

export default function DownloadPage() {
  const [companyData, setCompanyData] = useState<CompanyData | null>(null);
  const [isPaid, setIsPaid] = useState(false);
  const [downloaded, setDownloaded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const data = localStorage.getItem('companyData');
    const payment = localStorage.getItem('paymentStatus');
    if (data) {
      setCompanyData(JSON.parse(data));
    }
    if (payment === 'paid') {
      setIsPaid(true);
    }
  }, []);

  if (!isPaid) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-danger-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">Доступ ограничен</h1>
          <p className="text-gray-600 mb-6">
            Для скачивания документов необходимо оплатить пакет
          </p>
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
          >
            Перейти к оплате
          </Link>
        </div>
      </div>
    );
  }

  if (!companyData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-warning-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">Данные не найдены</h1>
          <p className="text-gray-600 mb-6">
            Сначала заполните данные организации
          </p>
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
          >
            Заполнить данные
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <Shield className="w-6 h-6 text-primary-600" />
          <span className="font-bold text-primary-800">Скачать документы</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-success-50 rounded-xl p-4 mb-6 flex items-start gap-3 border border-success-200">
          <CheckCircle className="w-5 h-5 text-success-600 mt-0.5" />
          <div>
            <p className="font-medium text-success-800">Оплата прошла успешно!</p>
            <p className="text-sm text-success-600">
              Скачайте документы для {companyData.companyShort || companyData.companyName}
            </p>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Ваши документы</h1>

        <div className="space-y-3">
          {PDF_DOCUMENTS.map(doc => (
            <div
              key={doc.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="font-medium text-gray-900">{doc.name}</p>
                  <p className="text-sm text-gray-500">PDF документ</p>
                </div>
              </div>
              <PDFDownloadLink
                document={<doc.Component data={companyData} />}
                fileName={`${doc.id}_${companyData.inn || 'document'}.pdf`}
              >
                {({ loading }) => (
                  <button
                    className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm disabled:opacity-50"
                    disabled={loading}
                    onClick={() => setDownloaded(prev => ({ ...prev, [doc.id]: true }))}
                    data-testid={`download-${doc.id}`}
                  >
                    {downloaded[doc.id] ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                    {loading ? 'Готовим...' : downloaded[doc.id] ? 'Скачано' : 'Скачать'}
                  </button>
                )}
              </PDFDownloadLink>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-primary-50 rounded-xl p-5 border border-primary-100">
          <h3 className="font-semibold text-primary-800 mb-2">Что дальше?</h3>
          <ol className="list-decimal list-inside text-sm text-primary-700 space-y-2">
            <li>Скачайте все документы</li>
            <li>Распечатайте и подпишите у руководителя</li>
            <li>Заполните данные сотрудников в уведомлениях (от руки или в редакторе PDF)</li>
            <li>Отнесите документы в военкомат ({companyData.militaryOffice})</li>
            <li>Получите отметку о согласовании плана работы</li>
          </ol>
        </div>

        <div className="text-center mt-8">
          <Link href="/" className="text-primary-600 hover:text-primary-700 font-medium">
            ← На главную
          </Link>
        </div>
      </div>
    </div>
  );
}
