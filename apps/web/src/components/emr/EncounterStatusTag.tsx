'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  EditOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { EncounterStatus, SOAPStatus } from '@/types/emr';

const statusConfig: Record<EncounterStatus, { color: string; icon: React.ReactNode }> = {
  draft: { color: 'default', icon: <EditOutlined /> },
  in_progress: { color: 'processing', icon: <SyncOutlined spin /> },
  completed: { color: 'success', icon: <CheckCircleOutlined /> },
  signed: { color: 'green', icon: <SafetyCertificateOutlined /> },
  amended: { color: 'warning', icon: <ExclamationCircleOutlined /> },
};

interface EncounterStatusTagProps {
  status: EncounterStatus;
}

export function EncounterStatusTag({ status }: EncounterStatusTagProps) {
  const t = useTranslations('emr.status');
  const config = statusConfig[status];

  return (
    <Tag color={config.color} icon={config.icon}>
      {t(status)}
    </Tag>
  );
}

// SOAP Note status tag
const soapStatusConfig: Record<SOAPStatus, { color: string }> = {
  draft: { color: 'gold' },
  final: { color: 'green' },
  amended: { color: 'orange' },
  locked: { color: 'default' },
};

interface SOAPStatusTagProps {
  status: SOAPStatus;
}

export function SOAPStatusTag({ status }: SOAPStatusTagProps) {
  const t = useTranslations('emr.soapStatus');
  const config = soapStatusConfig[status];

  return <Tag color={config.color}>{t(status)}</Tag>;
}
