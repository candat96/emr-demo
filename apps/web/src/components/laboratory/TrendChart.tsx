'use client';

import React from 'react';
import { Card, Typography, Empty } from 'antd';
import { useTranslations } from 'next-intl';

const { Text } = Typography;

interface TrendDataPoint {
  date: string;
  value: number;
}

interface TrendChartProps {
  title: string;
  data: TrendDataPoint[];
  unit: string;
  refLow?: number | null;
  refHigh?: number | null;
}

export function TrendChart({ title, data, unit, refLow, refHigh }: TrendChartProps) {
  const t = useTranslations('laboratory');

  if (data.length === 0) {
    return (
      <Card size="small" title={title}>
        <Empty description={t('trendChart.noData')} />
      </Card>
    );
  }

  const values = data.map((d) => d.value);
  const allValues = [...values];
  if (refLow !== null && refLow !== undefined) allValues.push(refLow);
  if (refHigh !== null && refHigh !== undefined) allValues.push(refHigh);
  const minVal = Math.min(...allValues) * 0.85;
  const maxVal = Math.max(...allValues) * 1.15;
  const range = maxVal - minVal || 1;

  const chartWidth = 500;
  const chartHeight = 180;
  const paddingX = 40;
  const paddingY = 20;
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingY * 2;

  const points = data.map((d, i) => ({
    x: paddingX + (i / Math.max(data.length - 1, 1)) * innerWidth,
    y: paddingY + (1 - (d.value - minVal) / range) * innerHeight,
    value: d.value,
    date: d.date,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  const refLowY = refLow !== null && refLow !== undefined
    ? paddingY + (1 - (refLow - minVal) / range) * innerHeight
    : null;
  const refHighY = refHigh !== null && refHigh !== undefined
    ? paddingY + (1 - (refHigh - minVal) / range) * innerHeight
    : null;

  return (
    <Card size="small" title={title}>
      <svg width={chartWidth} height={chartHeight + 30} viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`}>
        {/* Reference range background */}
        {refLowY !== null && refHighY !== null && (
          <rect
            x={paddingX}
            y={refHighY}
            width={innerWidth}
            height={refLowY - refHighY}
            fill="#F0FDF4"
            opacity={0.6}
          />
        )}

        {/* Reference lines */}
        {refHighY !== null && (
          <>
            <line x1={paddingX} y1={refHighY} x2={chartWidth - paddingX} y2={refHighY} stroke="#BBF7D0" strokeDasharray="4 4" />
            <text x={paddingX - 4} y={refHighY + 4} textAnchor="end" fontSize={10} fill="#16A34A">{refHigh}</text>
          </>
        )}
        {refLowY !== null && (
          <>
            <line x1={paddingX} y1={refLowY} x2={chartWidth - paddingX} y2={refLowY} stroke="#BBF7D0" strokeDasharray="4 4" />
            <text x={paddingX - 4} y={refLowY + 4} textAnchor="end" fontSize={10} fill="#16A34A">{refLow}</text>
          </>
        )}

        {/* Line */}
        <path d={linePath} fill="none" stroke="#1677ff" strokeWidth={2} />

        {/* Points */}
        {points.map((p, i) => {
          const isAboveRef = refHigh !== null && refHigh !== undefined && p.value > refHigh;
          const isBelowRef = refLow !== null && refLow !== undefined && p.value < refLow;
          const pointColor = isAboveRef || isBelowRef ? '#DC2626' : '#1677ff';

          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={4} fill={pointColor} stroke="#fff" strokeWidth={2} />
              <text x={p.x} y={p.y - 8} textAnchor="middle" fontSize={10} fill={pointColor} fontWeight={600}>
                {p.value}
              </text>
              <text x={p.x} y={chartHeight + 15} textAnchor="middle" fontSize={9} fill="#94A3B8">
                {p.date}
              </text>
            </g>
          );
        })}
      </svg>
      <Text type="secondary" style={{ fontSize: 12, display: 'block', textAlign: 'right' }}>
        {t('trendChart.unit')}: {unit}
      </Text>
    </Card>
  );
}
