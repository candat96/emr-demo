'use client';

import React from 'react';
import type { ChartDataPoint } from '@/types/reports';

interface SimpleLineChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  color?: string;
  showDots?: boolean;
  showArea?: boolean;
  showLabels?: boolean;
}

export function SimpleLineChart({
  data,
  width = 600,
  height = 280,
  color = '#1677ff',
  showDots = true,
  showArea = false,
  showLabels = true,
}: SimpleLineChartProps) {
  if (!data || data.length < 2) return null;

  const paddingLeft = 50;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = showLabels ? 40 : 20;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const values = data.map((d) => d.value);
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values);
  const range = maxValue - minValue || 1;

  const getX = (i: number) =>
    paddingLeft + (i / (data.length - 1)) * chartWidth;
  const getY = (v: number) =>
    paddingTop + chartHeight - ((v - minValue) / range) * chartHeight;

  const linePath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'}${getX(i)},${getY(d.value)}`)
    .join(' ');

  const areaPath = `${linePath} L${getX(data.length - 1)},${paddingTop + chartHeight} L${paddingLeft},${paddingTop + chartHeight} Z`;

  // Y-axis ticks (5 ticks)
  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = minValue + (range * i) / 4;
    return { value: val, y: getY(val) };
  });

  // Show every N labels to avoid overlap
  const labelStep = Math.max(1, Math.floor(data.length / 10));

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Line chart"
    >
      {/* Grid lines */}
      {yTicks.map((tick, i) => (
        <g key={i}>
          <line
            x1={paddingLeft}
            y1={tick.y}
            x2={width - paddingRight}
            y2={tick.y}
            stroke="#f0f0f0"
            strokeWidth={1}
          />
          <text
            x={paddingLeft - 8}
            y={tick.y + 4}
            textAnchor="end"
            fontSize={10}
            fill="#8c8c8c"
          >
            {tick.value >= 1000000
              ? `${(tick.value / 1000000).toFixed(0)}tr`
              : tick.value >= 1000
                ? `${(tick.value / 1000).toFixed(0)}k`
                : tick.value.toFixed(0)}
          </text>
        </g>
      ))}

      {/* Area fill */}
      {showArea && (
        <path d={areaPath} fill={color} opacity={0.1} />
      )}

      {/* Line */}
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Dots */}
      {showDots &&
        data.map((d, i) => (
          <circle
            key={i}
            cx={getX(i)}
            cy={getY(d.value)}
            r={3}
            fill="#fff"
            stroke={color}
            strokeWidth={2}
          >
            <title>{`${d.label}: ${d.value.toLocaleString('vi-VN')}`}</title>
          </circle>
        ))}

      {/* X-axis labels */}
      {showLabels &&
        data.map((d, i) => {
          if (i % labelStep !== 0 && i !== data.length - 1) return null;
          return (
            <text
              key={i}
              x={getX(i)}
              y={height - 8}
              textAnchor="middle"
              fontSize={10}
              fill="#8c8c8c"
            >
              {d.label}
            </text>
          );
        })}
    </svg>
  );
}
