'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  EditOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  SyncOutlined,
  CloseCircleOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { PrescriptionStatus } from '@/types/pharmacy';

interface PrescriptionStatusTagProps {
  status: PrescriptionStatus;
}

const statusConfig: Record<PrescriptionStatus, { color: string; icon: React.ReactNode }> = {
  draft: { color: 'default', icon: <EditOutlined /> },
  active: { color: 'processing', icon: <ClockCircleOutlined /> },
  approved: { color: 'blue', icon: <CheckCircleOutlined /> },
  dispensing: { color: 'orange', icon: <SyncOutlined spin /> },
  completed: { color: 'success', icon: <CheckCircleOutlined /> },
  cancelled: { color: 'default', icon: <StopOutlined /> },
  rejected: { color: 'error', icon: <CloseCircleOutlined /> },
};

export function PrescriptionStatusTag({ status }: PrescriptionStatusTagProps) {
  const t = useTranslations('pharmacy');
  const config = statusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(`status.${status}`)}
    </Tag>
  );
}
