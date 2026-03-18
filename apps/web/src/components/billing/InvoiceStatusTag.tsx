'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  EditOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  RollbackOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { InvoiceStatus } from '@/types/billing';

interface InvoiceStatusTagProps {
  status: InvoiceStatus;
}

const statusConfig: Record<InvoiceStatus, { color: string; icon: React.ReactNode }> = {
  draft: { color: 'default', icon: <EditOutlined /> },
  pending: { color: 'processing', icon: <ClockCircleOutlined /> },
  paid: { color: 'success', icon: <CheckCircleOutlined /> },
  partially_paid: { color: 'warning', icon: <ExclamationCircleOutlined /> },
  refunded: { color: 'purple', icon: <RollbackOutlined /> },
  cancelled: { color: 'error', icon: <StopOutlined /> },
};

export function InvoiceStatusTag({ status }: InvoiceStatusTagProps) {
  const t = useTranslations('billing');
  const config = statusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(`status.${status}`)}
    </Tag>
  );
}
