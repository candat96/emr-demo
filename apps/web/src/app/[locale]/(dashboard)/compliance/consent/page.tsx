'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Table, Tag, Input, Select, Space, Drawer, Descriptions, Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ConsentStatusBadge } from '@/components/compliance/ConsentStatusBadge';
import { formatDateTime } from '@/lib/utils';
import { mockConsentRecords } from '@/mocks/complianceData';
import type { ConsentRecord, ConsentType, ConsentStatus } from '@/types/compliance';

const { Text } = Typography;

export default function ConsentPage() {
  const t = useTranslations('compliance');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<ConsentType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ConsentStatus | 'all'>('all');
  const [selectedConsent, setSelectedConsent] = useState<ConsentRecord | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredData = useMemo(() => {
    let data = [...mockConsentRecords];

    if (searchText) {
      const lower = searchText.toLowerCase();
      data = data.filter(
        (c) =>
          c.patientName.toLowerCase().includes(lower) ||
          c.patientMRN.toLowerCase().includes(lower)
      );
    }

    if (typeFilter !== 'all') {
      data = data.filter((c) => c.consentType === typeFilter);
    }

    if (statusFilter !== 'all') {
      data = data.filter((c) => c.status === statusFilter);
    }

    return data;
  }, [searchText, typeFilter, statusFilter]);

  const methodColors: Record<string, string> = {
    paper: 'default',
    electronic: 'blue',
    verbal: 'orange',
  };

  const columns: ColumnsType<ConsentRecord> = [
    {
      title: t('consent.patientName'),
      key: 'patient',
      width: 180,
      render: (_: unknown, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.patientName}</div>
          <div style={{ fontSize: 12, color: '#666' }}>{record.patientMRN}</div>
        </div>
      ),
    },
    {
      title: t('consent.consentType'),
      dataIndex: 'consentType',
      key: 'consentType',
      width: 180,
      render: (val: ConsentType) => t(`consent.types.${val}`),
      filters: (
        ['treatment', 'data_sharing', 'surgery', 'anesthesia', 'blood_transfusion',
         'research', 'telemedicine', 'imaging', 'discharge', 'other'] as ConsentType[]
      ).map((ct) => ({ text: t(`consent.types.${ct}`), value: ct })),
      onFilter: (value, record) => record.consentType === value,
    },
    {
      title: t('consent.status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (val: ConsentStatus) => <ConsentStatusBadge status={val} />,
    },
    {
      title: t('consent.method'),
      dataIndex: 'method',
      key: 'method',
      width: 100,
      render: (val: string) => (
        <Tag color={methodColors[val] ?? 'default'}>
          {t(`consent.methods.${val}`)}
        </Tag>
      ),
    },
    {
      title: t('consent.signedAt'),
      dataIndex: 'signedAt',
      key: 'signedAt',
      width: 150,
      render: (val: string | undefined) => (val ? formatDateTime(val) : '—'),
      sorter: (a, b) => {
        if (!a.signedAt) return 1;
        if (!b.signedAt) return -1;
        return new Date(a.signedAt).getTime() - new Date(b.signedAt).getTime();
      },
      defaultSortOrder: 'descend',
    },
    {
      title: t('consent.expiresAt'),
      dataIndex: 'expiresAt',
      key: 'expiresAt',
      width: 150,
      render: (val: string | undefined) => {
        if (!val) return '—';
        const isExpired = new Date(val).getTime() < Date.now();
        return (
          <Text style={{ color: isExpired ? '#DC2626' : undefined }}>
            {formatDateTime(val)}
          </Text>
        );
      },
    },
    {
      title: t('consent.description'),
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: '',
      key: 'actions',
      width: 60,
      render: (_: unknown, record) => (
        <a
          onClick={() => {
            setSelectedConsent(record);
            setDrawerOpen(true);
          }}
        >
          <EyeOutlined />
        </a>
      ),
    },
  ];

  const consentTypeOptions: Array<{ label: string; value: ConsentType | 'all' }> = [
    { label: t('consent.filterByType'), value: 'all' },
    ...(['treatment', 'data_sharing', 'surgery', 'anesthesia', 'blood_transfusion',
      'research', 'telemedicine', 'imaging', 'discharge', 'other'] as ConsentType[]).map((ct) => ({
      label: t(`consent.types.${ct}`),
      value: ct,
    })),
  ];

  const consentStatusOptions: Array<{ label: string; value: ConsentStatus | 'all' }> = [
    { label: t('consent.filterByStatus'), value: 'all' },
    ...(['active', 'expired', 'revoked', 'pending'] as ConsentStatus[]).map((s) => ({
      label: t(`consent.statuses.${s}`),
      value: s,
    })),
  ];

  return (
    <div>
      <PageHeader
        title={t('consent.title')}
        breadcrumbs={[
          { title: tMenu('compliance'), href: '/compliance' },
          { title: t('consent.title') },
        ]}
      />

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap size="middle">
          <Input
            placeholder={t('consent.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 280 }}
            allowClear
          />
          <Select
            value={typeFilter}
            onChange={setTypeFilter}
            style={{ width: 200 }}
            options={consentTypeOptions}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 180 }}
            options={consentStatusOptions}
          />
        </Space>
      </Card>

      {/* Table */}
      <Card>
        <Table<ConsentRecord>
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          size="middle"
          scroll={{ x: 1100 }}
          pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `${total}` }}
        />
      </Card>

      {/* Consent Detail Drawer */}
      <Drawer
        title={t('consent.detail')}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={480}
      >
        {selectedConsent && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label={t('consent.patientName')}>
              {selectedConsent.patientName}
            </Descriptions.Item>
            <Descriptions.Item label={t('consent.patientMRN')}>
              {selectedConsent.patientMRN}
            </Descriptions.Item>
            <Descriptions.Item label={t('consent.consentType')}>
              {t(`consent.types.${selectedConsent.consentType}`)}
            </Descriptions.Item>
            <Descriptions.Item label={t('consent.status')}>
              <ConsentStatusBadge status={selectedConsent.status} />
            </Descriptions.Item>
            <Descriptions.Item label={t('consent.method')}>
              <Tag color={methodColors[selectedConsent.method] ?? 'default'}>
                {t(`consent.methods.${selectedConsent.method}`)}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label={t('consent.description')}>
              {selectedConsent.description}
            </Descriptions.Item>
            {selectedConsent.doctorName && (
              <Descriptions.Item label={t('consent.doctor')}>
                {selectedConsent.doctorName}
              </Descriptions.Item>
            )}
            {selectedConsent.witnessName && (
              <Descriptions.Item label={t('consent.witness')}>
                {selectedConsent.witnessName}
              </Descriptions.Item>
            )}
            {selectedConsent.signedAt && (
              <Descriptions.Item label={t('consent.signedAt')}>
                {formatDateTime(selectedConsent.signedAt)}
              </Descriptions.Item>
            )}
            {selectedConsent.expiresAt && (
              <Descriptions.Item label={t('consent.expiresAt')}>
                {formatDateTime(selectedConsent.expiresAt)}
              </Descriptions.Item>
            )}
            {selectedConsent.revokedAt && (
              <Descriptions.Item label={t('consent.revokedAt')}>
                <Text type="danger">{formatDateTime(selectedConsent.revokedAt)}</Text>
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Drawer>
    </div>
  );
}
