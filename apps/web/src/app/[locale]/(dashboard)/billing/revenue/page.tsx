'use client';

import React, { useState } from 'react';
import {
  Card, Row, Col, Statistic, Typography, Table, Tag, Segmented, Space, Button,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  DollarOutlined,
  RiseOutlined,
  BarChartOutlined,
  PieChartOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  mockRevenueByDay,
  mockRevenueByService,
  mockRevenueByPaymentMethod,
} from '@/mocks/invoices';
import type { RevenueByDay, RevenueByService, RevenueByPaymentMethod, PaymentMethod } from '@/types/billing';

const { Text, Title } = Typography;

const methodColors: Record<PaymentMethod, string> = {
  cash: 'green', card: 'blue', transfer: 'cyan', qr_code: 'purple',
  momo: 'magenta', vnpay: 'geekblue', zalopay: 'processing',
};

export default function RevenuePage() {
  const router = useRouter();
  const t = useTranslations('billing');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [timeRange, setTimeRange] = useState<string>('week');

  // Totals
  const totalRevenue = mockRevenueByDay.reduce((s, d) => s + d.revenue, 0);
  const totalInvoices = mockRevenueByDay.reduce((s, d) => s + d.invoiceCount, 0);
  const avgPerDay = Math.round(totalRevenue / mockRevenueByDay.length);
  const todayRevenue = mockRevenueByDay[mockRevenueByDay.length - 1]?.revenue ?? 0;

  // Revenue by day columns
  const dayColumns: ColumnsType<RevenueByDay> = [
    {
      title: t('revenue.date'),
      dataIndex: 'date',
      key: 'date',
      width: 120,
      render: (date: string) => formatDate(date),
    },
    {
      title: t('revenue.invoiceCount'),
      dataIndex: 'invoiceCount',
      key: 'invoiceCount',
      width: 100,
      align: 'center',
    },
    {
      title: t('revenue.revenue'),
      dataIndex: 'revenue',
      key: 'revenue',
      width: 160,
      align: 'right',
      render: (amount: number) => (
        <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(amount)}</Text>
      ),
    },
    {
      title: t('revenue.chart'),
      key: 'chart',
      render: (_: unknown, record: RevenueByDay) => {
        const maxRevenue = Math.max(...mockRevenueByDay.map((d) => d.revenue));
        const width = Math.round((record.revenue / maxRevenue) * 100);
        return (
          <div style={{ width: '100%', backgroundColor: '#f0f0f0', borderRadius: 4, height: 20 }}>
            <div
              style={{
                width: `${width}%`,
                backgroundColor: '#1677ff',
                borderRadius: 4,
                height: 20,
                minWidth: 4,
              }}
            />
          </div>
        );
      },
    },
  ];

  // Revenue by service columns
  const serviceColumns: ColumnsType<RevenueByService> = [
    {
      title: t('revenue.serviceName'),
      dataIndex: 'serviceName',
      key: 'serviceName',
      width: 200,
      render: (name: string) => <Text strong>{name}</Text>,
    },
    {
      title: t('revenue.count'),
      dataIndex: 'count',
      key: 'count',
      width: 80,
      align: 'center',
    },
    {
      title: t('revenue.revenue'),
      dataIndex: 'revenue',
      key: 'revenue',
      width: 160,
      align: 'right',
      sorter: (a, b) => a.revenue - b.revenue,
      defaultSortOrder: 'descend',
      render: (amount: number) => (
        <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(amount)}</Text>
      ),
    },
    {
      title: t('revenue.chart'),
      key: 'chart',
      render: (_: unknown, record: RevenueByService) => {
        const maxRev = Math.max(...mockRevenueByService.map((s) => s.revenue));
        const width = Math.round((record.revenue / maxRev) * 100);
        return (
          <div style={{ width: '100%', backgroundColor: '#f0f0f0', borderRadius: 4, height: 20 }}>
            <div
              style={{
                width: `${width}%`,
                backgroundColor: '#52c41a',
                borderRadius: 4,
                height: 20,
                minWidth: 4,
              }}
            />
          </div>
        );
      },
    },
  ];

  // Revenue by payment method columns
  const methodColumns: ColumnsType<RevenueByPaymentMethod> = [
    {
      title: t('revenue.paymentMethod'),
      dataIndex: 'method',
      key: 'method',
      width: 160,
      render: (method: PaymentMethod) => (
        <Tag color={methodColors[method]}>{t(`paymentMethod.${method}`)}</Tag>
      ),
    },
    {
      title: t('revenue.count'),
      dataIndex: 'count',
      key: 'count',
      width: 80,
      align: 'center',
    },
    {
      title: t('revenue.amount'),
      dataIndex: 'amount',
      key: 'amount',
      width: 160,
      align: 'right',
      render: (amount: number) => (
        <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(amount)}</Text>
      ),
    },
    {
      title: t('revenue.percentage'),
      dataIndex: 'percentage',
      key: 'percentage',
      width: 100,
      align: 'center',
      render: (pct: number) => <Text>{pct}%</Text>,
    },
    {
      title: t('revenue.chart'),
      key: 'chart',
      render: (_: unknown, record: RevenueByPaymentMethod) => (
        <div style={{ width: '100%', backgroundColor: '#f0f0f0', borderRadius: 4, height: 20 }}>
          <div
            style={{
              width: `${record.percentage}%`,
              backgroundColor: '#722ed1',
              borderRadius: 4,
              height: 20,
              minWidth: 4,
            }}
          />
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('revenue.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('billing'), href: '/billing' },
          { title: t('revenue.title') },
        ]}
        extra={
          <Space>
            <Segmented
              value={timeRange}
              onChange={(val) => setTimeRange(val as string)}
              options={[
                { value: 'week', label: t('revenue.week') },
                { value: 'month', label: t('revenue.month') },
                { value: 'quarter', label: t('revenue.quarter') },
              ]}
            />
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/billing')}>
              {tCommon('back')}
            </Button>
          </Space>
        }
      />

      {/* KPI cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('revenue.todayRevenue')}
              value={todayRevenue}
              prefix={<DollarOutlined style={{ color: '#16A34A' }} />}
              valueStyle={{ color: '#16A34A', fontFamily: 'monospace', fontSize: 20 }}
              formatter={(val) => formatCurrency(val as number)}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('revenue.totalRevenue')}
              value={totalRevenue}
              prefix={<RiseOutlined style={{ color: '#1677ff' }} />}
              valueStyle={{ fontFamily: 'monospace', fontSize: 18 }}
              formatter={(val) => formatCurrency(val as number)}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('revenue.totalInvoices')}
              value={totalInvoices}
              prefix={<BarChartOutlined style={{ color: '#722ed1' }} />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('revenue.avgPerDay')}
              value={avgPerDay}
              prefix={<PieChartOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ fontFamily: 'monospace', fontSize: 18 }}
              formatter={(val) => formatCurrency(val as number)}
            />
          </Card>
        </Col>
      </Row>

      {/* Revenue by day */}
      <Card size="small" title={t('revenue.byDay')} style={{ marginBottom: 16 }}>
        <Table<RevenueByDay>
          columns={dayColumns}
          dataSource={[...mockRevenueByDay].reverse()}
          rowKey="date"
          pagination={false}
          size="small"
        />
      </Card>

      <Row gutter={16}>
        {/* Revenue by service */}
        <Col span={12}>
          <Card size="small" title={t('revenue.byService')}>
            <Table<RevenueByService>
              columns={serviceColumns}
              dataSource={mockRevenueByService}
              rowKey="serviceName"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>

        {/* Revenue by payment method */}
        <Col span={12}>
          <Card size="small" title={t('revenue.byPaymentMethod')}>
            <Table<RevenueByPaymentMethod>
              columns={methodColumns}
              dataSource={mockRevenueByPaymentMethod}
              rowKey="method"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
