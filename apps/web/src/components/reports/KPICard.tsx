'use client';

import React from 'react';
import { Card, Statistic, Tooltip } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, MinusOutlined } from '@ant-design/icons';
import type { KPICard as KPICardType } from '@/types/reports';

interface KPICardProps {
  kpi: KPICardType;
  label: string;
  formatValue?: (value: number) => string;
}

function SparklineMini({ data, color }: { data: number[]; color: string }) {
  if (!data || data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 24;
  const padding = 2;

  const points = data
    .map((v, i) => {
      const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((v - min) / range) * (height - 2 * padding);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block', marginTop: 4 }}
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KPICardComponent({ kpi, label, formatValue }: KPICardProps) {
  const trendIcon =
    kpi.trend === 'up' ? (
      <ArrowUpOutlined />
    ) : kpi.trend === 'down' ? (
      <ArrowDownOutlined />
    ) : (
      <MinusOutlined />
    );

  const trendColor =
    kpi.trend === 'up' ? '#52c41a' : kpi.trend === 'down' ? '#ff4d4f' : '#8c8c8c';

  const displayValue = formatValue ? formatValue(kpi.value) : kpi.value;

  return (
    <Card hoverable size="small" style={{ height: '100%' }}>
      <Statistic
        title={label}
        value={typeof displayValue === 'string' ? displayValue : kpi.value}
        suffix={kpi.suffix}
        valueStyle={{ color: kpi.color ?? '#1677ff', fontSize: 28, fontWeight: 700 }}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 4,
        }}
      >
        <Tooltip title={`${kpi.changePercent > 0 ? '+' : ''}${kpi.changePercent}%`}>
          <span style={{ color: trendColor, fontSize: 13 }}>
            {trendIcon}{' '}
            {Math.abs(kpi.changePercent)}%
          </span>
        </Tooltip>
        {kpi.sparklineData && (
          <SparklineMini data={kpi.sparklineData} color={kpi.color ?? '#1677ff'} />
        )}
      </div>
    </Card>
  );
}
