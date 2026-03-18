'use client';

import React from 'react';
import { Tag, Progress, Tooltip } from 'antd';
import {
  CheckCircleOutlined,
  WarningOutlined,
  CloseCircleOutlined,
  StopOutlined,
  ArrowUpOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { StockLevel } from '@/types/inventory';

interface StockLevelIndicatorProps {
  level: StockLevel;
  currentStock: number;
  reorderPoint: number;
  maxStock: number;
  showBar?: boolean;
}

const levelConfig: Record<
  StockLevel,
  { color: string; icon: React.ReactNode; tagColor: string }
> = {
  in_stock: {
    color: '#16A34A',
    icon: <CheckCircleOutlined />,
    tagColor: 'success',
  },
  low_stock: {
    color: '#EA580C',
    icon: <WarningOutlined />,
    tagColor: 'warning',
  },
  out_of_stock: {
    color: '#1E293B',
    icon: <StopOutlined />,
    tagColor: 'default',
  },
  over_stock: {
    color: '#7C3AED',
    icon: <ArrowUpOutlined />,
    tagColor: 'purple',
  },
};

export function StockLevelIndicator({
  level,
  currentStock,
  reorderPoint,
  maxStock,
  showBar = false,
}: StockLevelIndicatorProps) {
  const t = useTranslations('inventory');
  const config = levelConfig[level];

  const labelMap: Record<StockLevel, string> = {
    in_stock: t('inStock'),
    low_stock: t('lowStock'),
    out_of_stock: t('outOfStock'),
    over_stock: t('overStock'),
  };

  const percent = maxStock > 0 ? Math.min((currentStock / maxStock) * 100, 120) : 0;

  return (
    <div className="flex flex-col gap-1">
      <Tag icon={config.icon} color={config.tagColor}>
        {labelMap[level]}
      </Tag>
      {showBar && (
        <Tooltip
          title={`${currentStock} / ${maxStock} (Min: ${reorderPoint})`}
        >
          <Progress
            percent={Math.min(percent, 100)}
            size="small"
            strokeColor={config.color}
            showInfo={false}
            style={{ width: 80 }}
          />
        </Tooltip>
      )}
    </div>
  );
}
