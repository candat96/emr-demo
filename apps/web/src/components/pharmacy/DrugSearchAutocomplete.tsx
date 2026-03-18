'use client';

import React, { useState, useMemo } from 'react';
import { AutoComplete, Input, Tag, Space, Typography } from 'antd';
import { SearchOutlined, MedicineBoxOutlined, LockOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { searchDrugs } from '@/mocks/drugs';
import { formatCurrency } from '@/lib/utils';
import type { Drug } from '@/types/pharmacy';

const { Text } = Typography;

interface DrugSearchAutocompleteProps {
  onSelect: (drug: Drug) => void;
  placeholder?: string;
  excludeDrugIds?: string[];
}

export function DrugSearchAutocomplete({
  onSelect,
  placeholder,
  excludeDrugIds = [],
}: DrugSearchAutocompleteProps) {
  const t = useTranslations('pharmacy');
  const [searchValue, setSearchValue] = useState('');

  const options = useMemo(() => {
    if (searchValue.length < 1) return [];
    const results = searchDrugs(searchValue).filter(
      (d) => !excludeDrugIds.includes(d.id)
    );
    return results.slice(0, 10).map((drug) => ({
      value: drug.id,
      label: (
        <div style={{ padding: '4px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              {drug.category === 'narcotic' ? (
                <LockOutlined style={{ color: '#cf1322' }} />
              ) : drug.category === 'psychotropic' ? (
                <LockOutlined style={{ color: '#722ed1' }} />
              ) : (
                <MedicineBoxOutlined style={{ color: '#1677ff' }} />
              )}
              <Text strong>{drug.innName} {drug.strength}</Text>
            </Space>
            <Space>
              {drug.bhytCovered && <Tag color="green">BHYT</Tag>}
              {drug.category === 'narcotic' && <Tag color="red">{t('catalog.narcotic')}</Tag>}
              {drug.category === 'psychotropic' && <Tag color="purple">{t('catalog.psychotropic')}</Tag>}
            </Space>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {drug.tradeName} | {drug.formLabel} | {drug.routeLabel}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              ATC: {drug.atcCode}
            </Text>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
            <Text
              style={{
                fontSize: 12,
                color:
                  drug.stockQuantity <= 0 ? '#cf1322'
                    : drug.stockQuantity <= drug.minStock ? '#d46b08'
                      : '#389e0d',
              }}
            >
              {t('catalog.stock')}: {drug.stockQuantity.toLocaleString()} {drug.unitLabel}
            </Text>
            <Text style={{ fontSize: 12 }}>
              {formatCurrency(drug.price)}/{drug.unitLabel}
            </Text>
          </div>
        </div>
      ),
      drug,
    }));
  }, [searchValue, excludeDrugIds, t]);

  return (
    <AutoComplete
      options={options}
      onSelect={(_value: string, option: { drug?: Drug }) => {
        if (option.drug) {
          onSelect(option.drug);
          setSearchValue('');
        }
      }}
      onSearch={setSearchValue}
      value={searchValue}
      style={{ width: '100%' }}
      popupMatchSelectWidth={600}
    >
      <Input
        prefix={<SearchOutlined />}
        placeholder={placeholder ?? t('searchDrug')}
        size="large"
        allowClear
      />
    </AutoComplete>
  );
}
