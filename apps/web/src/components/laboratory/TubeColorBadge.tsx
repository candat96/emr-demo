'use client';

import React from 'react';
import { Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import type { TubeType } from '@/types/laboratory';
import { TUBE_COLORS } from '@/types/laboratory';

const { Text } = Typography;

interface TubeColorBadgeProps {
  tubeType: TubeType;
  count?: number;
  showLabel?: boolean;
}

export function TubeColorBadge({ tubeType, count = 1, showLabel = true }: TubeColorBadgeProps) {
  const t = useTranslations('laboratory');
  const config = TUBE_COLORS[tubeType];

  const labelMap: Record<TubeType, string> = {
    edta: t('tubeType.edta'),
    serum_sst: t('tubeType.serum_sst'),
    heparin: t('tubeType.heparin'),
    citrate: t('tubeType.citrate'),
    fluoride: t('tubeType.fluoride'),
    heparin_lithium: t('tubeType.heparin_lithium'),
    no_additive: t('tubeType.no_additive'),
  };

  return (
    <Space size={6}>
      <span
        style={{
          display: 'inline-block',
          width: 14,
          height: 14,
          borderRadius: '50%',
          backgroundColor: config.color,
          border: '1px solid rgba(0,0,0,0.1)',
          flexShrink: 0,
        }}
        role="img"
        aria-label={config.nameEn}
      />
      {showLabel && (
        <Text style={{ fontSize: 13 }}>
          {labelMap[tubeType]}
          {count > 1 && ` x${count}`}
        </Text>
      )}
    </Space>
  );
}
