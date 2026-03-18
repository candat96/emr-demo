'use client';

import React, { useState, useMemo } from 'react';
import {
  Table, Card, Row, Col, Select, Button, Space, Tag, Typography,
  Statistic, Checkbox, Alert, Modal, message, Tabs, Input,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SendOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  FileTextOutlined,
  SearchOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { BHXHClaimCard } from '@/components/billing/BHXHClaimCard';
import { formatCurrency, formatDate } from '@/lib/utils';
import { mockBHXHClaims } from '@/mocks/invoices';
import type { BHXHClaim, BHXHClaimItem, BHXHClaimStatus } from '@/types/billing';

const { Text, Title } = Typography;

export default function BHXHClaimsPage() {
  const router = useRouter();
  const t = useTranslations('billing');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [activeTab, setActiveTab] = useState('claims');
  const [statusFilter, setStatusFilter] = useState<BHXHClaimStatus | 'all'>('all');
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  // Current draft claim
  const draftClaim = mockBHXHClaims.find((c) => c.status === 'draft');

  // Filter claims for tracking tab
  const filteredClaims = useMemo(() => {
    if (statusFilter === 'all') return mockBHXHClaims;
    return mockBHXHClaims.filter((c) => c.status === statusFilter);
  }, [statusFilter]);

  // Draft claim items
  const draftItems = draftClaim?.items ?? [];
  const validItems = draftItems.filter((it) => !it.hasError);
  const errorItems = draftItems.filter((it) => it.hasError);

  // Claim item columns
  const claimItemColumns: ColumnsType<BHXHClaimItem> = [
    {
      title: '',
      key: 'select',
      width: 50,
      render: (_: unknown, record: BHXHClaimItem) =>
        record.hasError ? (
          <ExclamationCircleOutlined style={{ color: '#DC2626' }} />
        ) : (
          <Checkbox
            checked={selectedKeys.includes(record.id)}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedKeys((prev) => [...prev, record.id]);
              } else {
                setSelectedKeys((prev) => prev.filter((k) => k !== record.id));
              }
            }}
          />
        ),
    },
    {
      title: t('bhxh.invoiceNumber'),
      dataIndex: 'invoiceNumber',
      key: 'invoiceNumber',
      width: 180,
      render: (num: string) => <Text style={{ fontFamily: 'monospace' }}>{num}</Text>,
    },
    {
      title: t('bhxh.patientName'),
      dataIndex: 'patientName',
      key: 'patientName',
      width: 160,
    },
    {
      title: t('bhxh.bhytCard'),
      dataIndex: 'bhytCardNumber',
      key: 'bhytCardNumber',
      width: 180,
      render: (card: string) =>
        card ? (
          <Text style={{ fontFamily: 'monospace', fontSize: 12 }}>{card}</Text>
        ) : (
          <Tag color="error">{t('bhxh.missing')}</Tag>
        ),
    },
    {
      title: t('bhxh.diagnosisCode'),
      key: 'diagnosis',
      width: 140,
      render: (_: unknown, record: BHXHClaimItem) => (
        <div>
          <Tag>{record.diagnosisCode}</Tag>
          <div style={{ fontSize: 11, color: '#8c8c8c' }}>{record.diagnosisName}</div>
        </div>
      ),
    },
    {
      title: t('bhxh.services'),
      dataIndex: 'serviceName',
      key: 'serviceName',
      width: 200,
    },
    {
      title: t('bhxh.amount'),
      dataIndex: 'amount',
      key: 'amount',
      width: 130,
      align: 'right',
      render: (amount: number) => <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(amount)}</Text>,
    },
    {
      title: t('bhxh.bhytAmount'),
      dataIndex: 'bhytAmount',
      key: 'bhytAmount',
      width: 130,
      align: 'right',
      render: (amount: number) => <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(amount)}</Text>,
    },
  ];

  // Tracking table columns
  const trackingColumns: ColumnsType<BHXHClaim> = [
    {
      title: t('bhxh.claimCode'),
      dataIndex: 'claimCode',
      key: 'claimCode',
      width: 140,
      render: (code: string) => <Text strong style={{ fontFamily: 'monospace' }}>{code}</Text>,
    },
    {
      title: t('bhxh.period'),
      dataIndex: 'period',
      key: 'period',
      width: 100,
    },
    {
      title: t('bhxh.totalInvoices'),
      dataIndex: 'totalInvoices',
      key: 'totalInvoices',
      width: 100,
      align: 'center',
      render: (count: number) => count.toLocaleString('vi-VN'),
    },
    {
      title: t('bhxh.totalAmount'),
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 160,
      align: 'right',
      render: (amount: number) => <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(amount)}</Text>,
    },
    {
      title: t('bhxh.approvedAmount'),
      dataIndex: 'approvedAmount',
      key: 'approvedAmount',
      width: 160,
      align: 'right',
      render: (amount: number | undefined) =>
        amount !== undefined ? (
          <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(amount)}</Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: BHXHClaimStatus) => {
        const colorMap: Record<BHXHClaimStatus, string> = {
          draft: 'default', submitted: 'processing', accepted: 'success', rejected: 'error', paid: 'green',
        };
        return <Tag color={colorMap[status]}>{t(`bhxhStatus.${status}`)}</Tag>;
      },
    },
    {
      title: t('bhxh.submittedAt'),
      dataIndex: 'submittedAt',
      key: 'submittedAt',
      width: 120,
      render: (date: string | undefined) => date ? formatDate(date) : '-',
    },
  ];

  const handleBatchSubmit = () => {
    message.success(t('bhxh.submitSuccess'));
    setSubmitModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        title={t('bhxh.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('billing'), href: '/billing' },
          { title: t('bhxh.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/billing')}>
            {tCommon('back')}
          </Button>
        }
      />

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'claims',
            label: t('bhxh.createClaim'),
            children: (
              <div>
                {/* Stats */}
                {draftClaim && (
                  <Row gutter={16} style={{ marginBottom: 16 }}>
                    <Col span={6}>
                      <Card size="small">
                        <Statistic
                          title={t('bhxh.period')}
                          value={draftClaim.period}
                          prefix={<FileTextOutlined style={{ color: '#1677ff' }} />}
                        />
                      </Card>
                    </Col>
                    <Col span={6}>
                      <Card size="small">
                        <Statistic
                          title={t('bhxh.totalInvoices')}
                          value={draftClaim.totalInvoices}
                        />
                      </Card>
                    </Col>
                    <Col span={6}>
                      <Card size="small">
                        <Statistic
                          title={t('bhxh.totalAmount')}
                          value={draftClaim.totalAmount}
                          valueStyle={{ fontFamily: 'monospace', fontSize: 16 }}
                          formatter={(val) => formatCurrency(val as number)}
                        />
                      </Card>
                    </Col>
                    <Col span={6}>
                      <Card size="small">
                        <Statistic
                          title={t('bhxh.errorCount')}
                          value={draftClaim.errorCount}
                          valueStyle={{ color: draftClaim.errorCount > 0 ? '#DC2626' : '#16A34A' }}
                          suffix={draftClaim.errorCount > 0 ? ` (${((draftClaim.errorCount / draftClaim.totalInvoices) * 100).toFixed(1)}%)` : undefined}
                        />
                      </Card>
                    </Col>
                  </Row>
                )}

                {/* Error alert */}
                {errorItems.length > 0 && (
                  <Alert
                    type="error"
                    message={t('bhxh.hasErrors', { count: errorItems.length })}
                    description={
                      <div style={{ marginTop: 8 }}>
                        {errorItems.map((it) => (
                          <div key={it.id} style={{ marginBottom: 8, padding: 8, backgroundColor: '#FEF2F2', borderRadius: 4 }}>
                            <Text strong>{it.invoiceNumber} - {it.patientName}</Text>
                            <div>
                              <ExclamationCircleOutlined style={{ color: '#DC2626', marginRight: 4 }} />
                              <Text type="danger">{it.errorMessage}</Text>
                            </div>
                          </div>
                        ))}
                      </div>
                    }
                    style={{ marginBottom: 16 }}
                  />
                )}

                {/* Items table */}
                <Card
                  size="small"
                  title={t('bhxh.invoiceList')}
                  extra={
                    <Space>
                      <Button onClick={() => setSelectedKeys(validItems.map((it) => it.id))}>
                        {t('bhxh.selectAll')}
                      </Button>
                      <Button
                        type="primary"
                        icon={<SendOutlined />}
                        disabled={selectedKeys.length === 0}
                        onClick={() => setSubmitModalOpen(true)}
                      >
                        {t('bhxh.submitClaim')} ({selectedKeys.length})
                      </Button>
                    </Space>
                  }
                >
                  <Table<BHXHClaimItem>
                    columns={claimItemColumns}
                    dataSource={draftItems}
                    rowKey="id"
                    size="small"
                    pagination={false}
                    rowClassName={(record) => (record.hasError ? 'bg-red-50' : '')}
                  />
                </Card>
              </div>
            ),
          },
          {
            key: 'tracking',
            label: t('bhxh.trackClaims'),
            children: (
              <div>
                {/* Filters */}
                <Card size="small" style={{ marginBottom: 16 }}>
                  <Row gutter={16} align="middle">
                    <Col flex="auto">
                      <Input prefix={<SearchOutlined />} placeholder={t('bhxh.searchClaim')} allowClear />
                    </Col>
                    <Col>
                      <Select
                        value={statusFilter}
                        onChange={setStatusFilter}
                        style={{ width: 180 }}
                        options={[
                          { value: 'all', label: t('filters.allStatuses') },
                          { value: 'draft', label: t('bhxhStatus.draft') },
                          { value: 'submitted', label: t('bhxhStatus.submitted') },
                          { value: 'accepted', label: t('bhxhStatus.accepted') },
                          { value: 'rejected', label: t('bhxhStatus.rejected') },
                          { value: 'paid', label: t('bhxhStatus.paid') },
                        ]}
                      />
                    </Col>
                  </Row>
                </Card>

                {/* Claims table */}
                <Card size="small">
                  <Table<BHXHClaim>
                    columns={trackingColumns}
                    dataSource={filteredClaims}
                    rowKey="id"
                    size="middle"
                    pagination={false}
                  />
                </Card>
              </div>
            ),
          },
          {
            key: 'overview',
            label: t('bhxh.dashboard'),
            children: (
              <Row gutter={16}>
                {mockBHXHClaims
                  .filter((c) => c.status !== 'draft')
                  .map((claim) => (
                    <Col span={8} key={claim.id} style={{ marginBottom: 16 }}>
                      <BHXHClaimCard claim={claim} />
                    </Col>
                  ))}
              </Row>
            ),
          },
        ]}
      />

      {/* Submit confirmation modal */}
      <Modal
        title={t('bhxh.confirmSubmit')}
        open={submitModalOpen}
        onCancel={() => setSubmitModalOpen(false)}
        onOk={handleBatchSubmit}
        okText={t('bhxh.submitClaim')}
        okType="primary"
      >
        <Alert
          type="info"
          message={t('bhxh.submitConfirmMessage', { count: selectedKeys.length })}
          style={{ marginBottom: 16 }}
        />
        <Text>{t('bhxh.submitConfirmNote')}</Text>
      </Modal>
    </div>
  );
}
