'use client';

import React from 'react';
import { DatePicker, Space, Select } from 'antd';
import { useTranslations } from 'next-intl';
import type { DateRangePreset } from '@/types/reports';

const { RangePicker } = DatePicker;

interface DateRangeSelectorProps {
  onPresetChange?: (preset: DateRangePreset) => void;
  onRangeChange?: (dates: [string, string] | null) => void;
}

export function DateRangeSelector({ onPresetChange, onRangeChange }: DateRangeSelectorProps) {
  const t = useTranslations('reports');

  const presetOptions: { value: DateRangePreset; label: string }[] = [
    { value: 'today', label: t('dateRange.today') },
    { value: 'yesterday', label: t('dateRange.yesterday') },
    { value: 'last7days', label: t('dateRange.last7days') },
    { value: 'last30days', label: t('dateRange.last30days') },
    { value: 'thisMonth', label: t('dateRange.thisMonth') },
    { value: 'lastMonth', label: t('dateRange.lastMonth') },
    { value: 'thisQuarter', label: t('dateRange.thisQuarter') },
    { value: 'thisYear', label: t('dateRange.thisYear') },
  ];

  return (
    <Space wrap>
      <Select
        defaultValue={'today' as DateRangePreset}
        options={presetOptions}
        style={{ width: 160 }}
        onChange={(val) => onPresetChange?.(val)}
      />
      <RangePicker
        format="DD/MM/YYYY"
        onChange={(_dates, dateStrings) => {
          if (dateStrings[0] && dateStrings[1]) {
            onRangeChange?.([dateStrings[0], dateStrings[1]]);
          } else {
            onRangeChange?.(null);
          }
        }}
      />
    </Space>
  );
}
