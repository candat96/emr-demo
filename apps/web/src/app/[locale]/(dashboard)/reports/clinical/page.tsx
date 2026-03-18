'use client';

import React from 'react';
import { Row, Col, Card, Typography, Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '@/components/common/PageHeader';
import {
  SimpleBarChart,
  SimplePieChart,
  ReportTable,
  DateRangeSelector,
  ExportButton,
} from '@/components/reports';
import {
  topDiagnoses,
  topDrugs,
  labTestStats,
  ageGenderDistribution,
} from '@/mocks/reportData';
import type { DiagnosisICD, TopDrug, LabTestStat } from '@/types/reports';

const { Title } = Typography;

function formatVND(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)} tr`;
  }
  return value.toLocaleString('vi-VN');
}

export default function ClinicalReportPage() {
  const t = useTranslations('reports');

  const diagnosisColumns: ColumnsType<DiagnosisICD & { key: string }> = [
    {
      title: '#',
      dataIndex: 'rank',
      key: 'rank',
      width: 50,
      align: 'center',
    },
    {
      title: t('clinical.icdCode'),
      dataIndex: 'code',
      key: 'code',
      width: 80,
      render: (code: string) => <Tag color="blue">{code}</Tag>,
    },
    {
      title: t('clinical.diagnosisName'),
      dataIndex: 'nameVi',
      key: 'nameVi',
    },
    {
      title: t('clinical.caseCount'),
      dataIndex: 'count',
      key: 'count',
      width: 100,
      align: 'right',
      sorter: (a, b) => a.count - b.count,
      render: (v: number) => v.toLocaleString('vi-VN'),
    },
    {
      title: t('clinical.percentage'),
      dataIndex: 'percentage',
      key: 'percentage',
      width: 80,
      align: 'right',
      render: (v: number) => `${v.toFixed(1)}%`,
    },
  ];

  const drugColumns: ColumnsType<TopDrug & { key: string }> = [
    {
      title: '#',
      dataIndex: 'rank',
      key: 'rank',
      width: 50,
      align: 'center',
    },
    {
      title: t('clinical.drugName'),
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: t('clinical.genericName'),
      dataIndex: 'genericName',
      key: 'genericName',
    },
    {
      title: t('clinical.quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      align: 'right',
      sorter: (a, b) => a.quantity - b.quantity,
      render: (v: number) => v.toLocaleString('vi-VN'),
    },
    {
      title: t('clinical.totalCost'),
      dataIndex: 'totalCost',
      key: 'totalCost',
      width: 130,
      align: 'right',
      render: (v: number) => formatVND(v),
    },
    {
      title: t('clinical.prescriptionCount'),
      dataIndex: 'prescriptionCount',
      key: 'prescriptionCount',
      width: 100,
      align: 'right',
      render: (v: number) => v.toLocaleString('vi-VN'),
    },
  ];

  const labColumns: ColumnsType<LabTestStat & { key: string }> = [
    {
      title: t('clinical.labCategory'),
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: t('clinical.testCount'),
      dataIndex: 'count',
      key: 'count',
      width: 100,
      align: 'right',
      render: (v: number) => v.toLocaleString('vi-VN'),
    },
    {
      title: t('clinical.abnormalRate'),
      dataIndex: 'abnormalRate',
      key: 'abnormalRate',
      width: 120,
      align: 'right',
      render: (v: number) => {
        const color = v > 25 ? 'red' : v > 15 ? 'orange' : 'green';
        return <Tag color={color}>{v.toFixed(1)}%</Tag>;
      },
    },
    {
      title: t('clinical.avgTAT'),
      dataIndex: 'avgTAT',
      key: 'avgTAT',
      width: 100,
      align: 'right',
      render: (v: number) => `${v} ${t('clinical.minutes')}`,
    },
  ];

  // Age-gender chart data
  const ageGenderPieData = ageGenderDistribution.map((d) => ({
    label: d.ageGroup,
    value: d.male + d.female,
  }));

  const genderPieData = [
    {
      label: t('clinical.male'),
      value: ageGenderDistribution.reduce((s, d) => s + d.male, 0),
      color: '#1677ff',
    },
    {
      label: t('clinical.female'),
      value: ageGenderDistribution.reduce((s, d) => s + d.female, 0),
      color: '#eb2f96',
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('clinical.title')}
        breadcrumbs={[
          { title: t('title'), href: '/reports' },
          { title: t('clinical.title') },
        ]}
        extra={<ExportButton />}
      />

      <Card size="small" style={{ marginBottom: 16 }}>
        <DateRangeSelector />
      </Card>

      {/* Top 10 Diagnoses */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={14}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('clinical.topDiagnoses')}</Title>}>
            <ReportTable
              columns={diagnosisColumns}
              dataSource={topDiagnoses.map((d) => ({ ...d, key: d.code }))}
              showExport={false}
            />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('clinical.diagnosisChart')}</Title>}>
            <SimpleBarChart
              data={topDiagnoses.slice(0, 8).map((d) => ({
                label: d.code,
                value: d.count,
              }))}
              horizontal
              color="#1677ff"
            />
          </Card>
        </Col>
      </Row>

      {/* Top 10 Drugs */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('clinical.topDrugs')}</Title>}>
            <ReportTable
              columns={drugColumns}
              dataSource={topDrugs.map((d) => ({ ...d, key: d.name }))}
            />
          </Card>
        </Col>
      </Row>

      {/* Lab stats + Age/Gender */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('clinical.labStats')}</Title>}>
            <ReportTable
              columns={labColumns}
              dataSource={labTestStats.map((d) => ({ ...d, key: d.category }))}
              showExport={false}
            />
          </Card>
        </Col>
        <Col xs={24} lg={6}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('clinical.ageDistribution')}</Title>}>
            <div style={{ display: 'flex', justifyContent: 'center', padding: 8 }}>
              <SimplePieChart data={ageGenderPieData} size={180} formatValue={(v) => v.toLocaleString('vi-VN')} />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={6}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('clinical.genderDistribution')}</Title>}>
            <div style={{ display: 'flex', justifyContent: 'center', padding: 8 }}>
              <SimplePieChart data={genderPieData} size={180} formatValue={(v) => v.toLocaleString('vi-VN')} />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
