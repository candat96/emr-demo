'use client';

import React from 'react';
import { Card, Descriptions, Tag, Typography, Divider } from 'antd';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';

const { Text, Title } = Typography;

interface CoverageCalculatorProps {
  bhytCardNumber: string;
  bhytLevel: string;
  bhytRate: number;
  totalAmount: number;
  bhytAmount: number;
  patientAmount: number;
}

export function CoverageCalculator({
  bhytCardNumber,
  bhytLevel,
  bhytRate,
  totalAmount,
  bhytAmount,
  patientAmount,
}: CoverageCalculatorProps) {
  const t = useTranslations('billing');

  const rateColor = bhytRate >= 95 ? '#16A34A' : bhytRate >= 80 ? '#2563EB' : '#CA8A04';

  return (
    <Card
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SafetyCertificateOutlined style={{ color: '#16A34A' }} />
          <span>{t('coverage.title')}</span>
        </div>
      }
      size="small"
    >
      <Descriptions column={1} size="small" colon={false}>
        <Descriptions.Item label={t('coverage.cardNumber')}>
          <Text copyable style={{ fontFamily: 'monospace' }}>{bhytCardNumber}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('coverage.level')}>
          <Tag color="blue">{bhytLevel}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t('coverage.rate')}>
          <Tag color={rateColor === '#16A34A' ? 'green' : rateColor === '#2563EB' ? 'blue' : 'gold'}>
            {bhytRate}%
          </Tag>
        </Descriptions.Item>
      </Descriptions>

      <Divider style={{ margin: '12px 0' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <Text>{t('coverage.totalService')}:</Text>
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(totalAmount)}</Text>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <Text style={{ color: '#16A34A' }}>{t('coverage.bhytPays')}:</Text>
        <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>-{formatCurrency(bhytAmount)}</Text>
      </div>
      <Divider style={{ margin: '8px 0' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Text strong style={{ fontSize: 16 }}>{t('coverage.patientPays')}:</Text>
        <Title level={4} style={{ margin: 0, color: '#1677ff', fontFamily: 'monospace' }}>
          {formatCurrency(patientAmount)}
        </Title>
      </div>
    </Card>
  );
}
