'use client';

import React from 'react';
import type { ChartDataPoint } from '@/types/reports';

const DEFAULT_COLORS = ['#1677ff', '#52c41a', '#fa8c16', '#722ed1', '#eb2f96', '#13c2c2'];

interface SimplePieChartProps {
  data: ChartDataPoint[];
  size?: number;
  donut?: boolean;
  showLegend?: boolean;
  formatValue?: (value: number) => string;
}

export function SimplePieChart({
  data,
  size = 200,
  donut = true,
  showLegend = true,
  formatValue,
}: SimplePieChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0) return null;

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 4;
  const innerRadius = donut ? radius * 0.55 : 0;

  const format = formatValue ?? ((v: number) => `${v}%`);

  let currentAngle = -90; // Start from top

  const slices = data.map((item, idx) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);

    const ix1 = cx + innerRadius * Math.cos(startRad);
    const iy1 = cy + innerRadius * Math.sin(startRad);
    const ix2 = cx + innerRadius * Math.cos(endRad);
    const iy2 = cy + innerRadius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;
    const fillColor = item.color ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length];

    const pathD = donut
      ? `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix1} ${iy1} Z`
      : `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    return { pathD, fillColor, label: item.label, value: item.value, percentage };
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="Pie chart"
      >
        {slices.map((slice, idx) => (
          <path
            key={idx}
            d={slice.pathD}
            fill={slice.fillColor}
            stroke="#fff"
            strokeWidth={2}
          >
            <title>
              {slice.label}: {format(slice.value)} ({slice.percentage.toFixed(1)}%)
            </title>
          </path>
        ))}
      </svg>

      {showLegend && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {slices.map((slice, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 2,
                  background: slice.fillColor,
                  flexShrink: 0,
                }}
              />
              <span>{slice.label}</span>
              <span style={{ color: '#8c8c8c', marginLeft: 4 }}>
                {format(slice.value)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
