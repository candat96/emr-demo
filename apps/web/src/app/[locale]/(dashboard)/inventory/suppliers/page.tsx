'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  Input,
  Select,
  Button,
  Tag,
  Rate,
  Typography,
  Drawer,
  Space,
} from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  PlusOutlined,
  SearchOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { SupplierCard } from '@/components/inventory/SupplierCard';
import { formatDate } from '@/lib/utils';
import { mockSuppliers } from '@/mocks/inventory';
import type { Supplier, SupplierStatus } from '@/types/inventory';

const { Text } = Typography;

function SupplierStatusTag({
  status,
  t,
}: {
  status: SupplierStatus;
  t: (key: string) => string;
}) {
  const config: Record<SupplierStatus, { color: string; label: string }> = {
    active: { color: 'success', label: t('supplierStatusActive') },
    suspended: { color: 'warning', label: t('supplierStatusSuspended') },
    terminated: { color: 'default', label: t('supplierStatusTerminated') },
  };
  const c = config[status];
  return <Tag color={c.color}>{c.label}</Tag>;
}

export default function SuppliersPage() {
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<SupplierStatus | 'all'>('all');
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
  });

  const filtered = useMemo(() => {
    let results = [...mockSuppliers];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.taxCode.toLowerCase().includes(q) ||
          s.contactPerson.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      results = results.filter((s) => s.status === statusFilter);
    }
    return results;
  }, [searchText, statusFilter]);

  const handleViewDetail = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setDrawerOpen(true);
  };

  const columns: ColumnsType<Supplier> = [
    {
      title: t('supplierName'),
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name: string, record: Supplier) => (
        <div>
          <Text strong>{name}</Text>
          <div>
            <Text type="secondary" style={{ fontSize: 12, fontFamily: 'monospace' }}>
              {record.code}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: t('taxCode'),
      dataIndex: 'taxCode',
      key: 'taxCode',
      width: 130,
      render: (val: string) => (
        <Text style={{ fontFamily: 'monospace' }}>{val}</Text>
      ),
    },
    {
      title: t('address'),
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
      width: 250,
    },
    {
      title: t('phone'),
      dataIndex: 'phone',
      key: 'phone',
      width: 140,
    },
    {
      title: t('email'),
      dataIndex: 'email',
      key: 'email',
      width: 200,
      render: (email: string) => (
        <a href={`mailto:${email}`}>{email}</a>
      ),
    },
    {
      title: t('totalOrders'),
      dataIndex: 'totalOrders',
      key: 'totalOrders',
      width: 100,
      align: 'center',
      sorter: (a, b) => a.totalOrders - b.totalOrders,
    },
    {
      title: t('rating'),
      dataIndex: 'rating',
      key: 'rating',
      width: 150,
      sorter: (a, b) => a.rating - b.rating,
      render: (val: number) => <Rate disabled allowHalf value={val} style={{ fontSize: 14 }} />,
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: SupplierStatus) => (
        <SupplierStatusTag status={status} t={t} />
      ),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_: unknown, record: Supplier) => (
        <Button
          type="text"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetail(record)}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={t('suppliers')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('inventory'), href: '/inventory' },
          { title: t('suppliers') },
        ]}
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <Space wrap>
          <Input
            placeholder={t('searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            allowClear
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: t('allStatuses') },
              { value: 'active', label: t('supplierStatusActive') },
              { value: 'suspended', label: t('supplierStatusSuspended') },
              { value: 'terminated', label: t('supplierStatusTerminated') },
            ]}
          />
        </Space>
        <Button type="primary" icon={<PlusOutlined />}>
          {t('addSupplier')}
        </Button>
      </div>

      {/* Table */}
      <Table<Supplier>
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

      {/* Detail Drawer */}
      <Drawer
        title={t('supplierDetail')}
        placement="right"
        width={520}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {selectedSupplier && <SupplierCard supplier={selectedSupplier} />}
      </Drawer>
    </div>
  );
}
