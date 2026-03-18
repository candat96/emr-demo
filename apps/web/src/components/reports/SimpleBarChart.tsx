'use client';

import React from 'react';
import { Tooltip } from 'antd';
import type { ChartDataPoint } from '@/types/reports';

interface SimpleBarChartProps {
  data: ChartDataPoint[];
  height?: number;
  color?: string;
  formatValue?: (value: number) => string;
  horizontal?: boolean;
  showLabels?: boolean;
}

export function SimpleBarChart({
  data,
  height = 280,
  color = '#1677ff',
  formatValue,
  horizontal = false,
  showLabels = true,
}: SimpleBarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  const format = formatValue ?? ((v: number) => v.toLocaleString('vi-VN'));

  if (horizontal) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {data.map((item, idx) => {
          const widthPercent = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 120,
                  flexShrink: 0,
                  fontSize: 13,
                  textAlign: 'right',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </span>
              <Tooltip title={`${item.label}: ${format(item.value)}`}>
                <div
                  style={{
                    flex: 1,
                    height: 24,
                    background: '#f0f0f0',
                    borderRadius: 4,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${widthPercent}%`,
                      height: '100%',
                      background: item.color ?? color,
                      borderRadius: 4,
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
              </Tooltip>
              <span style={{ width: 60, fontSize: 12, color: '#595959', flexShrink: 0 }}>
                {format(item.value)}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // Vertical bar chart
  const barWidth = Math.max(16, Math.min(48, (height - 40) / data.length));
  const gap = 4;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        height,
        padding: '8px 0',
      }}
    >
      {data.map((item, idx) => {
        const heightPercent = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
        return (
          <Tooltip key={idx} title={`${item.label}: ${format(item.value)}`}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: gap,
                flex: 1,
                maxWidth: barWidth + 20,
              }}
            >
              <span style={{ fontSize: 11, color: '#595959' }}>
                {format(item.value)}
              </span>
              <div
                style={{
                  width: barWidth,
                  height: `${Math.max(4, heightPercent * 0.7)}%`,
                  background: item.color ?? color,
                  borderRadius: '4px 4px 0 0',
                  transition: 'height 0.4s ease',
                  minHeight: 4,
                }}
              />
              {showLabels && (
                <span
                  style={{
                    fontSize: 11,
                    color: '#8c8c8c',
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </span>
              )}
            </div>
          </Tooltip>
        );
      })}
    </div>
  );
}
