'use client';

import React from 'react';
import { Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { ConsentStatus } from '@/types/compliance';

const statusConfig: Record<ConsentStatus, { color: string }> = {
  active: { color: 'green' },
  expired: { color: 'red' },
  revoked: { color: 'volcano' },
  pending: { color: 'gold' },
};

interface ConsentStatusBadgeProps {
  status: ConsentStatus;
}

export function ConsentStatusBadge({ status }: ConsentStatusBadgeProps) {
  const t = useTranslations('compliance.consent.statuses');
  const config = statusConfig[status];

  return <Tag color={config.color}>{t(status)}</Tag>;
}
