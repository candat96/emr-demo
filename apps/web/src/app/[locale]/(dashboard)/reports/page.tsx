'use client';

import React from 'react';
import { Row, Col, Card, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import {
  KPICardComponent,
  SimpleBarChart,
  SimpleLineChart,
  SimplePieChart,
  DateRangeSelector,
  ExportButton,
} from '@/components/reports';
import {
  executiveKPIs,
  revenueLast7Days,
  departmentVisits,
  insuranceRatio,
  visitsTrend30Days,
} from '@/mocks/reportData';

const { Title } = Typography;

function formatVND(value: number): string {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)} tỷ`;
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)} tr`;
  }
  return value.toLocaleString('vi-VN');
}

export default function ReportsPage() {
  const t = useTranslations('reports');

  const kpiFormatters: Record<string, ((v: number) => string) | undefined> = {
    'revenue-today': formatVND,
  };

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[{ title: t('title') }]}
        extra={<ExportButton />}
      />

      {/* Filter bar */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <DateRangeSelector />
      </Card>

      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {executiveKPIs.map((kpi) => (
          <Col xs={24} sm={12} md={8} lg={4} xl={4} key={kpi.id}>
            <KPICardComponent
              kpi={kpi}
              label={t(kpi.title)}
              formatValue={kpiFormatters[kpi.id]}
            />
          </Col>
        ))}
      </Row>

      {/* Charts Row 1 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {/* Revenue last 7 days - Bar chart */}
        <Col xs={24} lg={12}>
          <Card
            title={<Title level={5} style={{ margin: 0 }}>{t('charts.revenueLast7Days')}</Title>}
          >
            <SimpleBarChart
              data={revenueLast7Days}
              height={280}
              color="#1677ff"
              formatValue={(v) => `${(v / 1000000).toFixed(0)}tr`}
            />
          </Card>
        </Col>

        {/* Department visits - Horizontal bar */}
        <Col xs={24} lg={12}>
          <Card
            title={<Title level={5} style={{ margin: 0 }}>{t('charts.visitsByDepartment')}</Title>}
          >
            <SimpleBarChart
              data={departmentVisits.map((d) => ({
                label: d.department,
                value: d.visits,
                color: d.color,
              }))}
              horizontal
            />
          </Card>
        </Col>
      </Row>

      {/* Charts Row 2 */}
      <Row gutter={[16, 16]}>
        {/* Insurance ratio - Pie/Donut */}
        <Col xs={24} lg={8}>
          <Card
            title={<Title level={5} style={{ margin: 0 }}>{t('charts.insuranceRatio')}</Title>}
          >
            <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
              <SimplePieChart data={insuranceRatio} size={200} donut />
            </div>
          </Card>
        </Col>

        {/* Visits trend 30 days - Line chart */}
        <Col xs={24} lg={16}>
          <Card
            title={<Title level={5} style={{ margin: 0 }}>{t('charts.visitsTrend30Days')}</Title>}
          >
            <SimpleLineChart
              data={visitsTrend30Days}
              width={700}
              height={280}
              color="#1677ff"
              showArea
              showDots={false}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
