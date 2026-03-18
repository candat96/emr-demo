'use client';

import React, { useState, useMemo } from 'react';
import { Typography, Segmented, Input, Empty, Card, Divider } from 'antd';
import {
  SearchOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { LabResultCard, LabResultItemRow } from '@/components/patient-portal/LabResultCard';
import { mockPatientLabResults } from '@/mocks/patientPortalData';
import type { PatientLabResult } from '@/types/patientPortal';

const { Text, Title } = Typography;

type FilterTab = 'all' | 'recent' | 'abnormal';

export default function PatientResultsPage() {
  const t = useTranslations('patientPortal.results');
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [searchText, setSearchText] = useState('');
  const [selectedResult, setSelectedResult] = useState<PatientLabResult | null>(null);

  const filteredResults = useMemo(() => {
    let results = [...mockPatientLabResults];

    if (filterTab === 'abnormal') {
      results = results.filter((r) => r.status === 'abnormal');
    } else if (filterTab === 'recent') {
      results = results.slice(0, 3);
    }

    if (searchText) {
      const lower = searchText.toLowerCase();
      results = results.filter((r) =>
        r.testName.toLowerCase().includes(lower) ||
        r.doctorName.toLowerCase().includes(lower),
      );
    }

    return results;
  }, [filterTab, searchText]);

  // Group results by month
  const groupedResults = useMemo(() => {
    const groups: Record<string, PatientLabResult[]> = {};
    filteredResults.forEach((r) => {
      const date = new Date(r.date);
      const key = `${date.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(r);
    });
    return groups;
  }, [filteredResults]);

  if (selectedResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 pb-8">
        <PageHeader
          title={selectedResult.testName}
          breadcrumbs={[
            { title: t('title'), href: '#' },
            { title: selectedResult.testName },
          ]}
        />
        <button
          onClick={() => setSelectedResult(null)}
          className="text-blue-500 text-base mb-4 block bg-transparent border-none cursor-pointer p-0"
          style={{ minHeight: 44 }}
        >
          &larr; {t('title')}
        </button>

        <Card className="rounded-xl mb-4">
          <div className="mb-3">
            <Text type="secondary" className="text-sm">
              {new Date(selectedResult.date).toLocaleDateString('vi-VN')} | {selectedResult.doctorName}
            </Text>
          </div>

          {selectedResult.items.map((item, idx) => (
            <LabResultItemRow key={idx} item={item} />
          ))}

          {selectedResult.doctorNote && (
            <>
              <Divider />
              <div>
                <Text strong className="text-base block mb-1">
                  {t('doctorNote')}
                </Text>
                <Text className="text-base text-gray-700 italic">
                  &ldquo;{selectedResult.doctorNote}&rdquo;
                </Text>
              </div>
            </>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      <PageHeader title={t('title')} />

      <Input
        prefix={<SearchOutlined />}
        placeholder={t('searchPlaceholder')}
        size="large"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="mb-4 rounded-lg"
        allowClear
        style={{ minHeight: 48, fontSize: 16 }}
      />

      <Segmented
        value={filterTab}
        onChange={(val) => setFilterTab(val as FilterTab)}
        options={[
          { label: t('all'), value: 'all' },
          { label: t('recent'), value: 'recent' },
          { label: t('abnormalOnly'), value: 'abnormal' },
        ]}
        block
        size="large"
        className="mb-4"
      />

      {filteredResults.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Text type="secondary" className="text-base">
              {t('noResults')}
            </Text>
          }
        />
      ) : (
        Object.entries(groupedResults).map(([month, results]) => (
          <div key={month} className="mb-4">
            <Title level={5} className="!text-sm !text-gray-500 !mb-2 uppercase">
              {month}
            </Title>
            {results.map((res) => (
              <LabResultCard
                key={res.id}
                result={res}
                onClick={() => setSelectedResult(res)}
              />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
