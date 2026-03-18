'use client';

import React from 'react';
import { Table, Tag, Button, Space, Empty, Typography } from 'antd';
import { DeleteOutlined, StarOutlined, StarFilled } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import type { Diagnosis } from '@/types/emr';

interface DiagnosisTableProps {
  diagnoses: Diagnosis[];
  onRemove?: (id: string) => void;
  onSetPrimary?: (id: string) => void;
  readOnly?: boolean;
}

export function DiagnosisTable({ diagnoses, onRemove, onSetPrimary, readOnly = false }: DiagnosisTableProps) {
  const t = useTranslations('emr.diagnosis');

  const columns: ColumnsType<Diagnosis> = [
    {
      title: t('type'),
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type: string) => (
        <Tag color={type === 'primary' ? 'red' : 'blue'}>
          {type === 'primary' ? t('primary') : t('secondary')}
        </Tag>
      ),
    },
    {
      title: t('icdCode'),
      dataIndex: 'icdCode',
      key: 'icdCode',
      width: 100,
      render: (code: string) => (
        <Typography.Text code style={{ fontWeight: 600 }}>{code}</Typography.Text>
      ),
    },
    {
      title: t('nameVi'),
      dataIndex: 'nameVi',
      key: 'nameVi',
      render: (text: string, record: Diagnosis) => (
        <div>
          <div>{text}</div>
          <Typography.Text type="secondary" style={{ fontSize: 11 }}>{record.nameEn}</Typography.Text>
        </div>
      ),
    },
    {
      title: t('category'),
      dataIndex: 'category',
      key: 'category',
      width: 120,
      render: (cat: string) => <Tag>{t(cat as 'working' | 'final' | 'admitting' | 'discharge')}</Tag>,
    },
  ];

  if (!readOnly) {
    columns.push({
      title: '',
      key: 'actions',
      width: 100,
      render: (_: unknown, record: Diagnosis) => (
        <Space>
          {record.type !== 'primary' && onSetPrimary && (
            <Button
              type="text"
              size="small"
              icon={<StarOutlined />}
              onClick={() => onSetPrimary(record.id)}
              title={t('setPrimary')}
            />
          )}
          {record.type === 'primary' && (
            <StarFilled style={{ color: '#faad14' }} />
          )}
          {onRemove && (
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => onRemove(record.id)}
            />
          )}
        </Space>
      ),
    });
  }

  if (diagnoses.length === 0) {
    return <Empty description={t('noDiagnosis')} image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  return (
    <Table<Diagnosis>
      columns={columns}
      dataSource={diagnoses}
      rowKey="id"
      size="small"
      pagination={false}
      style={{ marginTop: 8 }}
    />
  );
}
