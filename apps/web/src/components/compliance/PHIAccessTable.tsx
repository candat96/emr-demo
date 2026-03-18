'use client';

import React from 'react';
import { Table, Tag, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { PHIAccessLog, PHIDataType, AccessJustification } from '@/types/compliance';

interface PHIAccessTableProps {
  data: PHIAccessLog[];
  loading?: boolean;
}

const actionColors: Record<string, string> = {
  read: 'blue',
  write: 'green',
  export: 'orange',
  delete: 'red',
};

export function PHIAccessTable({ data, loading }: PHIAccessTableProps) {
  const t = useTranslations('compliance.phiAccess');

  const columns: ColumnsType<PHIAccessLog> = [
    {
      title: t('timestamp'),
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 160,
      render: (val: string) => (
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
          {formatDateTime(val)}
        </span>
      ),
      sorter: (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: t('user'),
      dataIndex: 'userName',
      key: 'userName',
      width: 160,
      render: (val: string, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{val}</div>
          <div style={{ fontSize: 12, color: '#666' }}>{record.userRole}</div>
        </div>
      ),
    },
    {
      title: t('patient'),
      key: 'patient',
      width: 160,
      render: (_: unknown, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.patientName}</div>
          <div style={{ fontSize: 12, color: '#666' }}>{record.patientMRN}</div>
        </div>
      ),
    },
    {
      title: t('dataType'),
      dataIndex: 'dataType',
      key: 'dataType',
      width: 140,
      render: (val: PHIDataType) => t(`dataTypes.${val}`),
      filters: [
        { text: t('dataTypes.medical_record'), value: 'medical_record' },
        { text: t('dataTypes.lab_result'), value: 'lab_result' },
        { text: t('dataTypes.prescription'), value: 'prescription' },
        { text: t('dataTypes.imaging'), value: 'imaging' },
        { text: t('dataTypes.vital_signs'), value: 'vital_signs' },
        { text: t('dataTypes.billing_info'), value: 'billing_info' },
        { text: t('dataTypes.personal_info'), value: 'personal_info' },
        { text: t('dataTypes.allergy'), value: 'allergy' },
        { text: t('dataTypes.diagnosis'), value: 'diagnosis' },
      ],
      onFilter: (value, record) => record.dataType === value,
    },
    {
      title: t('action'),
      dataIndex: 'action',
      key: 'action',
      width: 80,
      render: (val: string) => (
        <Tag color={actionColors[val] ?? 'default'}>
          {t(`actions.${val}`)}
        </Tag>
      ),
    },
    {
      title: t('justification'),
      dataIndex: 'justification',
      key: 'justification',
      width: 160,
      render: (val: AccessJustification) => {
        const isNone = val === 'none';
        return (
          <span style={{ color: isNone ? '#DC2626' : undefined, fontWeight: isNone ? 600 : undefined }}>
            {t(`justifications.${val}`)}
          </span>
        );
      },
    },
    {
      title: t('ipAddress'),
      dataIndex: 'ipAddress',
      key: 'ipAddress',
      width: 130,
      render: (val: string) => (
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
          {val}
        </span>
      ),
    },
    {
      title: t('abnormal'),
      key: 'abnormal',
      width: 100,
      render: (_: unknown, record) =>
        record.isAbnormal ? (
          <Tooltip title={record.abnormalReason}>
            <Tag color="red" icon={<WarningOutlined />}>
              {t('abnormal')}
            </Tag>
          </Tooltip>
        ) : null,
      filters: [
        { text: t('showAbnormalOnly'), value: true },
      ],
      onFilter: (value, record) => record.isAbnormal === value,
    },
  ];

  return (
    <Table<PHIAccessLog>
      columns={columns}
      dataSource={data}
      rowKey="id"
      loading={loading}
      size="middle"
      scroll={{ x: 1100 }}
      pagination={{ pageSize: 15, showSizeChanger: true, showTotal: (total) => `${total}` }}
      rowClassName={(record) => (record.isAbnormal ? 'phi-abnormal-row' : '')}
      style={{
        // Inline style for abnormal row highlighting
      }}
    />
  );
}
