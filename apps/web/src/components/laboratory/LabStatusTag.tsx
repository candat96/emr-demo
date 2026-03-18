'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  ClockCircleOutlined,
  ExperimentOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SendOutlined,
  InboxOutlined,
  FileDoneOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { LabOrderStatus, SpecimenStatus } from '@/types/laboratory';

// ----------------------------------------------------------
// Lab Order Status Tag
// ----------------------------------------------------------

const orderStatusConfig: Record<LabOrderStatus, { color: string; icon: React.ReactNode }> = {
  ordered: { color: 'blue', icon: <ClockCircleOutlined /> },
  collected: { color: 'purple', icon: <InboxOutlined /> },
  received: { color: 'purple', icon: <InboxOutlined /> },
  processing: { color: 'orange', icon: <ExperimentOutlined /> },
  resulted: { color: 'gold', icon: <FileDoneOutlined /> },
  verified: { color: 'gold', icon: <SafetyCertificateOutlined /> },
  approved: { color: 'green', icon: <CheckCircleOutlined /> },
  cancelled: { color: 'default', icon: <CloseCircleOutlined /> },
};

interface LabOrderStatusTagProps {
  status: LabOrderStatus;
}

export function LabOrderStatusTag({ status }: LabOrderStatusTagProps) {
  const t = useTranslations('laboratory');
  const config = orderStatusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(`orderStatus.${status}`)}
    </Tag>
  );
}

// ----------------------------------------------------------
// Specimen Status Tag
// ----------------------------------------------------------

const specimenStatusConfig: Record<SpecimenStatus, { color: string; icon: React.ReactNode }> = {
  pending: { color: 'default', icon: <ClockCircleOutlined /> },
  collected: { color: 'blue', icon: <InboxOutlined /> },
  in_transit: { color: 'gold', icon: <SendOutlined /> },
  received: { color: 'purple', icon: <InboxOutlined /> },
  processing: { color: 'orange', icon: <ExperimentOutlined /> },
  completed: { color: 'green', icon: <CheckCircleOutlined /> },
  rejected: { color: 'red', icon: <CloseCircleOutlined /> },
};

interface SpecimenStatusTagProps {
  status: SpecimenStatus;
}

export function SpecimenStatusTag({ status }: SpecimenStatusTagProps) {
  const t = useTranslations('laboratory');
  const config = specimenStatusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(`specimenStatus.${status}`)}
    </Tag>
  );
}
