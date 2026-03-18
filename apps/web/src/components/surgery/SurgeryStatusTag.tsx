'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  ClockCircleOutlined,
  MedicineBoxOutlined,
  PlayCircleOutlined,
  HeartOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { SurgeryStatus } from '@/types/surgery';

const statusConfig: Record<SurgeryStatus, { color: string; icon: React.ReactNode }> = {
  scheduled: { color: 'blue', icon: <ClockCircleOutlined /> },
  pre_op: { color: 'purple', icon: <MedicineBoxOutlined /> },
  in_progress: { color: 'green', icon: <PlayCircleOutlined /> },
  recovery: { color: 'orange', icon: <HeartOutlined /> },
  completed: { color: 'default', icon: <CheckCircleOutlined /> },
  cancelled: { color: 'red', icon: <CloseCircleOutlined /> },
};

interface SurgeryStatusTagProps {
  status: SurgeryStatus;
}

export function SurgeryStatusTag({ status }: SurgeryStatusTagProps) {
  const t = useTranslations('surgery');
  const config = statusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(`status.${status}`)}
    </Tag>
  );
}
