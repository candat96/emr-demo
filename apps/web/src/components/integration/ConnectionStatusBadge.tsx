'use client';

import React from 'react';
import { Badge } from 'antd';
import { useTranslations } from 'next-intl';
import type { EndpointStatus } from '@/types/integration';

const statusConfig: Record<EndpointStatus, { color: string; antStatus: 'success' | 'error' | 'warning' | 'default' }> = {
  connected: { color: '#16A34A', antStatus: 'success' },
  disconnected: { color: '#DC2626', antStatus: 'error' },
  error: { color: '#DC2626', antStatus: 'error' },
  maintenance: { color: '#6B7280', antStatus: 'default' },
};

interface ConnectionStatusBadgeProps {
  status: EndpointStatus;
  showText?: boolean;
}

export function ConnectionStatusBadge({ status, showText = true }: ConnectionStatusBadgeProps) {
  const t = useTranslations('integration');
  const config = statusConfig[status];

  return (
    <Badge
      status={config.antStatus}
      text={showText ? t(`endpointStatus.${status}`) : undefined}
      style={{ fontWeight: 500 }}
    />
  );
}
