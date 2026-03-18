'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  ClockCircleOutlined,
  CalendarOutlined,
  CameraOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ImagingOrderStatus } from '@/types/imaging';

const statusConfig: Record<ImagingOrderStatus, { color: string; icon: React.ReactNode }> = {
  ordered: { color: 'blue', icon: <ClockCircleOutlined /> },
  scheduled: { color: 'purple', icon: <CalendarOutlined /> },
  in_progress: { color: 'orange', icon: <CameraOutlined /> },
  completed: { color: 'cyan', icon: <CheckCircleOutlined /> },
  reported: { color: 'green', icon: <FileTextOutlined /> },
  verified: { color: 'green', icon: <SafetyCertificateOutlined /> },
  cancelled: { color: 'default', icon: <CloseCircleOutlined /> },
};

interface ImagingStatusTagProps {
  status: ImagingOrderStatus;
}

export function ImagingStatusTag({ status }: ImagingStatusTagProps) {
  const t = useTranslations('imaging');
  const config = statusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(`orderStatus.${status}`)}
    </Tag>
  );
}
