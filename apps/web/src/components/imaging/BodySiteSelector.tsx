'use client';

import React from 'react';
import { Select, Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { BodySite } from '@/types/imaging';
import { BODY_SITES } from '@/types/imaging';

const regionColors: Record<string, string> = {
  head: 'purple',
  chest: 'blue',
  abdomen: 'green',
  spine: 'orange',
  extremity: 'cyan',
  pelvis: 'magenta',
};

interface BodySiteSelectorProps {
  value?: string;
  onChange?: (value: string, bodySite: BodySite) => void;
}

export function BodySiteSelector({ value, onChange }: BodySiteSelectorProps) {
  const t = useTranslations('imaging');

  const groupedOptions = BODY_SITES.reduce<Record<string, BodySite[]>>((acc, site) => {
    const key = site.region;
    if (!acc[key]) acc[key] = [];
    acc[key].push(site);
    return acc;
  }, {});

  const handleChange = (selectedCode: string) => {
    const site = BODY_SITES.find((s) => s.code === selectedCode);
    if (site && onChange) {
      onChange(selectedCode, site);
    }
  };

  return (
    <Select
      value={value}
      onChange={handleChange}
      placeholder={t('newOrder.selectBodySite')}
      showSearch
      filterOption={(input, option) => {
        const site = BODY_SITES.find((s) => s.code === option?.value);
        if (!site) return false;
        const q = input.toLowerCase();
        return site.nameVi.toLowerCase().includes(q) || site.nameEn.toLowerCase().includes(q);
      }}
      style={{ width: '100%' }}
      optionLabelProp="label"
    >
      {Object.entries(groupedOptions).map(([region, sites]) => (
        <Select.OptGroup key={region} label={t(`bodySiteRegion.${region}`)}>
          {sites.map((site) => (
            <Select.Option key={site.code} value={site.code} label={site.nameVi}>
              <Tag color={regionColors[region]} style={{ marginRight: 8 }}>{site.nameVi}</Tag>
              <span style={{ color: '#888', fontSize: 12 }}>{site.nameEn}</span>
            </Select.Option>
          ))}
        </Select.OptGroup>
      ))}
    </Select>
  );
}
