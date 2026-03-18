'use client';

import React, { useState, useMemo } from 'react';
import { Card, Input, Select, Switch, Space, DatePicker } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PHIAccessTable } from '@/components/compliance/PHIAccessTable';
import { mockPHIAccessLogs } from '@/mocks/complianceData';
import type { PHIDataType } from '@/types/compliance';

const { RangePicker } = DatePicker;

export default function PHIAccessPage() {
  const t = useTranslations('compliance');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [dataTypeFilter, setDataTypeFilter] = useState<PHIDataType | 'all'>('all');
  const [showAbnormalOnly, setShowAbnormalOnly] = useState(false);

  const filteredData = useMemo(() => {
    let data = [...mockPHIAccessLogs];

    if (searchText) {
      const lower = searchText.toLowerCase();
      data = data.filter(
        (log) =>
          log.userName.toLowerCase().includes(lower) ||
          log.patientName.toLowerCase().includes(lower) ||
          log.patientMRN.toLowerCase().includes(lower) ||
          log.ipAddress.includes(lower)
      );
    }

    if (dataTypeFilter !== 'all') {
      data = data.filter((log) => log.dataType === dataTypeFilter);
    }

    if (showAbnormalOnly) {
      data = data.filter((log) => log.isAbnormal);
    }

    return data;
  }, [searchText, dataTypeFilter, showAbnormalOnly]);

  const dataTypeOptions: Array<{ label: string; value: PHIDataType | 'all' }> = [
    { label: t('phiAccess.dataTypes.medical_record'), value: 'medical_record' },
    { label: t('phiAccess.dataTypes.lab_result'), value: 'lab_result' },
    { label: t('phiAccess.dataTypes.prescription'), value: 'prescription' },
    { label: t('phiAccess.dataTypes.imaging'), value: 'imaging' },
    { label: t('phiAccess.dataTypes.vital_signs'), value: 'vital_signs' },
    { label: t('phiAccess.dataTypes.billing_info'), value: 'billing_info' },
    { label: t('phiAccess.dataTypes.personal_info'), value: 'personal_info' },
    { label: t('phiAccess.dataTypes.allergy'), value: 'allergy' },
    { label: t('phiAccess.dataTypes.diagnosis'), value: 'diagnosis' },
  ];

  return (
    <div>
      <PageHeader
        title={t('phiAccess.title')}
        breadcrumbs={[
          { title: tMenu('compliance'), href: '/compliance' },
          { title: t('phiAccess.title') },
        ]}
      />

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap size="middle">
          <Input
            placeholder={t('phiAccess.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            allowClear
          />
          <Select
            value={dataTypeFilter}
            onChange={setDataTypeFilter}
            style={{ width: 200 }}
            options={[
              { label: t('phiAccess.filterByDataType'), value: 'all' },
              ...dataTypeOptions,
            ]}
          />
          <RangePicker placeholder={[t('phiAccess.filterByDate'), '']} />
          <Space>
            <Switch
              checked={showAbnormalOnly}
              onChange={setShowAbnormalOnly}
              size="small"
            />
            <span style={{ color: showAbnormalOnly ? '#DC2626' : undefined }}>
              {t('phiAccess.showAbnormalOnly')}
            </span>
          </Space>
        </Space>
      </Card>

      {/* Table */}
      <Card>
        <PHIAccessTable data={filteredData} />
      </Card>

      <style>{`
        .phi-abnormal-row {
          background-color: #FEF2F2 !important;
        }
        .phi-abnormal-row:hover > td {
          background-color: #FEE2E2 !important;
        }
      `}</style>
    </div>
  );
}
