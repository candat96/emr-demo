'use client';

import React from 'react';
import { Tag } from 'antd';
import { useTranslations } from 'next-intl';
import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  PlayCircleOutlined,
  StopOutlined,
  WarningOutlined,
  LoginOutlined,
  ScheduleOutlined,
} from '@ant-design/icons';
import type { AppointmentStatus } from '@/types/appointment';
import { appointmentStatusConfig } from '@/types/appointment';

const statusIcons: Record<AppointmentStatus, React.ReactNode> = {
  scheduled: <ClockCircleOutlined />,
  confirmed: <CheckCircleOutlined />,
  checked_in: <LoginOutlined />,
  in_progress: <PlayCircleOutlined />,
  completed: <ScheduleOutlined />,
  cancelled: <StopOutlined />,
  no_show: <WarningOutlined />,
};

interface AppointmentStatusTagProps {
  status: AppointmentStatus;
  showIcon?: boolean;
}

export function AppointmentStatusTag({ status, showIcon = true }: AppointmentStatusTagProps) {
  const t = useTranslations();
  const config = appointmentStatusConfig[status];
  return (
    <Tag
      color={config.color}
      icon={showIcon ? statusIcons[status] : undefined}
    >
      {t(config.label)}
    </Tag>
  );
}
