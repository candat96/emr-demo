'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  Tag,
  Input,
  Select,
  Button,
  Space,
  Typography,
  Tabs,
} from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  PlusOutlined,
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  CheckOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { GoodsReceiptForm } from '@/components/inventory/GoodsReceiptForm';
import { formatCurrency, formatDate } from '@/lib/utils';
import { mockGoodsReceipts, mockWarehouses } from '@/mocks/inventory';
import type { GoodsReceipt, GoodsReceiptStatus } from '@/types/inventory';

const { Text } = Typography;

function ReceiptStatusTag({
  status,
  t,
}: {
  status: GoodsReceiptStatus;
  t: (key: string) => string;
}) {
  const config: Record<GoodsReceiptStatus, { color: string; label: string }> = {
    draft: { color: 'default', label: t('statusDraft') },
    pending: { color: 'warning', label: t('statusPending') },
    approved: { color: 'success', label: t('statusApproved') },
    rejected: { color: 'error', label: t('statusRejected') },
    cancelled: { color: 'default', label: t('statusCancelled') },
  };
  const c = config[status];
  return <Tag color={c.color}>{c.label}</Tag>;
}

export default function GoodsReceiptPage() {
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [activeTab, setActiveTab] = useState('list');
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<GoodsReceiptStatus | 'all'>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
  });

  const filtered = useMemo(() => {
    let results = [...mockGoodsReceipts];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (r) =>
          r.code.toLowerCase().includes(q) ||
          r.supplierName.toLowerCase().includes(q) ||
          r.invoiceNumber.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      results = results.filter((r) => r.status === statusFilter);
    }
    return results;
  }, [searchText, statusFilter]);

  const columns: ColumnsType<GoodsReceipt> = [
    {
      title: t('receiptCode'),
      dataIndex: 'code',
      key: 'code',
      width: 140,
      sorter: (a, b) => a.code.localeCompare(b.code),
      render: (code: string) => (
        <Text style={{ fontFamily: 'monospace', fontWeight: 500, color: '#1677ff' }}>
          {code}
        </Text>
      ),
    },
    {
      title: t('receiptDate'),
      dataIndex: 'receiptDate',
      key: 'receiptDate',
      width: 110,
      sorter: (a, b) =>
        new Date(a.receiptDate).getTime() - new Date(b.receiptDate).getTime(),
      render: (date: string) => formatDate(date),
    },
    {
      title: t('warehouse'),
      dataIndex: 'warehouseName',
      key: 'warehouseName',
      width: 130,
    },
    {
      title: t('supplier'),
      dataIndex: 'supplierName',
      key: 'supplierName',
      ellipsis: true,
    },
    {
      title: t('invoiceNumber'),
      dataIndex: 'invoiceNumber',
      key: 'invoiceNumber',
      width: 140,
      render: (val: string) => (
        <Text style={{ fontFamily: 'monospace' }}>{val}</Text>
      ),
    },
    {
      title: t('totalItemCount'),
      dataIndex: 'totalItems',
      key: 'totalItems',
      width: 80,
      align: 'center',
    },
    {
      title: t('totalAmount'),
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 140,
      sorter: (a, b) => a.totalAmount - b.totalAmount,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(val)}</Text>
      ),
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 110,
      render: (status: GoodsReceiptStatus) => (
        <ReceiptStatusTag status={status} t={t} />
      ),
    },
    {
      title: t('createdBy'),
      dataIndex: 'createdBy',
      key: 'createdBy',
      width: 130,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_: unknown, record: GoodsReceipt) => (
        <Space size="small">
          <Button type="text" size="small" icon={<EyeOutlined />} />
          {record.status === 'draft' && (
            <Button type="text" size="small" icon={<EditOutlined />} />
          )}
          {record.status === 'pending' && (
            <Button
              type="text"
              size="small"
              icon={<CheckOutlined />}
              style={{ color: '#16A34A' }}
            />
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={t('receipt')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('inventory'), href: '/inventory' },
          { title: t('receipt') },
        ]}
      />

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'list',
            label: t('receiptList'),
            children: (
              <div className="flex flex-col gap-4">
                {/* Filters */}
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <Space wrap>
                    <Input
                      placeholder={t('searchPlaceholder')}
                      prefix={<SearchOutlined />}
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      style={{ width: 280 }}
                      allowClear
                    />
                    <Select
                      value={statusFilter}
                      onChange={setStatusFilter}
                      style={{ width: 160 }}
                      options={[
                        { value: 'all', label: t('allStatuses') },
                        { value: 'draft', label: t('statusDraft') },
                        { value: 'pending', label: t('statusPending') },
                        { value: 'approved', label: t('statusApproved') },
                        { value: 'rejected', label: t('statusRejected') },
                        { value: 'cancelled', label: t('statusCancelled') },
                      ]}
                    />
                  </Space>
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setActiveTab('create')}
                  >
                    {t('createReceipt')}
                  </Button>
                </div>

                {/* Table */}
                <Table<GoodsReceipt>
                  columns={columns}
                  dataSource={filtered}
                  rowKey="id"
                  pagination={{
                    ...pagination,
                    showSizeChanger: true,
                    showTotal: (total, range) =>
                      `${range[0]}-${range[1]} / ${total}`,
                  }}
                  onChange={(p) => setPagination(p)}
                  scroll={{ x: 1300 }}
                  size="middle"
                />
              </div>
            ),
          },
          {
            key: 'create',
            label: t('createReceipt'),
            children: <GoodsReceiptForm />,
          },
        ]}
      />
    </div>
  );
}
