'use client';

import React from 'react';
import { Table, Tag, Alert, Typography, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined,
  WarningOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { InstrumentCount, InstrumentItem, CountStatus } from '@/types/surgery';

const { Text } = Typography;

const statusConfig: Record<CountStatus, { color: string; icon: React.ReactNode }> = {
  matched: { color: '#16A34A', icon: <CheckCircleOutlined /> },
  mismatch: { color: '#DC2626', icon: <WarningOutlined /> },
  pending: { color: '#CA8A04', icon: <ClockCircleOutlined /> },
};

interface InstrumentCountPanelProps {
  instrumentCount: InstrumentCount;
}

export function InstrumentCountPanel({ instrumentCount }: InstrumentCountPanelProps) {
  const t = useTranslations('surgery');

  const hasMismatch = instrumentCount.items.some(
    (item) => item.countAfter !== null && item.countBefore !== item.countAfter,
  );

  const columns: ColumnsType<InstrumentItem> = [
    {
      title: t('instruments.name'),
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <Text strong>{name}</Text>,
    },
    {
      title: t('instruments.category'),
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: t('instruments.countBefore'),
      dataIndex: 'countBefore',
      key: 'countBefore',
      width: 120,
      align: 'center',
      render: (count: number) => <Text strong>{count}</Text>,
    },
    {
      title: t('instruments.countAfter'),
      dataIndex: 'countAfter',
      key: 'countAfter',
      width: 120,
      align: 'center',
      render: (count: number | null, record) => {
        if (count === null) {
          return <Tag color="gold">{t('instruments.pending')}</Tag>;
        }
        const matched = count === record.countBefore;
        return (
          <Text strong style={{ color: matched ? '#16A34A' : '#DC2626' }}>
            {count}
          </Text>
        );
      },
    },
    {
      title: t('instruments.status'),
      key: 'status',
      width: 140,
      align: 'center',
      render: (_, record) => {
        if (record.countAfter === null) {
          return <Tag icon={<ClockCircleOutlined />} color="gold">{t('instruments.pending')}</Tag>;
        }
        if (record.countBefore === record.countAfter) {
          return <Tag icon={<CheckCircleOutlined />} color="success">{t('instruments.matched')}</Tag>;
        }
        return <Tag icon={<WarningOutlined />} color="error">{t('instruments.mismatch')}</Tag>;
      },
    },
  ];

  return (
    <div>
      {hasMismatch && (
        <Alert
          type="error"
          showIcon
          icon={<WarningOutlined />}
          message={t('instruments.mismatchAlert')}
          style={{ marginBottom: 16, borderWidth: 2 }}
          banner
        />
      )}

      {instrumentCount.overallStatus === 'matched' && (
        <Alert
          type="success"
          showIcon
          icon={<CheckCircleOutlined />}
          message={t('instruments.allMatched')}
          style={{ marginBottom: 16 }}
        />
      )}

      <Space style={{ marginBottom: 12 }} direction="vertical" size={4}>
        <Text type="secondary">
          {t('instruments.countBefore')}: {instrumentCount.countBeforeBy} — {formatDateTime(instrumentCount.countBeforeTime)}
        </Text>
        {instrumentCount.countAfterTime && (
          <Text type="secondary">
            {t('instruments.countAfter')}: {instrumentCount.countAfterBy} — {formatDateTime(instrumentCount.countAfterTime)}
          </Text>
        )}
      </Space>

      <Table
        dataSource={instrumentCount.items}
        columns={columns}
        rowKey="id"
        pagination={false}
        size="small"
        rowClassName={(record) => {
          if (record.countAfter !== null && record.countBefore !== record.countAfter) {
            return 'instrument-row-mismatch';
          }
          return '';
        }}
      />

      <style jsx global>{`
        .instrument-row-mismatch { background-color: #FEF2F2 !important; }
        .instrument-row-mismatch:hover td { background-color: #FEE2E2 !important; }
      `}</style>
    </div>
  );
}
