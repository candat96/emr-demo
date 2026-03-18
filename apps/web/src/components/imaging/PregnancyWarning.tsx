'use client';

import React from 'react';
import { Alert, Radio, Space, Typography } from 'antd';
import { WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';

const { Text } = Typography;

interface PregnancyWarningProps {
  patientGender: 'male' | 'female' | 'other';
  patientAge: number;
  hasRadiation: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

export function PregnancyWarning({ patientGender, patientAge, hasRadiation, value, onChange }: PregnancyWarningProps) {
  const t = useTranslations('imaging');

  // Only show for female patients of childbearing age with radiation procedures
  const shouldShow = patientGender === 'female' && patientAge >= 15 && patientAge <= 55 && hasRadiation;

  if (!shouldShow) return null;

  return (
    <Alert
      type="warning"
      showIcon
      icon={<WarningOutlined style={{ fontSize: 18 }} />}
      message={
        <Text strong style={{ color: '#D97706' }}>
          {t('pregnancyWarning.title')}
        </Text>
      }
      description={
        <div style={{ marginTop: 8 }}>
          <Text>{t('pregnancyWarning.description', { age: patientAge })}</Text>
          <Radio.Group
            value={value}
            onChange={(e) => onChange?.(e.target.value as string)}
            style={{ marginTop: 12, display: 'block' }}
          >
            <Space direction="vertical">
              <Radio value="not_pregnant">{t('pregnancyWarning.notPregnant')}</Radio>
              <Radio value="informed_risk">{t('pregnancyWarning.informedRisk')}</Radio>
              <Radio value="pregnant_emergency">{t('pregnancyWarning.pregnantEmergency')}</Radio>
            </Space>
          </Radio.Group>
        </div>
      }
      style={{
        borderLeft: '4px solid #D97706',
        marginBottom: 16,
      }}
    />
  );
}
