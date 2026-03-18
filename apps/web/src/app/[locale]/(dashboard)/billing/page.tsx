'use client';

import React, { useState, useMemo } from 'react';
import {
  Table, Input, Select, Card, Row, Col, Statistic, Tag, Button,
  Space, Tooltip, Typography, Badge,
} from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  SearchOutlined,
  DollarOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  EyeOutlined,
  PlusOutlined,
  ExclamationCircleOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { InvoiceStatusTag } from '@/components/billing/InvoiceStatusTag';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { mockInvoices } from '@/mocks/invoices';
import type { Invoice, InvoiceStatus, PaymentMethod } from '@/types/billing';

const { Text } = Typography;

export default function BillingPage() {
  const router = useRouter();
  const t = useTranslations('billing');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'all'>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 15 });

  // Stats
  const stats = useMemo(() => {
    const today = mockInvoices.filter((inv) => inv.createdAt.startsWith('2026-03-18'));
    const paidToday = today.filter((inv) => inv.status === 'paid');
    const pendingToday = today.filter((inv) => inv.status === 'pending');
    const totalRevenue = paidToday.reduce((sum, inv) => sum + inv.patientTotalAmount, 0);
    const outstandingDebt = today
      .filter((inv) => inv.status === 'pending' || inv.status === 'partially_paid')
      .reduce((sum, inv) => sum + inv.remainingAmount, 0);

    return {
      totalRevenue,
      totalInvoices: today.length,
      pending: pendingToday.length,
      paid: paidToday.length,
      outstanding: outstandingDebt,
    };
  }, []);

  // Filter logic
  const filtered = useMemo(() => {
    let results = [...mockInvoices];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (inv) =>
          inv.invoiceNumber.toLowerCase().includes(q) ||
          inv.patientName.toLowerCase().includes(q) ||
          inv.patientMrn.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      results = results.filter((inv) => inv.status === statusFilter);
    }
    if (methodFilter !== 'all') {
      results = results.filter((inv) =>
        inv.payments.some((p) => p.method === methodFilter)
      );
    }
    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchText, statusFilter, methodFilter]);

  const paymentMethodTag = (inv: Invoice) => {
    const firstPayment = inv.payments[0];
    if (!firstPayment) return <Text type="secondary">-</Text>;
    const method = firstPayment.method;
    const methodColors: Record<PaymentMethod, string> = {
      cash: 'green', card: 'blue', transfer: 'cyan', qr_code: 'purple',
      momo: 'magenta', vnpay: 'geekblue', zalopay: 'processing',
    };
    return <Tag color={methodColors[method]}>{t(`paymentMethod.${method}`)}</Tag>;
  };

  const columns: ColumnsType<Invoice> = [
    {
      title: t('table.invoiceNumber'),
      dataIndex: 'invoiceNumber',
      key: 'invoiceNumber',
      width: 190,
      render: (num: string, record: Invoice) => (
        <Space direction="vertical" size={0}>
          <Text copyable style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: 13 }}>{num}</Text>
          <Tag>{record.encounterType}</Tag>
        </Space>
      ),
    },
    {
      title: t('table.patient'),
      key: 'patient',
      width: 180,
      render: (_: unknown, record: Invoice) => (
        <div>
          <div style={{ fontWeight: 600 }}>{record.patientName}</div>
          <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.patientMrn}</div>
          {record.hasBhyt && <Tag color="green" style={{ fontSize: 10 }}>BHYT</Tag>}
        </div>
      ),
    },
    {
      title: t('table.services'),
      key: 'services',
      width: 120,
      render: (_: unknown, record: Invoice) => (
        <Text type="secondary">{record.items.length} {t('table.serviceCount')}</Text>
      ),
    },
    {
      title: t('table.totalAmount'),
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 140,
      align: 'right',
      render: (amount: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(amount)}</Text>
      ),
    },
    {
      title: t('table.bhytAmount'),
      dataIndex: 'bhytTotalAmount',
      key: 'bhytTotalAmount',
      width: 130,
      align: 'right',
      render: (amount: number) =>
        amount > 0 ? (
          <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(amount)}</Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: t('table.patientAmount'),
      dataIndex: 'patientTotalAmount',
      key: 'patientTotalAmount',
      width: 140,
      align: 'right',
      render: (amount: number) => (
        <Text strong style={{ fontFamily: 'monospace', color: '#1677ff' }}>
          {formatCurrency(amount)}
        </Text>
      ),
    },
    {
      title: t('table.status'),
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (status: InvoiceStatus) => <InvoiceStatusTag status={status} />,
    },
    {
      title: t('table.paymentMethod'),
      key: 'paymentMethod',
      width: 120,
      render: (_: unknown, record: Invoice) => paymentMethodTag(record),
    },
    {
      title: t('table.time'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 130,
      render: (date: string) => formatDateTime(date),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 80,
      align: 'center',
      fixed: 'right',
      render: (_: unknown, record: Invoice) => (
        <Tooltip title={t('actions.viewDetail')}>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => router.push(`/billing/${record.id}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('cashierWorkspace')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('billing') },
        ]}
        onAdd={() => router.push('/billing/new')}
        addLabel={t('createInvoice')}
      />

      {/* Stats cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={5}>
          <Card size="small">
            <Statistic
              title={t('stats.todayRevenue')}
              value={stats.totalRevenue}
              prefix={<DollarOutlined style={{ color: '#16A34A' }} />}
              valueStyle={{ color: '#16A34A', fontFamily: 'monospace', fontSize: 18 }}
              formatter={(value) => formatCurrency(value as number)}
            />
          </Card>
        </Col>
        <Col span={5}>
          <Card size="small">
            <Statistic
              title={t('stats.totalInvoices')}
              value={stats.totalInvoices}
              prefix={<FileTextOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col span={5}>
          <Card size="small">
            <Statistic
              title={t('stats.pending')}
              value={stats.pending}
              prefix={<ClockCircleOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={5}>
          <Card size="small">
            <Statistic
              title={t('stats.paid')}
              value={stats.paid}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={4}>
          <Card size="small">
            <Statistic
              title={t('stats.outstanding')}
              value={stats.outstanding}
              prefix={<ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f', fontFamily: 'monospace', fontSize: 16 }}
              formatter={(value) => formatCurrency(value as number)}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Input
              prefix={<SearchOutlined />}
              placeholder={t('searchInvoice')}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col>
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 180 }}
              options={[
                { value: 'all', label: t('filters.allStatuses') },
                { value: 'draft', label: t('status.draft') },
                { value: 'pending', label: t('status.pending') },
                { value: 'paid', label: t('status.paid') },
                { value: 'partially_paid', label: t('status.partially_paid') },
                { value: 'refunded', label: t('status.refunded') },
                { value: 'cancelled', label: t('status.cancelled') },
              ]}
            />
          </Col>
          <Col>
            <Select
              value={methodFilter}
              onChange={setMethodFilter}
              style={{ width: 160 }}
              options={[
                { value: 'all', label: t('filters.allMethods') },
                { value: 'cash', label: t('paymentMethod.cash') },
                { value: 'card', label: t('paymentMethod.card') },
                { value: 'transfer', label: t('paymentMethod.transfer') },
                { value: 'qr_code', label: t('paymentMethod.qr_code') },
                { value: 'momo', label: t('paymentMethod.momo') },
                { value: 'vnpay', label: t('paymentMethod.vnpay') },
              ]}
            />
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Card size="small">
        <Table<Invoice>
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          pagination={{
            ...pagination,
            total: filtered.length,
            showSizeChanger: true,
            showTotal: (total, range) => t('table.paginationTotal', { start: range[0], end: range[1], total }),
          }}
          onChange={(p) => setPagination(p)}
          size="middle"
          scroll={{ x: 1500 }}
          onRow={(record) => ({
            onClick: () => router.push(`/billing/${record.id}`),
            style: { cursor: 'pointer' },
          })}
        />
      </Card>
    </div>
  );
}
