'use client';

import React, { useState, useMemo } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Typography,
  Select,
  Button,
  Space,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  InboxOutlined,
  WarningOutlined,
  StopOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  DollarOutlined,
  ArrowDownOutlined,
  ArrowUpOutlined,
  SwapOutlined,
  PlusCircleOutlined,
  MinusCircleOutlined,
  DeleteOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { StockLevelIndicator } from '@/components/inventory/StockLevelIndicator';
import { ExpiryWarningBadge } from '@/components/inventory/ExpiryWarningBadge';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';
import {
  mockStockItems,
  mockBatchLots,
  mockTransactions,
  mockWarehouses,
} from '@/mocks/inventory';
import type { StockItem, StockTransaction, BatchLot, MovementType } from '@/types/inventory';

const { Text, Title } = Typography;

function MovementTypeTag({ type, t }: { type: MovementType; t: (key: string) => string }) {
  const config: Record<MovementType, { color: string; icon: React.ReactNode; label: string }> = {
    receipt: { color: 'blue', icon: <ArrowDownOutlined />, label: t('movementTypeReceipt') },
    issue: { color: 'orange', icon: <ArrowUpOutlined />, label: t('movementTypeIssue') },
    transfer: { color: 'purple', icon: <SwapOutlined />, label: t('movementTypeTransfer') },
    adjustment_up: { color: 'green', icon: <PlusCircleOutlined />, label: t('movementTypeAdjustUp') },
    adjustment_down: { color: 'red', icon: <MinusCircleOutlined />, label: t('movementTypeAdjustDown') },
    disposal: { color: 'default', icon: <DeleteOutlined />, label: t('movementTypeDisposal') },
  };
  const c = config[type];
  return (
    <Tag icon={c.icon} color={c.color}>
      {c.label}
    </Tag>
  );
}

