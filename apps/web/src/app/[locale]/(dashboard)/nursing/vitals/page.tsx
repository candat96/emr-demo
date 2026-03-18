'use client';

import React, { useMemo } from 'react';
import { Card, Table, Tag, Typography, Space, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  WarningOutlined,
  HeartOutlined,
  ExperimentOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { mockVitalSignsRecords } from '@/mocks/nursingData';
import { formatDateTime } from '@/lib/utils';
import type { VitalSignsRecord, NEWSLevel } from '@/types/nursing';

const { Text } = Typography;

function NEWSScoreTag({ score, level }: { score: number; level: NEWSLevel }) {
  const colorMap: Record<NEWSLevel, string> = {
    low: 'green',
    low_medium: 'gold',
    medium: 'orange',
    high: 'red',
  };

  return (
    <Tag
      color={colorMap[level]}
      style={{ fontWeight: 700, fontSize: 16, padding: '2px 12px' }}
    >
      {score}
    </Tag>
  );
}

function VitalValue({ value, unit, isAbnormal }: { value: number | undefined; unit: string; isAbnormal: boolean }) {
  if (value === undefined) return <Text type="secondary">—</Text>;
  return (
    <Text strong style={{ color: isAbnormal ? '#DC2626' : undefined, fontSize: 16 }}>
      {value}
      <Text type="secondary" style={{ fontSize: 11, marginLeft: 2 }}>{unit}</Text>
      {isAbnormal && <WarningOutlined style={{ color: '#DC2626', marginLeft: 4, fontSize: 12 }} />}
    </Text>
  );
}

export default function VitalsPage() {
  const t = useTranslations('nursing');
  const tCommon = useTranslations('common');

  const columns: ColumnsType<VitalSignsRecord> = [
    {
      title: t('vitals.patient'),
      key: 'patient',
      width: 180,
      fixed: 'left',
      render: (_: unknown, rec: VitalSignsRecord) => (
        <div>
          <Text strong>{rec.patientName}</Text>
          <div><Text type="secondary" style={{ fontSize: 12 }}>{rec.patientMrn} — {rec.bedNumber}</Text></div>
        </div>
      ),
    },
    {
      title: t('vitals.temperature'),
      dataIndex: 'temperature',
      key: 'temperature',
      width: 100,
      align: 'center',
      render: (val: number | undefined, rec: VitalSignsRecord) => (
        <VitalValue value={val} unit="°C" isAbnormal={rec.abnormalParams.includes('temperature')} />
      ),
    },
    {
      title: t('vitals.heartRate'),
      dataIndex: 'heartRate',
      key: 'heartRate',
      width: 100,
      align: 'center',
      render: (val: number | undefined, rec: VitalSignsRecord) => (
        <VitalValue value={val} unit="bpm" isAbnormal={rec.abnormalParams.includes('heartRate')} />
      ),
    },
    {
      title: t('vitals.bloodPressure'),
      key: 'bp',
      width: 120,
      align: 'center',
      render: (_: unknown, rec: VitalSignsRecord) => {
        const isAbnormal = rec.abnormalParams.includes('systolic') || rec.abnormalParams.includes('diastolic');
        if (!rec.systolic) return <Text type="secondary">—</Text>;
        return (
          <Text strong style={{ color: isAbnormal ? '#DC2626' : undefined, fontSize: 16 }}>
            {rec.systolic}/{rec.diastolic}
            <Text type="secondary" style={{ fontSize: 11, marginLeft: 2 }}>mmHg</Text>
            {isAbnormal && <WarningOutlined style={{ color: '#DC2626', marginLeft: 4, fontSize: 12 }} />}
          </Text>
        );
      },
    },
    {
      title: 'SpO2',
      dataIndex: 'spo2',
      key: 'spo2',
      width: 100,
      align: 'center',
      render: (val: number | undefined, rec: VitalSignsRecord) => (
        <VitalValue value={val} unit="%" isAbnormal={rec.abnormalParams.includes('spo2')} />
      ),
    },
    {
      title: t('vitals.respiratoryRate'),
      dataIndex: 'respiratoryRate',
      key: 'rr',
      width: 100,
      align: 'center',
      render: (val: number | undefined, rec: VitalSignsRecord) => (
        <VitalValue value={val} unit="l/ph" isAbnormal={rec.abnormalParams.includes('respiratoryRate')} />
      ),
    },
    {
      title: 'NEWS',
      key: 'news',
      width: 90,
      align: 'center',
      sorter: (a: VitalSignsRecord, b: VitalSignsRecord) => a.newsScore - b.newsScore,
      defaultSortOrder: 'descend',
      render: (_: unknown, rec: VitalSignsRecord) => (
        <Tooltip
          title={rec.newsBreakdown ? (
            <div>
              <div>RR: {rec.newsBreakdown.respiratoryRate} | SpO2: {rec.newsBreakdown.spo2}</div>
              <div>BP: {rec.newsBreakdown.systolic} | HR: {rec.newsBreakdown.heartRate}</div>
              <div>Temp: {rec.newsBreakdown.temperature} | O2: {rec.newsBreakdown.oxygenSupplement}</div>
              <div>Conscious: {rec.newsBreakdown.consciousness}</div>
            </div>
          ) : undefined}
        >
          <span>
            <NEWSScoreTag score={rec.newsScore} level={rec.newsLevel} />
          </span>
        </Tooltip>
      ),
    },
    {
      title: t('vitals.measuredAt'),
      dataIndex: 'measuredAt',
      key: 'time',
      width: 140,
      render: (time: string) => (
        <Text type="secondary" style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>
          {formatDateTime(time)}
        </Text>
      ),
    },
    {
      title: t('vitals.measuredBy'),
      dataIndex: 'measuredByName',
      key: 'measuredBy',
      width: 160,
    },
    {
      title: t('vitals.notes'),
      dataIndex: 'notes',
      key: 'notes',
      ellipsis: { showTitle: true },
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('vitals.title')}
        breadcrumbs={[
          { title: t('module') },
          { title: t('vitals.title') },
        ]}
      />

      {/* Alert for critical NEWS */}
      {mockVitalSignsRecords.some((r) => r.newsLevel === 'high') && (
        <Card
          size="small"
          style={{
            marginBottom: 16,
            borderLeft: '4px solid #DC2626',
            backgroundColor: '#FEF2F2',
          }}
        >
          <Space>
            <WarningOutlined style={{ color: '#DC2626', fontSize: 18 }} />
            <Text strong style={{ color: '#DC2626' }}>
              {t('vitals.criticalAlert')}:
            </Text>
            {mockVitalSignsRecords
              .filter((r) => r.newsLevel === 'high')
              .map((r) => (
                <Tag key={r.id} color="red">
                  {r.patientName} — NEWS {r.newsScore}
                </Tag>
              ))}
          </Space>
        </Card>
      )}

      {/* Vitals Table */}
      <Card>
        <Table<VitalSignsRecord>
          columns={columns}
          dataSource={mockVitalSignsRecords}
          pagination={false}
          scroll={{ x: 1200 }}
          bordered
          size="middle"
          rowKey="id"
          rowClassName={(record) =>
            record.newsLevel === 'high' ? 'bg-red-50' : ''
          }
        />
      </Card>
    </div>
  );
}
