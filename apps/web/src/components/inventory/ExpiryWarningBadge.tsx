'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ExpiryStatus } from '@/types/inventory';

interface ExpiryWarningBadgeProps {
  status: ExpiryStatus;
  daysUntilExpiry?: number;
  showDays?: boolean;
}

export function ExpiryWarningBadge({
  status,
  daysUntilExpiry,
  showDays = true,
}: ExpiryWarningBadgeProps) {
  const t = useTranslations('inventory');

  if (status === 'expired') {
    return (
      <Tag icon={<CloseCircleOutlined />} color="error">
        {t('expiredLabel')}
        {showDays && daysUntilExpiry !== undefined && (
          <span className="ml-1">
            ({t('expiredDaysAgo', { days: Math.abs(daysUntilExpiry) })})
          </span>
        )}
      </Tag>
    );
  }

  if (status === 'expiring_soon') {
    return (
      <Tag icon={<ClockCircleOutlined />} color="warning">
        {t('expiringSoonLabel')}
        {showDays && daysUntilExpiry !== undefined && (
          <span className="ml-1">
            ({t('daysUntilExpiry', { days: daysUntilExpiry })})
          </span>
        )}
      </Tag>
    );
  }

  return (
    <Tag icon={<CheckCircleOutlined />} color="success">
      {t('normalLabel')}
    </Tag>
  );
}
