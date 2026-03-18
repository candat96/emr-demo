'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  Card,
  Row,
  Col,
  Statistic,
  Select,
  Tabs,
  Button,
  Typography,
  Space,
  Dropdown,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import {
  CloseCircleOutlined,
  ClockCircleOutlined,
  WarningOutlined,
  MoreOutlined,
  DeleteOutlined,
  RollbackOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ExpiryWarningBadge } from '@/components/inventory/ExpiryWarningBadge';
import { BatchLotTracker } from '@/components/inventory/BatchLotTracker';
import { formatDate } from '@/lib/utils';
import { mockBatchLots, mockStockItems } from '@/mocks/inventory';
import type { BatchLot } from '@/types/inventory';

const { Text } = Typography;

export default function ExpiryManagementPage() {
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [filterDays, setFilterDays] = useState<number>(90);

  // Stats
  const stats = useMemo(() => {
    const expired = mockBatchLots.filter((b) => b.expiryStatus === 'expired');
    const within30 = mockBatchLots.filter(
      (b) => b.expiryStatus === 'expiring_soon' && b.daysUntilExpiry <= 30 && b.daysUntilExpiry > 0
    );
    const within60 = mockBatchLots.filter(
      (b) => b.expiryStatus === 'expiring_soon' && b.daysUntilExpiry <= 60 && b.daysUntilExpiry > 0
    );
    const within90 = mockBatchLots.filter(
      (b) => b.expiryStatus === 'expiring_soon' && b.daysUntilExpiry <= 90 && b.daysUntilExpiry > 0
    );
    return {
      expiredCount: expired.length,
      within30: within30.length,
      within60: within60.length,
      within90: within90.length,
    };
  }, []);

  // Expired items
  const expiredItems = useMemo(() => {
    return mockBatchLots
      .filter((b) => b.expiryStatus === 'expired')
      .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry);
  }, []);

  // Expiring soon items
  const expiringItems = useMemo(() => {
    return mockBatchLots
      .filter(
        (b) =>
          b.expiryStatus === 'expiring_soon' &&
          b.daysUntilExpiry > 0 &&
          b.daysUntilExpiry <= filterDays
      )
      .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry);
  }, [filterDays]);

  const actionMenuItems = (record: BatchLot): MenuProps['items'] => [
    {
      key: 'dispose',
      icon: <DeleteOutlined />,
      label: t('actionDispose'),
      onClick: () => message.info(`${t('actionDispose')}: ${record.lotNumber}`),
    },
    {
      key: 'return',
      icon: <RollbackOutlined />,
      label: t('actionReturnSupplier'),
      onClick: () =>
        message.info(`${t('actionReturnSupplier')}: ${record.lotNumber}`),
    },
  ];

  const columns: ColumnsType<BatchLot> = [
    {
      title: t('itemName'),
      key: 'itemName',
      render: (_: unknown, record: BatchLot) => {
        const item = mockStockItems.find((i) => i.id === record.stockItemId);
        return (
          <div>
            <Text strong>{item?.name ?? '—'}</Text>
            <div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {item?.code}
              </Text>
            </div>
          </div>
        );
      },
    },
    {
      title: t('lotNumber'),
      dataIndex: 'lotNumber',
      key: 'lotNumber',
      width: 140,
      render: (val: string) => (
        <Text style={{ fontFamily: 'monospace', fontWeight: 500 }}>{val}</Text>
      ),
    },
    {
      title: t('expiryDate'),
      dataIndex: 'expiryDate',
      key: 'expiryDate',
      width: 120,
      sorter: (a, b) =>
        new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime(),
      render: (date: string) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatDate(date)}</Text>
      ),
    },
    {
      title: tCommon('status'),
      key: 'status',
      width: 200,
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
      width: 100,
      render: (val: number) => val.toLocaleString('vi-VN'),
    },
    {
      title: t('warehouse'),
      dataIndex: 'warehouseName',
      key: 'warehouseName',
      width: 130,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 80,
      render: (_: unknown, record: BatchLot) => (
        <Dropdown menu={{ items: actionMenuItems(record) }} trigger={['click']}>
          <Button type="text" size="small" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  // Batches for timeline (all non-normal)
  const timelineBatches = useMemo(() => {
    return mockBatchLots
      .filter((b) => b.expiryStatus !== 'normal')
      .sort(
        (a, b) =>
          new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
      );
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={t('expiryManagement')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('inventory'), href: '/inventory' },
          { title: t('expiry') },
        ]}
      />

      {/* Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title={t('expired')}
              value={stats.expiredCount}
              valueStyle={{ color: '#DC2626' }}
              prefix={<CloseCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title={t('within30Days')}
              value={stats.within30}
              valueStyle={{ color: '#EF4444' }}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title={t('within60Days')}
              value={stats.within60}
              valueStyle={{ color: '#EA580C' }}
              prefix={<WarningOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title={t('within90Days')}
              value={stats.within90}
              valueStyle={{ color: '#CA8A04' }}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Tabs
        defaultActiveKey="expired"
        items={[
          {
            key: 'expired',
            label: (
              <span>
                <CloseCircleOutlined style={{ color: '#DC2626' }} />{' '}
                {t('expired')} ({expiredItems.length})
              </span>
            ),
            children: (
              <Table<BatchLot>
                columns={columns}
                dataSource={expiredItems}
                rowKey="id"
                pagination={false}
                size="middle"
                scroll={{ x: 900 }}
                locale={{
                  emptyText: t('noExpiredItems'),
                }}
              />
            ),
          },
          {
            key: 'expiring',
            label: (
              <span>
                <ClockCircleOutlined style={{ color: '#EA580C' }} />{' '}
                {t('expiringSoon')} ({expiringItems.length})
              </span>
            ),
            children: (
              <div className="flex flex-col gap-4">
                <Select
                  value={filterDays}
                  onChange={setFilterDays}
                  style={{ width: 200 }}
                  options={[
                    { value: 30, label: t('within30Days') },
                    { value: 60, label: t('within60Days') },
                    { value: 90, label: t('within90Days') },
                  ]}
                />
                <Table<BatchLot>
                  columns={columns}
                  dataSource={expiringItems}
                  rowKey="id"
                  pagination={false}
                  size="middle"
                  scroll={{ x: 900 }}
                  locale={{
                    emptyText: t('noExpiringItems'),
                  }}
                />
              </div>
            ),
          },
          {
            key: 'timeline',
            label: (
              <span>
                <ClockCircleOutlined /> {t('expiryTimeline')}
              </span>
            ),
            children: (
              <Card>
                <BatchLotTracker batches={timelineBatches} />
              </Card>
            ),
          },
        ]}
      />
    </div>
  );
}
