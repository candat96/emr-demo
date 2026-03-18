'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Select, Card, Tag, Typography, Space, Button } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  SearchOutlined,
  MedicineBoxOutlined,
  LockOutlined,
  CheckCircleOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { DrugInfoDrawer } from '@/components/pharmacy/DrugInfoCard';
import { formatCurrency } from '@/lib/utils';
import { mockDrugs, searchDrugs } from '@/mocks/drugs';
import type { Drug, DrugCategory } from '@/types/pharmacy';

const { Text } = Typography;

export default function DrugCatalogPage() {
  const t = useTranslations('pharmacy');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<DrugCategory | 'all'>('all');
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 15 });

  const filtered = useMemo(() => {
    let results = searchText ? searchDrugs(searchText) : [...mockDrugs];
    if (categoryFilter !== 'all') {
      results = results.filter((d) => d.category === categoryFilter);
    }
    return results;
  }, [searchText, categoryFilter]);

  const categoryConfig: Record<DrugCategory, { color: string }> = {
    normal: { color: 'blue' },
    antibiotic: { color: 'orange' },
    narcotic: { color: 'red' },
    psychotropic: { color: 'purple' },
    controlled: { color: 'volcano' },
  };

  const columns: ColumnsType<Drug> = [
    {
      title: t('catalog.drugName'),
      key: 'innName',
      width: 200,
      render: (_: unknown, record: Drug) => (
        <div>
          <Space>
            {record.category === 'narcotic' ? (
              <LockOutlined style={{ color: '#cf1322' }} />
            ) : record.category === 'psychotropic' ? (
              <LockOutlined style={{ color: '#722ed1' }} />
            ) : (
              <MedicineBoxOutlined style={{ color: '#1677ff' }} />
            )}
            <Text strong>{record.innName}</Text>
          </Space>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>{record.tradeName}</Text>
        </div>
      ),
    },
    {
      title: t('catalog.strength'),
      dataIndex: 'strength',
      key: 'strength',
      width: 100,
      render: (s: string) => <Text code>{s}</Text>,
    },
    {
      title: t('catalog.form'),
      dataIndex: 'formLabel',
      key: 'form',
      width: 140,
    },
    {
      title: t('catalog.atcCode'),
      dataIndex: 'atcCode',
      key: 'atcCode',
      width: 110,
      render: (code: string) => <Text code style={{ fontSize: 12 }}>{code}</Text>,
    },
    {
      title: t('catalog.manufacturer'),
      key: 'manufacturer',
      width: 160,
      render: (_: unknown, record: Drug) => (
        <div>
          <Text>{record.manufacturer}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 11 }}>{record.country}</Text>
        </div>
      ),
    },
    {
      title: t('catalog.category'),
      dataIndex: 'category',
      key: 'category',
      width: 110,
      render: (cat: DrugCategory) => (
        <Tag color={categoryConfig[cat]?.color}>{t(`catalog.${cat}`)}</Tag>
      ),
    },
    {
      title: t('catalog.price'),
      dataIndex: 'price',
      key: 'price',
      width: 120,
      align: 'right',
      render: (price: number, record: Drug) => (
        <div>
          <Text>{formatCurrency(price)}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 11 }}>/{record.unitLabel}</Text>
        </div>
      ),
      sorter: (a: Drug, b: Drug) => a.price - b.price,
    },
    {
      title: t('catalog.bhytCovered'),
      key: 'bhyt',
      width: 80,
      align: 'center',
      render: (_: unknown, record: Drug) =>
        record.bhytCovered ? (
          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 16 }} />
        ) : (
          <Text type="secondary">&mdash;</Text>
        ),
      filters: [
        { text: 'BHYT', value: true },
        { text: 'Non-BHYT', value: false },
      ],
      onFilter: (value: boolean | React.Key, record: Drug) => record.bhytCovered === value,
    },
    {
      title: t('catalog.stock'),
      key: 'stock',
      width: 120,
      render: (_: unknown, record: Drug) => {
        const color =
          record.stockQuantity <= 0 ? 'red'
            : record.stockQuantity <= record.minStock ? 'orange'
              : 'green';
        const label =
          record.stockQuantity <= 0 ? t('catalog.stockOut')
            : record.stockQuantity <= record.minStock ? t('catalog.stockLow')
              : t('catalog.stockAvailable');
        return (
          <div>
            <Tag color={color}>{record.stockQuantity.toLocaleString()}</Tag>
            <br />
            <Text type="secondary" style={{ fontSize: 11 }}>{label}</Text>
          </div>
        );
      },
      sorter: (a: Drug, b: Drug) => a.stockQuantity - b.stockQuantity,
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: (_: unknown, record: Drug) => (
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => {
            setSelectedDrug(record);
            setDrawerOpen(true);
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('catalog.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('pharmacy'), href: '/pharmacy' },
          { title: t('catalog.title') },
        ]}
      />

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space size="middle" wrap>
          <Input
            prefix={<SearchOutlined />}
            placeholder={t('catalog.searchPlaceholder')}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            style={{ width: 360 }}
          />
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            style={{ width: 180 }}
            options={[
              { value: 'all', label: t('catalog.allCategories') },
              { value: 'normal', label: t('catalog.normal') },
              { value: 'antibiotic', label: t('catalog.antibiotic') },
              { value: 'narcotic', label: t('catalog.narcotic') },
              { value: 'psychotropic', label: t('catalog.psychotropic') },
              { value: 'controlled', label: t('catalog.controlled') },
            ]}
          />
          <Text type="secondary">
            {filtered.length} {t('catalog.title').toLowerCase()}
          </Text>
        </Space>
      </Card>

      {/* Table */}
      <Card size="small">
        <Table<Drug>
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          pagination={{
            ...pagination,
            total: filtered.length,
            showSizeChanger: true,
            pageSizeOptions: ['10', '15', '25', '50'],
          }}
          onChange={(p) => setPagination(p)}
          size="small"
          scroll={{ x: 1300 }}
        />
      </Card>

      {/* Drug detail drawer */}
      <DrugInfoDrawer
        drug={selectedDrug}
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedDrug(null);
        }}
      />
    </div>
  );
}
