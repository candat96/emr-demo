'use client';

import React from 'react';
import { Select, Tag, Typography, Space } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { mockClinicalTemplates } from '@/mocks/encounters';
import type { ClinicalTemplate } from '@/types/emr';

interface ClinicalTemplateSelectorProps {
  value?: string;
  onChange?: (templateId: string | undefined, template?: ClinicalTemplate) => void;
}

export function ClinicalTemplateSelector({ value, onChange }: ClinicalTemplateSelectorProps) {
  const t = useTranslations('emr.template');

  const options = [
    {
      value: '',
      label: (
        <Typography.Text type="secondary">{t('noTemplate')}</Typography.Text>
      ),
    },
    ...mockClinicalTemplates
      .filter((tpl) => tpl.isActive)
      .map((tpl) => ({
        value: tpl.id,
        label: (
          <Space size={4}>
            <FileTextOutlined />
            <span>{tpl.name}</span>
            <Tag color="blue" style={{ fontSize: 10 }}>{tpl.specialty}</Tag>
            <Tag style={{ fontSize: 10 }}>
              {t(tpl.level as 'system' | 'facility' | 'personal')}
            </Tag>
          </Space>
        ),
      })),
  ];

  return (
    <Select
      value={value || ''}
      onChange={(val) => {
        const template = mockClinicalTemplates.find((t) => t.id === val);
        onChange?.(val || undefined, template);
      }}
      options={options}
      style={{ minWidth: 250 }}
      placeholder={t('selectTemplate')}
      size="small"
    />
  );
}
