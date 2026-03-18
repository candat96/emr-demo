'use client';

import React from 'react';
import { Card, Tag, Descriptions, Typography } from 'antd';
import {
  SafetyCertificateOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined,
  BankOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/lib/utils';
import type { Insurance } from '@/types/patient';

const { Text } = Typography;

interface InsuranceCardProps {
  insurance: Insurance;
}

export function InsuranceCard({ insurance }: InsuranceCardProps) {
  const t = useTranslations('patients.insurance_card');

  const statusConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
    active: { color: 'green', icon: <CheckCircleOutlined />, label: t('active') },
    expired: { color: 'red', icon: <CloseCircleOutlined />, label: t('expired') },
    expiring_soon: { color: 'orange', icon: <WarningOutlined />, label: t('expiringSoon') },
    unverified: { color: 'default', icon: null, label: t('unverified') },
  };

  const status = statusConfig[insurance.status] ?? { color: 'default', icon: null, label: t('unverified') };

  return (
    <Card
      size="small"
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SafetyCertificateOutlined style={{ color: insurance.type === 'bhyt' ? '#1677ff' : '#722ed1' }} />
          <span>{insurance.type === 'bhyt' ? t('bhytTitle') : t('privateTitle', { provider: insurance.providerName ?? '' })}</span>
          {insurance.isPrimary && <Tag color="blue">{t('primary')}</Tag>}
        </div>
      }
      extra={
        <Tag color={status.color} icon={status.icon}>
          {status.label}
        </Tag>
      }
      style={{ marginBottom: 12 }}
    >
      <Descriptions column={2} size="small">
        <Descriptions.Item label={t('cardNumberLabel')}>
          <Text code copyable style={{ fontFamily: 'monospace' }}>
            {insurance.cardNumber}
          </Text>
        </Descriptions.Item>
        {insurance.registeredHospitalName && (
          <Descriptions.Item label={t('registeredHospitalLabel')}>
            <BankOutlined style={{ marginRight: 4 }} />
            {insurance.registeredHospitalName}
            {insurance.registeredHospitalCode && (
              <Text type="secondary" style={{ marginLeft: 4, fontFamily: 'monospace' }}>
                ({insurance.registeredHospitalCode})
              </Text>
            )}
          </Descriptions.Item>
        )}
        <Descriptions.Item label={t('validityLabel')}>
          {formatDate(insurance.effectiveDate)} - {formatDate(insurance.expiryDate)}
        </Descriptions.Item>
        {insurance.type === 'bhyt' && (
          <Descriptions.Item label={t('copayLabel')}>
            <Tag color={insurance.copayRate === 0 ? 'green' : insurance.copayRate <= 5 ? 'blue' : 'default'}>
              {insurance.copayRate}%
            </Tag>
          </Descriptions.Item>
        )}
      </Descriptions>
    </Card>
  );
}
