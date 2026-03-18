'use client';

import React from 'react';
import { Row, Col, Card, Typography, Tag, Progress } from 'antd';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '@/components/common/PageHeader';
import {
  SimpleBarChart,
  SimplePieChart,
  ReportTable,
  DateRangeSelector,
  ExportButton,
  KPICardComponent,
} from '@/components/reports';
import {
  revenueByMonth,
  revenueByDepartment,
  revenueByPaymentMethod,
  patientDebt,
  bhxhClaimStats,
} from '@/mocks/reportData';
import type {
  RevenueByDepartment,
  RevenueByPaymentMethod,
  PatientDebt,
  BHXHClaimStat,
  KPICard,
} from '@/types/reports';

const { Title } = Typography;

function formatVND(value: number): string {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(2)} tỷ`;
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(0)} tr`;
  }
  return value.toLocaleString('vi-VN');
}

export default function FinancialReportPage() {
  const t = useTranslations('reports');

  const financialKPIs: KPICard[] = [
    {
      id: 'monthly-revenue',
      title: 'financial.monthlyRevenue',
      value: 2850000000,
      previousValue: 2380000000,
      trend: 'up',
      changePercent: 19.7,
      color: '#52c41a',
    },
    {
      id: 'collection-rate',
      title: 'financial.collectionRate',
      value: 94.2,
      previousValue: 92.5,
      suffix: '%',
      trend: 'up',
      changePercent: 1.8,
      color: '#1677ff',
    },
    {
      id: 'bhyt-ratio',
      title: 'financial.bhytRatio',
      value: 62,
      previousValue: 60,
      suffix: '%',
      trend: 'up',
      changePercent: 3.3,
      color: '#13c2c2',
    },
    {
      id: 'claim-rejection',
      title: 'financial.claimRejection',
      value: 3.8,
      previousValue: 4.2,
      suffix: '%',
      trend: 'down',
      changePercent: -9.5,
      color: '#ff4d4f',
    },
  ];

  const kpiFormatters: Record<string, ((v: number) => string) | undefined> = {
    'monthly-revenue': formatVND,
  };

  // Revenue by month chart data
  const revenueMonthlyChartData = revenueByMonth.map((d) => ({
    label: d.month,
    value: d.revenue,
  }));

  // Revenue by department chart data
  const revDeptChartData = revenueByDepartment.map((d) => ({
    label: d.department,
    value: d.revenue,
  }));

  // Payment method pie data
  const paymentPieData = revenueByPaymentMethod.map((d, idx) => ({
    label: d.method,
    value: d.percentage,
    color: ['#1677ff', '#52c41a', '#fa8c16', '#722ed1', '#eb2f96'][idx],
  }));

  // Table columns
  const debtColumns: ColumnsType<PatientDebt & { key: string }> = [
    { title: t('financial.debtAge'), dataIndex: 'ageGroup', key: 'ageGroup' },
    {
      title: t('financial.amount'),
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (v: number) => formatVND(v),
    },
    {
      title: t('financial.patientCount'),
      dataIndex: 'count',
      key: 'count',
      align: 'right',
    },
    {
      title: t('financial.percentage'),
      dataIndex: 'percentage',
      key: 'percentage',
      align: 'right',
      render: (v: number) => (
        <Progress
          percent={v}
          size="small"
          strokeColor={v > 50 ? '#52c41a' : v > 20 ? '#faad14' : '#ff4d4f'}
          style={{ width: 120 }}
        />
      ),
    },
  ];

  const bhxhColumns: ColumnsType<BHXHClaimStat & { key: string }> = [
    {
      title: t('financial.claimStatus'),
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          'Đã duyệt': 'green',
          'Chờ duyệt': 'blue',
          'Từ chối': 'red',
          'Cần bổ sung': 'orange',
        };
        return <Tag color={colorMap[status] ?? 'default'}>{status}</Tag>;
      },
    },
    {
      title: t('financial.claimCount'),
      dataIndex: 'count',
      key: 'count',
      align: 'right',
      render: (v: number) => v.toLocaleString('vi-VN'),
    },
    {
      title: t('financial.claimAmount'),
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (v: number) => formatVND(v),
    },
    {
      title: t('financial.percentage'),
      dataIndex: 'percentage',
      key: 'percentage',
      align: 'right',
      render: (v: number) => `${v.toFixed(1)}%`,
    },
  ];

  const deptRevenueColumns: ColumnsType<RevenueByDepartment & { key: string }> = [
    { title: t('financial.department'), dataIndex: 'department', key: 'department' },
    {
      title: t('financial.revenueAmount'),
      dataIndex: 'revenue',
      key: 'revenue',
      align: 'right',
      sorter: (a, b) => a.revenue - b.revenue,
      render: (v: number) => formatVND(v),
    },
    {
      title: t('financial.percentage'),
      dataIndex: 'percentage',
      key: 'percentage',
      align: 'right',
      render: (v: number) => `${v.toFixed(1)}%`,
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('financial.title')}
        breadcrumbs={[
          { title: t('title'), href: '/reports' },
          { title: t('financial.title') },
        ]}
        extra={<ExportButton />}
      />

      <Card size="small" style={{ marginBottom: 16 }}>
        <DateRangeSelector />
      </Card>

      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {financialKPIs.map((kpi) => (
          <Col xs={24} sm={12} lg={6} key={kpi.id}>
            <KPICardComponent
              kpi={kpi}
              label={t(kpi.title)}
              formatValue={kpiFormatters[kpi.id]}
            />
          </Col>
        ))}
      </Row>

      {/* Revenue by month */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('financial.revenueByMonth')}</Title>}>
            <SimpleBarChart
              data={revenueMonthlyChartData}
              height={300}
              color="#1677ff"
              formatValue={(v) => `${(v / 1000000000).toFixed(1)}tỷ`}
            />
          </Card>
        </Col>
      </Row>

      {/* Revenue by department + Payment method */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={14}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('financial.revenueByDept')}</Title>}>
            <SimpleBarChart
              data={revDeptChartData}
              horizontal
              formatValue={(v) => formatVND(v)}
            />
            <div style={{ marginTop: 16 }}>
              <ReportTable
                columns={deptRevenueColumns}
                dataSource={revenueByDepartment.map((d) => ({ ...d, key: d.department }))}
                showExport={false}
                size="small"
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('financial.revenueByPayment')}</Title>}>
            <div style={{ display: 'flex', justifyContent: 'center', padding: 16 }}>
              <SimplePieChart data={paymentPieData} size={220} donut />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Patient debt + BHXH claims */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('financial.patientDebt')}</Title>}>
            <ReportTable
              columns={debtColumns}
              dataSource={patientDebt.map((d) => ({ ...d, key: d.ageGroup }))}
              showExport={false}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('financial.bhxhClaims')}</Title>}>
            <ReportTable
              columns={bhxhColumns}
              dataSource={bhxhClaimStats.map((d) => ({ ...d, key: d.status }))}
              showExport={false}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
