'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Select, Card, Tag, Space, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SearchOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { TubeColorBadge } from '@/components/laboratory/TubeColorBadge';
import { mockLabTests, labTestCategories } from '@/mocks/labTests';
import { formatCurrency } from '@/lib/utils';
import type { LabTest, LabTestCategory } from '@/types/laboratory';

const { Text } = Typography;

export default function LabCatalogPage() {
  const t = useTranslations('laboratory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<LabTestCategory | 'all'>('all');

  const filteredTests = useMemo(() => {
    let results = mockLabTests.filter((te) => !te.isPanel);

    if (categoryFilter !== 'all') {
      results = results.filter((te) => te.category === categoryFilter);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (te) =>
          te.code.toLowerCase().includes(q) ||
          te.loincCode.toLowerCase().includes(q) ||
          te.nameVi.toLowerCase().includes(q) ||
          te.nameEn.toLowerCase().includes(q),
      );
    }
    return results;
  }, [searchText, categoryFilter]);

  const categoryColorMap: Record<LabTestCategory, string> = {
    hematology: 'purple',
    biochemistry: 'blue',
    coagulation: 'cyan',
    urinalysis: 'gold',
    immunology: 'magenta',
    serology: 'orange',
    endocrine: 'green',
    microbiology: 'lime',
    tumor_marker: 'red',
  };

  const columns: ColumnsType<LabTest> = [
    {
      title: t('catalog.code'),
      dataIndex: 'code',
      key: 'code',
      width: 90,
      render: (code: string) => <Text strong code>{code}</Text>,
    },
    {
      title: t('catalog.loincCode'),
      dataIndex: 'loincCode',
      key: 'loincCode',
      width: 100,
      render: (code: string) => <Text code style={{ fontSize: 12 }}>{code}</Text>,
    },
    {
      title: t('catalog.nameVi'),
      dataIndex: 'nameVi',
      key: 'nameVi',
      width: 220,
      render: (name: string) => <Text strong>{name}</Text>,
    },
    {
      title: t('catalog.nameEn'),
      dataIndex: 'nameEn',
      key: 'nameEn',
      width: 220,
      render: (name: string) => <Text type="secondary">{name}</Text>,
    },
    {
      title: t('catalog.category'),
      dataIndex: 'category',
      key: 'category',
      width: 120,
      render: (cat: LabTestCategory) => (
        <Tag color={categoryColorMap[cat]}>
          {t(`category.${cat}`)}
        </Tag>
      ),
    },
    {
      title: t('catalog.specimen'),
      key: 'specimen',
      width: 140,
      render: (_, record) => <TubeColorBadge tubeType={record.tubeType} />,
    },
    {
      title: t('catalog.unit'),
      dataIndex: 'unit',
      key: 'unit',
      width: 80,
    },
    {
      title: t('catalog.refRange'),
      key: 'refRange',
      width: 140,
      render: (_, record) => {
        const { low, high } = record.referenceRange;
        if (low === null && high === null) return '-';
        return (
          <Text type="secondary">
            {low ?? ''} - {high ?? ''} {record.unit}
          </Text>
        );
      },
    },
    {
      title: t('catalog.price'),
      dataIndex: 'price',
      key: 'price',
      width: 110,
      align: 'right',
      render: (price: number) => <Text>{formatCurrency(price)}</Text>,
    },
    {
      title: t('catalog.priceInsurance'),
      dataIndex: 'priceInsurance',
      key: 'priceInsurance',
      width: 110,
      align: 'right',
      render: (price: number) => <Text type="secondary">{formatCurrency(price)}</Text>,
    },
    {
      title: t('catalog.status'),
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'green' : 'default'}>
          {isActive ? tCommon('active') : tCommon('inactive')}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('catalog.title')}
        breadcrumbs={[
          { title: tMenu('laboratory'), href: '/laboratory' },
          { title: t('catalog.title') },
        ]}
      />

      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder={t('catalog.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 320 }}
            allowClear
          />
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            style={{ width: 180 }}
            options={[
              { value: 'all', label: t('catalog.allCategories') },
              ...labTestCategories.map((cat) => ({
                value: cat.key,
                label: t(`category.${cat.key}`),
              })),
            ]}
          />
        </Space>
      </Card>

      <Card>
        <Table
          dataSource={filteredTests}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 20, showSizeChanger: true }}
          scroll={{ x: 1500 }}
          size="small"
        />
      </Card>
    </div>
  );
}
