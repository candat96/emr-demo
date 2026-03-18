'use client';

import React from 'react';
import { Badge } from 'antd';
import { useTranslations } from 'next-intl';
import type { ORStatus } from '@/types/surgery';

const statusConfig: Record<ORStatus, { color: string }> = {
  available: { color: '#16A34A' },
  in_use: { color: '#DC2626' },
  cleaning: { color: '#CA8A04' },
  maintenance: { color: '#EA580C' },
};

interface ORStatusBadgeProps {
  status: ORStatus;
}

export function ORStatusBadge({ status }: ORStatusBadgeProps) {
  const t = useTranslations('surgery');
  const config = statusConfig[status];

  return (
    <Badge
      color={config.color}
      text={
        <span style={{ color: config.color, fontWeight: 600 }}>
          {t(`orStatus.${status}`)}
        </span>
      }
    />
  );
}
