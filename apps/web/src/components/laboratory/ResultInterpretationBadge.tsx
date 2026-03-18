'use client';

import React from 'react';
import { Tag } from 'antd';
import { WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ResultInterpretation } from '@/types/laboratory';
import { INTERPRETATION_COLORS } from '@/types/laboratory';

interface ResultInterpretationBadgeProps {
  interpretation: ResultInterpretation | null;
  showLabel?: boolean;
}

export function ResultInterpretationBadge({ interpretation, showLabel = true }: ResultInterpretationBadgeProps) {
  const t = useTranslations('laboratory');

  if (!interpretation) {
    return <Tag>{t('interpretation.pending')}</Tag>;
  }

  const config = INTERPRETATION_COLORS[interpretation];
  const isCritical = interpretation === 'LL' || interpretation === 'HH';

  const labelMap: Record<ResultInterpretation, string> = {
    N: t('interpretation.normal'),
    L: t('interpretation.low'),
    H: t('interpretation.high'),
    LL: t('interpretation.criticalLow'),
    HH: t('interpretation.criticalHigh'),
    A: t('interpretation.abnormal'),
  };

  return (
    <Tag
      color={config.color}
      style={{
        fontWeight: isCritical ? 700 : 600,
        fontSize: isCritical ? 13 : 12,
      }}
      icon={isCritical ? <WarningOutlined /> : undefined}
    >
      {showLabel ? labelMap[interpretation] : interpretation}
    </Tag>
  );
}
