'use client';

import React from 'react';
import { Alert, Typography, Tag, Descriptions } from 'antd';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { DrugAllergyAlert } from '@/types/pharmacy';

const { Text } = Typography;

interface AllergyAlertProps {
  alert: DrugAllergyAlert;
}

export function AllergyAlertCard({ alert }: AllergyAlertProps) {
  const t = useTranslations('pharmacy');

  const severityType =
    alert.allergySeverity === 'severe' ? 'error'
      : alert.allergySeverity === 'moderate' ? 'warning'
        : 'info';

  const severityLabel =
    alert.allergySeverity === 'severe' ? t('allergy.severe')
      : alert.allergySeverity === 'moderate' ? t('allergy.moderate')
        : alert.allergySeverity === 'mild' ? t('allergy.mild')
          : t('allergy.intolerance');

  const matchLabel =
    alert.matchType === 'exact' ? t('allergy.exact')
      : alert.matchType === 'class' ? t('allergy.class')
        : t('allergy.crossReactivity');

  return (
    <Alert
      type={severityType}
      showIcon
      icon={<SafetyCertificateOutlined />}
      message={
        <Text strong>
          <Tag color={severityType === 'error' ? 'red' : severityType === 'warning' ? 'orange' : 'blue'}>
            {severityLabel}
          </Tag>
          {alert.drugName}
        </Text>
      }
      description={
        <div>
          <Descriptions size="small" column={1} style={{ marginTop: 8 }}>
            <Descriptions.Item label={t('allergy.drugPrescribed')}>
              <Text strong>{alert.drugName}</Text> ({alert.drugAtcCode})
            </Descriptions.Item>
            <Descriptions.Item label={t('allergy.allergenRecorded')}>
              <Text type="danger" strong>{alert.allergenName}</Text> &mdash; {alert.reaction} ({alert.recordedDate})
            </Descriptions.Item>
            <Descriptions.Item label={t('allergy.matchType')}>
              <Tag>{matchLabel}</Tag>
            </Descriptions.Item>
          </Descriptions>
          <div style={{ marginTop: 8 }}>{alert.description}</div>
          <div style={{ marginTop: 8 }}>
            <Text strong>{t('allergy.suggestion')}:</Text> {alert.suggestion}
          </div>
        </div>
      }
      style={{ marginBottom: 12 }}
    />
  );
}
