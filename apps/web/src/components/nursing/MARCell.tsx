'use client';

import React from 'react';
import { Tooltip, Typography } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  PauseCircleOutlined,
  MinusCircleOutlined,
  ClockCircleOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { MARStatus } from '@/types/nursing';
import { formatDateTime } from '@/lib/utils';

const { Text } = Typography;

interface MARCellProps {
  status: MARStatus;
  scheduledTime: string;
  actualTime?: string;
  administeredByName?: string;
  holdReason?: string;
  refuseReason?: string;
  notes?: string;
  onClick?: () => void;
}

const STATUS_CONFIG: Record<MARStatus, { bg: string; color: string; icon: React.ReactNode; label: string }> = {
  scheduled: { bg: '#F1F5F9', color: '#64748B', icon: <ClockCircleOutlined />, label: 'scheduled' },
  given: { bg: '#F0FDF4', color: '#16A34A', icon: <CheckCircleOutlined />, label: 'given' },
  missed: { bg: '#FEF2F2', color: '#DC2626', icon: <CloseCircleOutlined />, label: 'missed' },
  refused: { bg: '#FFF7ED', color: '#EA580C', icon: <MinusCircleOutlined />, label: 'refused' },
  held: { bg: '#FEFCE8', color: '#CA8A04', icon: <PauseCircleOutlined />, label: 'held' },
  late: { bg: '#FEF2F2', color: '#DC2626', icon: <WarningOutlined />, label: 'late' },
};

export function MARCell({
  status,
  scheduledTime,
  actualTime,
  administeredByName,
  holdReason,
  refuseReason,
  notes,
  onClick,
}: MARCellProps) {
  const t = useTranslations('nursing');

  const config = STATUS_CONFIG[status];
  const time = actualTime || scheduledTime;
  const timeDisplay = new Date(time).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const tooltipContent = (
    <div>
      <div>{t(`mar.statuses.${config.label}`)}</div>
      <div>{t('mar.scheduledAt')}: {formatDateTime(scheduledTime)}</div>
      {actualTime && <div>{t('mar.actualAt')}: {formatDateTime(actualTime)}</div>}
      {administeredByName && <div>{t('mar.administeredBy')}: {administeredByName}</div>}
      {holdReason && <div>{t('mar.holdReason')}: {holdReason}</div>}
      {refuseReason && <div>{t('mar.refuseReason')}: {refuseReason}</div>}
      {notes && <div>{t('mar.notes')}: {notes}</div>}
    </div>
  );

  return (
    <Tooltip title={tooltipContent}>
      <div
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' && onClick) onClick(); }}
        aria-label={`${t(`mar.statuses.${config.label}`)} — ${timeDisplay}`}
        style={{
          backgroundColor: config.bg,
          border: `1px solid ${config.color}30`,
          borderRadius: 6,
          padding: '4px 8px',
          minWidth: 80,
          minHeight: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: onClick ? 'pointer' : 'default',
          transition: 'box-shadow 0.2s',
        }}
        className={onClick ? 'hover:shadow-md' : undefined}
      >
        <span style={{ color: config.color, fontSize: 16 }}>{config.icon}</span>
        <Text style={{ fontSize: 11, color: config.color, fontWeight: 500 }}>
          {timeDisplay}
        </Text>
      </div>
    </Tooltip>
  );
}
