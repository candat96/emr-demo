'use client';

import React from 'react';
import { Tag, Tooltip } from 'antd';
import { WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { FallRiskLevel } from '@/types/nursing';

interface FallRiskBadgeProps {
  level: FallRiskLevel;
  score?: number;
  showScore?: boolean;
}

const RISK_CONFIG: Record<FallRiskLevel, { color: string; borderColor: string }> = {
  low: { color: '#F0FDF4', borderColor: '#16A34A' },
  moderate: { color: '#FEFCE8', borderColor: '#CA8A04' },
  high: { color: '#FEF2F2', borderColor: '#DC2626' },
};

export function FallRiskBadge({ level, score, showScore = true }: FallRiskBadgeProps) {
  const t = useTranslations('nursing');

  const config = RISK_CONFIG[level];
  const label = t(`fallRisk.levels.${level}`);

  return (
    <Tooltip title={`${t('fallRisk.title')} — ${label}${score !== undefined ? ` (${score} ${t('fallRisk.points')})` : ''}`}>
      <Tag
        icon={level !== 'low' ? <WarningOutlined /> : undefined}
        style={{
          backgroundColor: config.color,
          borderColor: config.borderColor,
          color: config.borderColor,
          fontWeight: 600,
          minHeight: 28,
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        {t('fallRisk.shortLabel')}: {label}
        {showScore && score !== undefined && ` (${score})`}
      </Tag>
    </Tooltip>
  );
}
