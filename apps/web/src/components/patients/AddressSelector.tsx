'use client';

import React from 'react';
import { Cascader } from 'antd';
import { mockProvinces, mockDistricts, mockWards } from '@/mocks/address';

interface AddressSelectorProps {
  value?: string[];
  onChange?: (value: string[], labels: string[]) => void;
  placeholder?: string;
  style?: React.CSSProperties;
}

interface CascaderOption {
  value: string;
  label: string;
  children?: CascaderOption[];
}

function buildCascaderOptions(): CascaderOption[] {
  return mockProvinces.map((province) => ({
    value: province.code,
    label: province.name,
    children: mockDistricts
      .filter((d) => d.provinceCode === province.code)
      .map((district) => ({
        value: district.code,
        label: district.name,
        children: mockWards
          .filter((w) => w.districtCode === district.code)
          .map((ward) => ({
            value: ward.code,
            label: ward.name,
          })),
      })),
  }));
}

const cascaderOptions = buildCascaderOptions();

export function AddressSelector({ value, onChange, placeholder, style }: AddressSelectorProps) {
  return (
    <Cascader
      options={cascaderOptions}
      value={value}
      onChange={(val, selectedOptions) => {
        const labels = (selectedOptions as CascaderOption[]).map((o) => o.label);
        onChange?.(val as string[], labels);
      }}
      placeholder={placeholder ?? 'Chon Tinh/TP > Quan/Huyen > Phuong/Xa'}
      showSearch={{
        filter: (inputValue: string, path: CascaderOption[]) =>
          path.some((option) =>
            option.label.toLowerCase().includes(inputValue.toLowerCase()),
          ),
      }}
      style={style ?? { width: '100%' }}
      expandTrigger="hover"
    />
  );
}
