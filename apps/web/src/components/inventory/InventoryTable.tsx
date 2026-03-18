'use client';

import React from 'react';
import { Table, Input, Select, Space, Typography } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import { SearchOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency, formatDate } from '@/lib/utils';
import { StockLevelIndicator } from './StockLevelIndicator';
import { ExpiryWarningBadge } from './ExpiryWarningBadge';
import type { StockItem, StockLevel } from '@/types/inventory';

interface InventoryTableProps {
  data: StockItem[];
  loading?: boolean;
  searchText: string;
  onSearchChange: (value: string) => void;
  warehouseFilter: string;
  onWarehouseChange: (value: string) => void;
  groupFilter: string;
  onGroupChange: (value: string) => void;
  statusFilter: StockLevel | 'all';
  onStatusChange: (value: StockLevel | 'all') => void;
  warehouseOptions: { value: string; label: string }[];
  groupOptions: { value: string; label: string }[];
  pagination: TablePaginationConfig;
  onPaginationChange: (pagination: TablePaginationConfig) => void;
}

const { Text } = Typography;

export function InventoryTable({
  data,
  loading,
  searchText,
  onSearchChange,
  warehouseFilter,
  onWarehouseChange,
  groupFilter,
  onGroupChange,
  statusFilter,
  onStatusChange,
  warehouseOptions,
  groupOptions,
  pagination,
  onPaginationChange,
}: InventoryTableProps) {
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');

  const columns: ColumnsType<StockItem> = [
    {
      title: t('itemCode'),
      dataIndex: 'code',
      key: 'code',
      width: 90,
      sorter: (a, b) => a.code.localeCompare(b.code),
      render: (code: string) => (
        <Text style={{ fontFamily: 'monospace', fontWeight: 500 }}>{code}</Text>
      ),
    },
    {
      title: t('itemName'),
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (_: string, record: StockItem) => (
        <div>
          <Text strong>{record.name}</Text>
          {record.brandName && (
            <div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {record.brandName}
              </Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('group'),
      dataIndex: 'groupLabel',
      key: 'groupLabel',
      width: 140,
      sorter: (a, b) => a.groupLabel.localeCompare(b.groupLabel),
    },
    {
      title: t('unitOfMeasure'),
      dataIndex: 'unitLabel',
      key: 'unitLabel',
      width: 80,
    },
    {
      title: t('currentStock'),
      dataIndex: 'currentStock',
      key: 'currentStock',
      width: 120,
      sorter: (a, b) => a.currentStock - b.currentStock,
      render: (stock: number, record: StockItem) => (
        <div className="flex flex-col items-start gap-1">
          <Text
            style={{ fontFamily: 'monospace', fontWeight: 600 }}
          >
            {stock.toLocaleString('vi-VN')}
          </Text>
          <StockLevelIndicator
            level={record.stockLevel}
            currentStock={record.currentStock}
            reorderPoint={record.reorderPoint}
            maxStock={record.maxStock}
            showBar
          />
        </div>
      ),
    },
    {
      title: t('reorderPoint'),
      dataIndex: 'reorderPoint',
      key: 'reorderPoint',
      width: 100,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>
          {val.toLocaleString('vi-VN')}
        </Text>
      ),
    },
    {
      title: t('stockValue'),
      dataIndex: 'stockValue',
      key: 'stockValue',
      width: 130,
      sorter: (a, b) => a.stockValue - b.stockValue,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>
          {formatCurrency(val)}
        </Text>
      ),
    },
    {
      title: t('nearestExpiry'),
      dataIndex: 'nearestExpiryDate',
      key: 'nearestExpiryDate',
      width: 160,
      sorter: (a, b) =>
        new Date(a.nearestExpiryDate || '2099-12-31').getTime() -
        new Date(b.nearestExpiryDate || '2099-12-31').getTime(),
      render: (date: string, record: StockItem) => {
        if (!date) return <Text type="secondary">—</Text>;
        return (
          <div className="flex flex-col gap-1">
            <Text style={{ fontFamily: 'monospace' }}>{formatDate(date)}</Text>
            <ExpiryWarningBadge status={record.expiryStatus} showDays={false} />
          </div>
        );
      },
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder={t('searchPlaceholder')}
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ width: 280 }}
          allowClear
        />
        <Select
          value={warehouseFilter}
          onChange={onWarehouseChange}
          style={{ width: 180 }}
          options={[
            { value: 'all', label: t('allWarehouses') },
            ...warehouseOptions,
          ]}
        />
        <Select
          value={groupFilter}
          onChange={onGroupChange}
          style={{ width: 180 }}
          options={[
            { value: 'all', label: t('allGroups') },
            ...groupOptions,
          ]}
        />
        <Select
          value={statusFilter}
          onChange={onStatusChange}
          style={{ width: 180 }}
          options={[
            { value: 'all', label: t('allStatuses') },
            { value: 'in_stock', label: t('inStock') },
            { value: 'low_stock', label: t('lowStock') },
            { value: 'out_of_stock', label: t('outOfStock') },
            { value: 'over_stock', label: t('overStock') },
          ]}
        />
      </div>

      {/* Table */}
      <Table<StockItem>
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} / ${total}`,
          pageSizeOptions: ['20', '50', '100'],
        }}
        onChange={(p) => onPaginationChange(p)}
        scroll={{ x: 1100 }}
        rowClassName={(record) => {
          if (record.stockLevel === 'out_of_stock') return 'border-l-4 border-l-slate-800';
          if (record.stockLevel === 'low_stock') return 'border-l-4 border-l-orange-500';
          return '';
        }}
        size="middle"
      />
    </div>
  );
}
