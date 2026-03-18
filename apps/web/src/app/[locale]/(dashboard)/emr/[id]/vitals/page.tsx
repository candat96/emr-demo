'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Row, Col, Result, Typography, Space, Card, Table, Tag } from 'antd';
import { ArrowLeftOutlined, HeartOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { VitalSignsForm } from '@/components/emr/VitalSignsForm';
import { VitalSignsChart } from '@/components/emr/VitalSignsChart';
import { getEncounterById, getVitalSignsByEncounter, mockVitalSigns } from '@/mocks/encounters';
import { formatDateTime } from '@/lib/utils';
import { VITAL_RANGES } from '@/types/emr';
import type { VitalSigns } from '@/types/emr';
import type { ColumnsType } from 'antd/es/table';

function getVitalColor(key: string, value: number | undefined): string {
  if (value === undefined) return '';
  const range = VITAL_RANGES[key];
  if (!range) return '';
  if ((range.criticalMin !== undefined && value < range.criticalMin) || (range.criticalMax !== undefined && value > range.criticalMax)) return '#cf1322';
  if (value < range.min || value > range.max) return '#d46b08';
  return '#389e0d';
}

export default function VitalsPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('emr');
  const tVitals = useTranslations('emr.vitals');
  const tMenu = useTranslations('menu');

  const encounterId = params.id as string;
  const encounter = getEncounterById(encounterId);

  if (!encounter) {
    return (
      <Result
        status="404"
        title="404"
        extra={<Button onClick={() => router.push('/emr')}>{t('backToList')}</Button>}
      />
    );
  }

  // Get all vitals for this encounter + patient historical
  const encounterVitals = getVitalSignsByEncounter(encounterId);
  const patientAllVitals = mockVitalSigns.filter(
    (v) => v.encounterId === encounterId || v.encounterId.startsWith('enc-prev')
  );

  const columns: ColumnsType<VitalSigns> = [
    {
      title: tVitals('measuredAt'),
      dataIndex: 'measuredAt',
      key: 'measuredAt',
      width: 160,
      render: (val: string) => <Typography.Text style={{ fontSize: 12 }}>{formatDateTime(val)}</Typography.Text>,
    },
    {
      title: `${tVitals('bloodPressure')} (${tVitals('unit.mmHg')})`,
      key: 'bp',
      width: 120,
      render: (_: unknown, r: VitalSigns) => r.systolic && r.diastolic ? (
        <Typography.Text strong style={{ color: getVitalColor('systolic', r.systolic) }}>
          {r.systolic}/{r.diastolic}
        </Typography.Text>
      ) : '—',
    },
    {
      title: `${tVitals('heartRate')} (${tVitals('unit.bpm')})`,
      dataIndex: 'heartRate',
      key: 'heartRate',
      width: 100,
      render: (val: number) => val ? (
        <Typography.Text style={{ color: getVitalColor('heartRate', val) }}>{val}</Typography.Text>
      ) : '—',
    },
    {
      title: `${tVitals('temperature')} (${tVitals('unit.celsius')})`,
      dataIndex: 'temperature',
      key: 'temperature',
      width: 100,
      render: (val: number) => val ? (
        <Typography.Text style={{ color: getVitalColor('temperature', val) }}>{val}</Typography.Text>
      ) : '—',
    },
    {
      title: `SpO2 (${tVitals('unit.percent')})`,
      dataIndex: 'spo2',
      key: 'spo2',
      width: 80,
      render: (val: number) => val ? (
        <Typography.Text style={{ color: getVitalColor('spo2', val) }}>{val}%</Typography.Text>
      ) : '—',
    },
    {
      title: `${tVitals('respiratoryRate')}`,
      dataIndex: 'respiratoryRate',
      key: 'rr',
      width: 80,
      render: (val: number) => val ? (
        <Typography.Text style={{ color: getVitalColor('respiratoryRate', val) }}>{val}</Typography.Text>
      ) : '—',
    },
    {
      title: tVitals('weight'),
      dataIndex: 'weight',
      key: 'weight',
      width: 80,
      render: (val: number) => val ? `${val} kg` : '—',
    },
    {
      title: tVitals('bmi'),
      dataIndex: 'bmi',
      key: 'bmi',
      width: 60,
      render: (val: number) => val ? val.toFixed(1) : '—',
    },
    {
      title: tVitals('measuredBy'),
      dataIndex: 'measuredBy',
      key: 'measuredBy',
      width: 160,
      render: (val: string) => val || '—',
    },
  ];

  return (
    <div>
      <PageHeader
        title={`${tVitals('title')} — ${encounter.patientName}`}
        breadcrumbs={[{ title: tMenu('dashboard'), href: '/' }, { title: tMenu('emr'), href: '/emr' }, { title: encounter.encounterId }, { title: tVitals('title') }]}
      />

      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => router.push(`/emr/${encounterId}`)}
        style={{ marginBottom: 16 }}
      >
        {t('backToList')}
      </Button>

      <Row gutter={16}>
        <Col span={14}>
          {/* Vitals Entry Form */}
          <VitalSignsForm
            initialValues={encounterVitals[encounterVitals.length - 1]}
            readOnly={encounter.status === 'signed'}
          />

          {/* Vitals History Table */}
          <Card
            title={tVitals('title')}
            size="small"
            style={{ marginTop: 16 }}
          >
            <Table<VitalSigns>
              columns={columns}
              dataSource={encounterVitals.sort((a, b) => new Date(b.measuredAt).getTime() - new Date(a.measuredAt).getTime())}
              rowKey="id"
              size="small"
              pagination={false}
            />
          </Card>
        </Col>
        <Col span={10}>
          {/* Trending Chart */}
          <VitalSignsChart vitalSigns={patientAllVitals} title={tVitals('vitalsTrend')} />
        </Col>
      </Row>
    </div>
  );
}
