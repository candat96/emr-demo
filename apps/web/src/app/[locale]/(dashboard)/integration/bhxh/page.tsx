'use client';

import React, { useState } from 'react';
import {
  Table, Tag, Button, Space, Input, Select, Tabs, Typography,
  Row, Col, Card, Statistic, Progress, Modal, message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  SendOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  FileExcelOutlined,
  SafetyCertificateOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { BHXHBatchCard } from '@/components/integration/BHXHBatchCard';
import { formatDateTime, formatCurrency } from '@/lib/utils';
import { mockBHXHBatches, mockBHXHClaims } from '@/mocks/integrationData';
import type { BHXHClaim, BHXHClaimStatus, BHXHClaimBatch } from '@/types/integration';

const { Text } = Typography;

const claimStatusColors: Record<BHXHClaimStatus, string> = {
  draft: 'default',
  submitted: 'blue',
  accepted: 'green',
  rejected: 'red',
  processing: 'processing',
  needs_update: 'orange',
};

export default function BHXHPage() {
  const t = useTranslations('integration');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [activeTab, setActiveTab] = useState('batches');
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<BHXHClaimStatus | 'all'>('all');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const filteredClaims = mockBHXHClaims.filter((claim) => {
    const matchSearch =
      !searchText ||
      claim.patientCode.toLowerCase().includes(searchText.toLowerCase()) ||
      claim.patientName.toLowerCase().includes(searchText.toLowerCase()) ||
      claim.insuranceNumber.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = statusFilter === 'all' || claim.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleSubmitBatch = () => {
    if (selectedRowKeys.length === 0) {
      message.warning(t('bhxh.selectClaimsFirst'));
      return;
    }
    Modal.confirm({
      title: t('bhxh.confirmSubmit'),
      content: t('bhxh.confirmSubmitDesc', { count: selectedRowKeys.length }),
      okText: tCommon('confirm'),
      cancelText: tCommon('cancel'),
      onOk: () => {
        message.success(t('bhxh.submitSuccess', { count: selectedRowKeys.length }));
        setSelectedRowKeys([]);
      },
    });
  };

  const handleValidate = () => {
    if (selectedRowKeys.length === 0) {
      message.warning(t('bhxh.selectClaimsFirst'));
      return;
    }
    message.loading(t('bhxh.validating'), 2);
    setTimeout(() => {
      message.success(t('bhxh.validateComplete', { passed: selectedRowKeys.length - 1, failed: 1 }));
    }, 2000);
  };

  const claimColumns: ColumnsType<BHXHClaim> = [
    {
      title: t('bhxh.patientCode'),
      dataIndex: 'patientCode',
      key: 'patientCode',
      width: 110,
      fixed: 'left',
      render: (val: string) => <Text strong>{val}</Text>,
    },
    {
      title: t('bhxh.patientName'),
      dataIndex: 'patientName',
      key: 'patientName',
      width: 150,
    },
    {
      title: t('bhxh.insuranceNumber'),
      dataIndex: 'insuranceNumber',
      key: 'insuranceNumber',
      width: 160,
      render: (val: string) => (
        <Text code style={{ fontSize: 12 }}>{val}</Text>
      ),
    },
    {
      title: t('bhxh.visitDate'),
      dataIndex: 'visitDate',
      key: 'visitDate',
      width: 110,
      render: (val: string) => formatDateTime(val),
    },
    {
      title: t('bhxh.diagnosis'),
      key: 'diagnosis',
      width: 200,
      render: (_: unknown, record: BHXHClaim) => (
        <Space direction="vertical" size={0}>
          <Text style={{ fontSize: 12 }}>{record.diagnosis}</Text>
          <Text code style={{ fontSize: 11 }}>{record.icdCode}</Text>
        </Space>
      ),
    },
    {
      title: t('bhxh.totalCost'),
      dataIndex: 'totalCost',
      key: 'totalCost',
      width: 130,
      align: 'right',
      render: (val: number) => formatCurrency(val),
    },
    {
      title: t('bhxh.bhxhCost'),
      dataIndex: 'bhxhCost',
      key: 'bhxhCost',
      width: 130,
      align: 'right',
      render: (val: number) => (
        <Text style={{ color: '#1677ff' }}>{formatCurrency(val)}</Text>
      ),
    },
    {
      title: t('bhxh.patientCost'),
      dataIndex: 'patientCost',
      key: 'patientCost',
      width: 120,
      align: 'right',
      render: (val: number) => formatCurrency(val),
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (val: BHXHClaimStatus) => (
        <Tag color={claimStatusColors[val]}>
          {t(`bhxh.claimStatus.${val}`)}
        </Tag>
      ),
    },
    {
      title: t('bhxh.rejectionReason'),
      dataIndex: 'rejectionReason',
      key: 'rejectionReason',
      width: 200,
      ellipsis: true,
      render: (val: string | undefined) =>
        val ? (
          <Text type="danger" style={{ fontSize: 12 }}>{val}</Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
  };

  const tabItems = [
    {
      key: 'batches',
      label: (
        <Space>
          <SafetyCertificateOutlined />
          {t('bhxh.batchTab')}
        </Space>
      ),
      children: (
        <Row gutter={[16, 16]}>
          {mockBHXHBatches.map((batch) => (
            <Col xs={24} sm={12} lg={8} key={batch.id}>
              <BHXHBatchCard batch={batch} />
            </Col>
          ))}
        </Row>
      ),
    },
    {
      key: 'claims',
      label: (
        <Space>
          <SendOutlined />
          {t('bhxh.claimsTab')}
        </Space>
      ),
      children: (
        <>
          {/* Filter Bar */}
          <Space style={{ marginBottom: 16 }} wrap>
            <Input
              placeholder={t('bhxh.searchPlaceholder')}
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 280 }}
              allowClear
            />
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 180 }}
              options={[
                { value: 'all', label: tCommon('all') },
                { value: 'draft', label: t('bhxh.claimStatus.draft') },
                { value: 'submitted', label: t('bhxh.claimStatus.submitted') },
                { value: 'accepted', label: t('bhxh.claimStatus.accepted') },
                { value: 'rejected', label: t('bhxh.claimStatus.rejected') },
                { value: 'needs_update', label: t('bhxh.claimStatus.needs_update') },
              ]}
            />
            <Button
              icon={<CheckCircleOutlined />}
              onClick={handleValidate}
              disabled={selectedRowKeys.length === 0}
            >
              {t('bhxh.validate')}
            </Button>
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSubmitBatch}
              disabled={selectedRowKeys.length === 0}
            >
              {t('bhxh.submitSelected', { count: selectedRowKeys.length })}
            </Button>
            <Button icon={<FileExcelOutlined />}>
              {t('bhxh.exportExcel')}
            </Button>
          </Space>

          <Table<BHXHClaim>
            rowSelection={rowSelection}
            columns={claimColumns}
            dataSource={filteredClaims}
            rowKey="id"
            size="middle"
            scroll={{ x: 1500 }}
            pagination={{
              pageSize: 20,
              showSizeChanger: true,
              showTotal: (total) => `${tCommon('total')}: ${total}`,
            }}
          />
        </>
      ),
    },
    {
      key: 'rejected',
      label: (
        <Space>
          <CloseCircleOutlined style={{ color: '#DC2626' }} />
          {t('bhxh.rejectedTab')}
        </Space>
      ),
      children: (
        <Table<BHXHClaim>
          columns={claimColumns}
          dataSource={mockBHXHClaims.filter((c) => c.status === 'rejected')}
          rowKey="id"
          size="middle"
          scroll={{ x: 1500 }}
          pagination={{
            pageSize: 20,
            showSizeChanger: true,
            showTotal: (total) => `${tCommon('total')}: ${total}`,
          }}
        />
      ),
    },
  ];

  // Summary stats
  const totalClaims = mockBHXHClaims.length;
  const acceptedCount = mockBHXHClaims.filter((c) => c.status === 'accepted').length;
  const rejectedCount = mockBHXHClaims.filter((c) => c.status === 'rejected').length;

  return (
    <div>
      <PageHeader
        title={t('bhxh.title')}
        breadcrumbs={[
          { title: tMenu('integration'), href: '/integration' },
          { title: t('bhxh.title') },
        ]}
        extra={
          <Button icon={<ReloadOutlined />}>
            {tCommon('refresh')}
          </Button>
        }
      />

      {/* KPI Summary */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title={t('bhxh.totalClaims')}
              value={totalClaims}
              prefix={<SafetyCertificateOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title={t('bhxh.claimStatus.accepted')}
              value={acceptedCount}
              prefix={<CheckCircleOutlined style={{ color: '#16A34A' }} />}
              valueStyle={{ color: '#16A34A' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title={t('bhxh.claimStatus.rejected')}
              value={rejectedCount}
              prefix={<CloseCircleOutlined style={{ color: '#DC2626' }} />}
              valueStyle={{ color: '#DC2626' }}
            />
          </Card>
        </Col>
      </Row>

      <Card>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
        />
      </Card>
    </div>
  );
}