export default function InventoryDashboardPage() {
  const router = useRouter();
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  // Stats computed from mock data
  const stats = useMemo(() => {
    const totalItems = mockStockItems.length;
    const lowStock = mockStockItems.filter((i) => i.stockLevel === 'low_stock').length;
    const outOfStock = mockStockItems.filter((i) => i.stockLevel === 'out_of_stock').length;
    const expiringSoon = mockBatchLots.filter((b) => b.expiryStatus === 'expiring_soon').length;
    const expired = mockBatchLots.filter((b) => b.expiryStatus === 'expired').length;
    const totalValue = mockStockItems.reduce((sum, i) => sum + i.stockValue, 0);
    return { totalItems, lowStock, outOfStock, expiringSoon, expired, totalValue };
  }, []);

  // Low stock items (top 5)
  const lowStockItems = useMemo(() => {
    return mockStockItems
      .filter((i) => i.stockLevel === 'low_stock' || i.stockLevel === 'out_of_stock')
      .sort((a, b) => a.currentStock - b.currentStock)
      .slice(0, 5);
  }, []);

  // Expiring soon batches (top 5)
  const expiringBatches = useMemo(() => {
    return mockBatchLots
      .filter((b) => b.expiryStatus === 'expiring_soon' || b.expiryStatus === 'expired')
      .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry)
      .slice(0, 5);
  }, []);

  // Low stock table columns
  const lowStockColumns: ColumnsType<StockItem> = [
    {
      title: t('itemName'),
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: StockItem) => (
        <div>
          <Text strong>{name}</Text>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.code}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: t('currentStock'),
      dataIndex: 'currentStock',
      key: 'currentStock',
      width: 100,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace', fontWeight: 600 }}>
          {val.toLocaleString('vi-VN')}
        </Text>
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
      title: t('stockLevel'),
      key: 'stockLevel',
      width: 120,
      render: (_: unknown, record: StockItem) => (
        <StockLevelIndicator
          level={record.stockLevel}
          currentStock={record.currentStock}
          reorderPoint={record.reorderPoint}
          maxStock={record.maxStock}
        />
      ),
    },
    {
      title: t('warehouse'),
      dataIndex: 'warehouseName',
      key: 'warehouseName',
      width: 120,
    },
  ];

  // Expiring soon table columns
  const expiryColumns: ColumnsType<BatchLot> = [
    {
      title: t('itemName'),
      key: 'itemName',
      render: (_: unknown, record: BatchLot) => {
        const item = mockStockItems.find((i) => i.id === record.stockItemId);
        return (
          <div>
            <Text strong>{item?.name ?? '—'}</Text>
            <div>
              <Text type="secondary" style={{ fontSize: 12, fontFamily: 'monospace' }}>
                {record.lotNumber}
              </Text>
            </div>
          </div>
        );
      },
    },
    {
      title: t('expiryDate'),
      dataIndex: 'expiryDate',
      key: 'expiryDate',
      width: 120,
      render: (date: string) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatDate(date)}</Text>
      ),
    },
    {
      title: '',
      key: 'badge',
      width: 180,
      render: (_: unknown, record: BatchLot) => (
        <ExpiryWarningBadge
          status={record.expiryStatus}
          daysUntilExpiry={record.daysUntilExpiry}
        />
      ),
    },
    {
      title: t('quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      width: 80,
      render: (val: number) => val.toLocaleString('vi-VN'),
    },
    {
      title: t('warehouse'),
      dataIndex: 'warehouseName',
      key: 'warehouseName',
      width: 120,
    },
  ];

  // Transaction table columns
  const transactionColumns: ColumnsType<StockTransaction> = [
    {
      title: t('transactionTime'),
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 150,
      render: (ts: string) => (
        <Text style={{ fontSize: 12 }}>{formatDateTime(ts)}</Text>
      ),
    },
    {
      title: tCommon('status'),
      dataIndex: 'movementType',
      key: 'movementType',
      width: 150,
      render: (type: MovementType) => <MovementTypeTag type={type} t={t} />,
    },
    {
      title: t('documentCode'),
      dataIndex: 'documentCode',
      key: 'documentCode',
      width: 140,
      render: (code: string) => (
        <Text style={{ fontFamily: 'monospace', color: '#1677ff' }}>{code}</Text>
      ),
    },
    {
      title: t('itemName'),
      key: 'stockItemName',
      render: (_: unknown, record: StockTransaction) => (
        <div>
          <Text>{record.stockItemName}</Text>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.stockItemCode}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: t('quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (val: number) => (
        <Text
          style={{
            fontFamily: 'monospace',
            fontWeight: 600,
            color: val > 0 ? '#16A34A' : '#DC2626',
          }}
        >
          {val > 0 ? '+' : ''}
          {val.toLocaleString('vi-VN')}
        </Text>
      ),
    },
    {
      title: t('warehouse'),
      dataIndex: 'warehouseName',
      key: 'warehouseName',
      width: 120,
    },
    {
      title: t('performedBy'),
      dataIndex: 'performedBy',
      key: 'performedBy',
      width: 140,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={t('dashboard')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('inventory') },
        ]}
      />

      {/* KPI Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={4}>
          <Card hoverable size="small">
            <Statistic
              title={t('totalItems')}
              value={stats.totalItems}
              prefix={<InboxOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card hoverable size="small" onClick={() => router.push('/inventory/expiry')}>
            <Statistic
              title={t('lowStock')}
              value={stats.lowStock}
              valueStyle={{ color: '#EA580C' }}
              prefix={<WarningOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card hoverable size="small">
            <Statistic
              title={t('outOfStock')}
              value={stats.outOfStock}
              valueStyle={{ color: '#1E293B' }}
              prefix={<StopOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card hoverable size="small" onClick={() => router.push('/inventory/expiry')}>
            <Statistic
              title={t('expiringSoon')}
              value={stats.expiringSoon}
              valueStyle={{ color: '#CA8A04' }}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card hoverable size="small" onClick={() => router.push('/inventory/expiry')}>
            <Statistic
              title={t('expired')}
              value={stats.expired}
              valueStyle={{ color: '#DC2626' }}
              prefix={<CloseCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card hoverable size="small">
            <Statistic
              title={t('totalStockValue')}
              value={stats.totalValue}
              precision={0}
              prefix={<DollarOutlined style={{ color: '#1677ff' }} />}
              formatter={(val) => formatCurrency(val as number)}
            />
          </Card>
        </Col>
      </Row>

      {/* Alert Tables */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            title={t('expiringSoonItems')}
            size="small"
            extra={
              <Button
                type="link"
                size="small"
                onClick={() => router.push('/inventory/expiry')}
              >
                {t('viewAll')} <RightOutlined />
              </Button>
            }
          >
            <Table<BatchLot>
              columns={expiryColumns}
              dataSource={expiringBatches}
              rowKey="id"
              pagination={false}
              size="small"
              scroll={{ x: 600 }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            title={t('lowStockItems')}
            size="small"
            extra={
              <Button type="link" size="small">
                {t('viewAll')} <RightOutlined />
              </Button>
            }
          >
            <Table<StockItem>
              columns={lowStockColumns}
              dataSource={lowStockItems}
              rowKey="id"
              pagination={false}
              size="small"
              scroll={{ x: 500 }}
            />
          </Card>
        </Col>
      </Row>

      {/* Recent Transactions */}
      <Card title={t('recentTransactions')} size="small">
        <Table<StockTransaction>
          columns={transactionColumns}
          dataSource={mockTransactions}
          rowKey="id"
          pagination={false}
          size="small"
          scroll={{ x: 900 }}
        />
      </Card>
    </div>
  );
}
