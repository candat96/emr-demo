'use client';

import React from 'react';
import { Tooltip } from 'antd';
import { useTranslations } from 'next-intl';
import type { ConnectionQuality } from '@/types/telemedicine';
import { getConnectionQualityColor, getConnectionQualityBars } from '@/mocks/telemedicineData';

interface ConnectionQualityBarProps {
  quality: ConnectionQuality;
  showLabel?: boolean;
  size?: 'small' | 'default';
}

export function ConnectionQualityBar({
  quality,
  showLabel = true,
  size = 'default',
}: ConnectionQualityBarProps) {
  const t = useTranslations('telemedicine.connectionQuality');
  const totalBars = 5;
  const activeBars = getConnectionQualityBars(quality);
  const color = getConnectionQualityColor(quality);
  const barHeight = size === 'small' ? 10 : 16;
  const barWidth = size === 'small' ? 3 : 4;
  const gap = size === 'small' ? 1 : 2;

  return (
    <Tooltip title={`${t('label')}: ${t(quality)}`}>
      <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap }}>
        {Array.from({ length: totalBars }, (_, i) => {
          const heightPercent = ((i + 1) / totalBars) * 100;
          const isActive = i < activeBars;
          return (
            <div
              key={i}
              style={{
                width: barWidth,
                height: (barHeight * heightPercent) / 100,
                borderRadius: 1,
                backgroundColor: isActive ? color : '#d9d9d9',
                transition: 'background-color 0.3s',
              }}
            />
          );
        })}
        {showLabel && (
          <span
            style={{
              marginLeft: 4,
              fontSize: size === 'small' ? 11 : 12,
              color,
              fontWeight: 500,
              lineHeight: 1,
            }}
          >
            {t(quality)}
          </span>
        )}
      </div>
    </Tooltip>
  );
}
