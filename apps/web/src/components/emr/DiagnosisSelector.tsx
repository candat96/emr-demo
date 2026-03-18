'use client';

import React, { useState, useMemo } from 'react';
import { AutoComplete, Input, Tag, Typography, Space, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { searchICD10, getCommonICD10 } from '@/mocks/icd10';
import type { ICD10Code } from '@/types/emr';

interface DiagnosisSelectorProps {
  onSelect: (icd: ICD10Code) => void;
  placeholder?: string;
}

export function DiagnosisSelector({ onSelect, placeholder }: DiagnosisSelectorProps) {
  const t = useTranslations('emr.diagnosis');
  const [searchText, setSearchText] = useState('');
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (searchText.length < 2) {
      return getCommonICD10().slice(0, 10);
    }
    return searchICD10(searchText);
  }, [searchText]);

  const options = results.map((icd) => ({
    value: icd.code,
    label: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0' }}>
        <Tag color="blue" style={{ fontFamily: 'monospace', fontWeight: 700, minWidth: 50, textAlign: 'center' }}>
          {icd.code}
        </Tag>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13 }}>{icd.nameVi}</div>
          <Typography.Text type="secondary" style={{ fontSize: 11 }}>{icd.nameEn}</Typography.Text>
        </div>
        {icd.isCommon && <Tag color="green" style={{ fontSize: 10 }}>*</Tag>}
      </div>
    ),
    icd,
  }));

  return (
    <AutoComplete
      style={{ width: '100%' }}
      options={options}
      value={searchText}
      open={open}
      onFocus={() => setOpen(true)}
      onBlur={() => setTimeout(() => setOpen(false), 200)}
      onSearch={(val) => {
        setSearchText(val);
        setOpen(true);
      }}
      onSelect={(_value: string, option: { icd?: ICD10Code }) => {
        if (option.icd) {
          onSelect(option.icd);
          setSearchText('');
          setOpen(false);
        }
      }}
      notFoundContent={
        searchText.length >= 2 ? <Empty description={t('noDiagnosis')} image={Empty.PRESENTED_IMAGE_SIMPLE} /> : null
      }
    >
      <Input
        prefix={<SearchOutlined />}
        placeholder={placeholder || t('searchIcd')}
        allowClear
      />
    </AutoComplete>
  );
}
