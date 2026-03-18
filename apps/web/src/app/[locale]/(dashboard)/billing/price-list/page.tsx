'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Select, Card, Row, Col, Tag, Typography, Switch, Space } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import { SearchOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { formatCurrency } from '@/lib/utils';
import { mockPriceListItems } from '@/mocks/priceList';
import type { PriceListItem, ServiceCategory } from '@/types/billing';
import { Button } from 'antd';

const { Text } = Typography;

const categoryColors: Record<ServiceCategory, string> = {
  consultation: 'blue',
  laboratory: 'cyan',
  imaging: 'geekblue',
  procedure: 'orange',
  surgery: 'red',
  bed: 'green',
  nursing: 'lime',
  supply: 'default',
  drug: 'purple',
  other: 'default',
};

export default function PriceListPage() {
  const router = useRouter();
  const t = useTranslations('billing');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ServiceCategory | 'all'>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 20 });

  const filtered = useMemo(() => {
    let results = [...mockPriceListItems];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (item) =>
          item.serviceName.toLowerCase().includes(q) ||
          item.serviceCode.toLowerCase().includes(q)
      );
    }
    if (categoryFilter !== 'all') {
      results = results.filter((item) => item.serviceCategory === categoryFilter);
    }
    return results;
  }, [searchText, categoryFilter]);

  const categoryOptions: { value: ServiceCategory | 'all'; label: string }[] = [
    { value: 'all', label: t('priceList.allCategories') },
    { value: 'consultation', label: t('serviceCategory.consultation') },
    { value: 'laboratory', label: t('serviceCategory.laboratory') },
    { value: 'imaging', label: t('serviceCategory.imaging') },
    { value: 'procedure', label: t('serviceCategory.procedure') },
    { value: 'bed', label: t('serviceCategory.bed') },
    { value: 'drug', label: t('serviceCategory.drug') },
    { value: 'supply', label: t('serviceCategory.supply') },
    { value: 'other', label: t('serviceCategory.other') },
  ];

  const columns: ColumnsType<PriceListItem> = [
    {
      title: t('priceList.serviceCode'),
      dataIndex: 'serviceCode',
      key: 'serviceCode',
      width: 120,
      render: (code: string) => <Text style={{ fontFamily: 'monospace' }}>{code}</Text>,
    },
    {
      title: t('priceList.serviceName'),
      dataIndex: 'serviceName',
      key: 'serviceName',
      width: 280,
      render: (name: string) => <Text strong>{name}</Text>,
    },
    {
      title: t('priceList.category'),
      dataIndex: 'serviceCategory',
      key: 'serviceCategory',
      width: 140,
      render: (cat: ServiceCategory) => (
        <Tag color={categoryColors[cat]}>{t(`serviceCategory.${cat}`)}</Tag>
      ),
    },
    {
      title: t('priceList.unit'),
      dataIndex: 'unit',
      key: 'unit',
      width: 80,
      align: 'center',
    },
    {
      title: t('priceList.unitPrice'),
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      width: 140,
      align: 'right',
      sorter: (a, b) => a.unitPrice - b.unitPrice,
      render: (price: number) => (
        <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(price)}</Text>
      ),
    },
    {
      title: t('priceList.bhytPrice'),
      dataIndex: 'bhytPrice',
      key: 'bhytPrice',
      width: 130,
      align: 'right',
      render: (price: number | undefined) =>
        price !== undefined ? (
          <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(price)}</Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: t('priceList.bhytRate'),
      dataIndex: 'bhytCopayRate',
      key: 'bhytCopayRate',
      width: 90,
      align: 'center',
      render: (rate: number | undefined) =>
        rate !== undefined ? <Tag color="green">{rate}%</Tag> : <Text type="secondary">-</Text>,
    },
    {
      title: tCommon('status'),
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      align: 'center',
      render: (active: boolean) => (
        <Tag color={active ? 'success' : 'default'}>
          {active ? tCommon('active') : tCommon('inactive')}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('priceList.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('billing'), href: '/billing' },
          { title: t('priceList.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/billing')}>
            {tCommon('back')}
          </Button>
        }
      />

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Input
              prefix={<SearchOutlined />}
              placeholder={t('priceList.searchPlaceholder')}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col>
            <Select
              value={categoryFilter}
              onChange={setCategoryFilter}
              style={{ width: 200 }}
              options={categoryOptions}
            />
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Card size="small">
        <Table<PriceListItem>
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
          scroll={{ x: 1200 }}
        />
      </Card>
    </div>
  );
}
