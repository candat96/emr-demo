'use client';

import React from 'react';
import { Card, Typography, Space, Tag, Empty } from 'antd';
import { LineChartOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { VitalSigns } from '@/types/emr';
import { VITAL_RANGES } from '@/types/emr';

interface VitalSignsChartProps {
  vitalSigns: VitalSigns[];
  title?: string;
}

// Simple CSS-based sparkline chart since we use antd only (no recharts)
function SparkLine({
  data,
  color,
  label,
  unit,
  vitalKey,
  height = 60,
}: {
  data: { value: number; time: string }[];
  color: string;
  label: string;
  unit: string;
  vitalKey: string;
  height?: number;
}) {
  const t = useTranslations('emr.vitals');
  if (data.length === 0) return null;

  const range = VITAL_RANGES[vitalKey];
  const values = data.map((d) => d.value);
  const min = Math.min(...values, range?.criticalMin ?? Infinity);
  const max = Math.max(...values, range?.criticalMax ?? -Infinity);
  const spread = max - min || 1;
  const latest = values[values.length - 1] ?? 0;
  const isAbnormal = range && (latest < range.min || latest > range.max);
  const isCritical = range && ((range.criticalMin !== undefined && latest < range.criticalMin) || (range.criticalMax !== undefined && latest > range.criticalMax));

  return (
    <div style={{ marginBottom: 12, padding: '8px 12px', background: '#fafafa', borderRadius: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <Typography.Text style={{ fontSize: 12, color: '#666' }}>{label}</Typography.Text>
        <Space size={4}>
          <Typography.Text
            strong
            style={{
              fontSize: 16,
              color: isCritical ? '#cf1322' : isAbnormal ? '#d46b08' : '#389e0d',
            }}
          >
            {latest}
          </Typography.Text>
          <Typography.Text type="secondary" style={{ fontSize: 11 }}>{unit}</Typography.Text>
          {isCritical && <Tag color="red" style={{ fontSize: 10 }}>{t('critical')}</Tag>}
          {!isCritical && isAbnormal && <Tag color="orange" style={{ fontSize: 10 }}>{t('abnormal')}</Tag>}
        </Space>
      </div>
      {/* Simple bar chart visualization */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height }}>
        {data.map((d, i) => {
          const h = ((d.value - min) / spread) * height;
          const barColor = range
            ? ((range.criticalMin !== undefined && d.value < range.criticalMin) || (range.criticalMax !== undefined && d.value > range.criticalMax))
              ? '#cf1322'
              : (d.value < range.min || d.value > range.max)
                ? '#d46b08'
                : color
            : color;
          return (
            <div
              key={i}
              title={`${d.value}${unit} - ${formatDateTime(d.time)}`}
              style={{
                flex: 1,
                height: Math.max(h, 4),
                background: barColor,
                borderRadius: '3px 3px 0 0',
                opacity: i === data.length - 1 ? 1 : 0.6,
                cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
            />
          );
        })}
      </div>
      {/* Normal range indicator */}
      {range && (
        <Typography.Text type="secondary" style={{ fontSize: 10 }}>
          {t('normal')}: {range.min}-{range.max} {unit}
        </Typography.Text>
      )}
    </div>
  );
}

export function VitalSignsChart({ vitalSigns, title }: VitalSignsChartProps) {
  const t = useTranslations('emr.vitals');

  if (vitalSigns.length === 0) {
    return <Empty description={t('noVitals')} />;
  }

  const sorted = [...vitalSigns].sort((a, b) => new Date(a.measuredAt).getTime() - new Date(b.measuredAt).getTime());

  const chartData = {
    heartRate: sorted.filter((v) => v.heartRate !== undefined).map((v) => ({ value: v.heartRate!, time: v.measuredAt })),
    systolic: sorted.filter((v) => v.systolic !== undefined).map((v) => ({ value: v.systolic!, time: v.measuredAt })),
    diastolic: sorted.filter((v) => v.diastolic !== undefined).map((v) => ({ value: v.diastolic!, time: v.measuredAt })),
    temperature: sorted.filter((v) => v.temperature !== undefined).map((v) => ({ value: v.temperature!, time: v.measuredAt })),
    spo2: sorted.filter((v) => v.spo2 !== undefined).map((v) => ({ value: v.spo2!, time: v.measuredAt })),
    respiratoryRate: sorted.filter((v) => v.respiratoryRate !== undefined).map((v) => ({ value: v.respiratoryRate!, time: v.measuredAt })),
  };

  return (
    <Card
      title={
        <Space>
          <LineChartOutlined />
          <span>{title || t('vitalsTrend')}</span>
        </Space>
      }
      size="small"
    >
      <SparkLine data={chartData.systolic} color="#DC2626" label={t('systolic')} unit={t('unit.mmHg')} vitalKey="systolic" />
      <SparkLine data={chartData.diastolic} color="#2563EB" label={t('diastolic')} unit={t('unit.mmHg')} vitalKey="diastolic" />
      <SparkLine data={chartData.heartRate} color="#EA580C" label={t('heartRate')} unit={t('unit.bpm')} vitalKey="heartRate" />
      <SparkLine data={chartData.temperature} color="#CA8A04" label={t('temperature')} unit={t('unit.celsius')} vitalKey="temperature" />
      <SparkLine data={chartData.spo2} color="#7C3AED" label={t('spo2')} unit={t('unit.percent')} vitalKey="spo2" />
      <SparkLine data={chartData.respiratoryRate} color="#0891B2" label={t('respiratoryRate')} unit={t('unit.breaths')} vitalKey="respiratoryRate" />
    </Card>
  );
}
