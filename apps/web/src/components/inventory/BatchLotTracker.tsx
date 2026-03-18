'use client';

import React from 'react';
import { Timeline, Tag, Typography } from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/lib/utils';
import type { BatchLot } from '@/types/inventory';

const { Text } = Typography;

interface BatchLotTrackerProps {
  batches: BatchLot[];
}

function getTimelineColor(status: BatchLot['expiryStatus']): string {
  switch (status) {
    case 'expired':
      return 'red';
    case 'expiring_soon':
      return '#EA580C';
    default:
      return 'green';
  }
}

function getTimelineIcon(status: BatchLot['expiryStatus']): React.ReactNode {
  switch (status) {
    case 'expired':
      return <CloseCircleOutlined style={{ color: '#DC2626' }} />;
    case 'expiring_soon':
      return <ClockCircleOutlined style={{ color: '#EA580C' }} />;
    default:
      return <CheckCircleOutlined style={{ color: '#16A34A' }} />;
  }
}

export function BatchLotTracker({ batches }: BatchLotTrackerProps) {
  const t = useTranslations('inventory');

  const sorted = [...batches].sort(
    (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
  );

  return (
    <Timeline
      items={sorted.map((batch) => ({
        color: getTimelineColor(batch.expiryStatus),
        dot: getTimelineIcon(batch.expiryStatus),
        children: (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Text strong style={{ fontFamily: 'monospace' }}>
                {batch.lotNumber}
              </Text>
              {batch.expiryStatus === 'expired' && (
                <Tag color="error">{t('expiredLabel')}</Tag>
              )}
              {batch.expiryStatus === 'expiring_soon' && (
                <Tag color="warning">
                  {t('daysUntilExpiry', { days: batch.daysUntilExpiry })}
                </Tag>
              )}
            </div>
            <Text type="secondary">
              {t('expiryDate')}: {formatDate(batch.expiryDate)} | {t('quantity')}:{' '}
              {batch.quantity.toLocaleString('vi-VN')} | {batch.warehouseName}
            </Text>
          </div>
        ),
      }))}
    />
  );
}
