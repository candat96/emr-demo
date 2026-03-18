'use client';

import React from 'react';
import { Card, Tag, Typography, Space, Tooltip, Badge } from 'antd';
import {
  UserOutlined,
  MedicineBoxOutlined,
  AlertOutlined,
  ExperimentOutlined,
  ToolOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { FallRiskBadge } from './FallRiskBadge';
import type { Bed, BedStatus } from '@/types/nursing';

const { Text } = Typography;

interface BedCardProps {
  bed: Bed;
  onClick?: (bed: Bed) => void;
}

const STATUS_CONFIG: Record<BedStatus, { bg: string; border: string; label: string }> = {
  available: { bg: '#F0FDF4', border: '#16A34A', label: 'available' },
  occupied: { bg: '#FFFFFF', border: '#DC2626', label: 'occupied' },
  reserved: { bg: '#FEFCE8', border: '#CA8A04', label: 'reserved' },
  cleaning: { bg: '#EFF6FF', border: '#2563EB', label: 'cleaning' },
  maintenance: { bg: '#F9FAFB', border: '#6B7280', label: 'maintenance' },
};

function NEWSTag({ score, level }: { score: number; level: string }) {
  let color = '#16A34A';
  if (level === 'low_medium' || level === 'medium') color = '#CA8A04';
  if (level === 'high') color = '#DC2626';

  return (
    <Tag
      style={{
        backgroundColor: `${color}15`,
        borderColor: color,
        color,
        fontWeight: 600,
      }}
    >
      NEWS: {score}
    </Tag>
  );
}

export function BedCard({ bed, onClick }: BedCardProps) {
  const t = useTranslations('nursing');

  const config = STATUS_CONFIG[bed.status];

  const ariaLabel = bed.status === 'occupied' && bed.patientName
    ? `${t('bedBoard.bed')} ${bed.bedNumber}, ${t('bedBoard.patient')} ${bed.patientName}, ${bed.patientGender === 'male' ? t('bedBoard.male') : t('bedBoard.female')} ${bed.patientAge} ${t('bedBoard.yearsOld')}, ${t('bedBoard.dayOfStay')} ${bed.daysOfStay}${bed.fallRiskLevel === 'high' ? `, ${t('fallRisk.highRisk')}` : ''}`
    : `${t('bedBoard.bed')} ${bed.bedNumber}, ${t(`bedBoard.statuses.${config.label}`)}`;

  return (
    <Card
      size="small"
      hoverable={!!onClick}
      onClick={() => onClick?.(bed)}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      onKeyDown={(e) => { if (e.key === 'Enter' && onClick) onClick(bed); }}
      style={{
        borderLeft: `4px solid ${config.border}`,
        backgroundColor: bed.isolationType ? '#F5F3FF' : config.bg,
        cursor: onClick ? 'pointer' : 'default',
        minHeight: 120,
      }}
      styles={{ body: { padding: 12 } }}
    >
      {/* Row 1: Bed number + days of stay */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <Text style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 500 }}>
          {bed.bedNumber}
        </Text>
        {bed.status === 'occupied' && bed.daysOfStay !== undefined && (
          <Tag color="default" style={{ fontSize: 11 }}>
            <ClockCircleOutlined style={{ marginRight: 2 }} />
            {t('bedBoard.day')} {bed.daysOfStay}
          </Tag>
        )}
        {bed.bedType === 'ICU' && (
          <Tag color="purple" style={{ fontSize: 11 }}>ICU</Tag>
        )}
      </div>

      {/* Occupied bed — patient info */}
      {bed.status === 'occupied' && bed.patientName && (
        <>
          {/* Row 2: Patient name + gender/age */}
          <div style={{ marginBottom: 4 }}>
            <Text strong style={{ fontSize: 16 }}>
              {bed.patientName}
            </Text>
            <Text type="secondary" style={{ fontSize: 13, marginLeft: 8 }}>
              {bed.patientGender === 'male' ? t('bedBoard.male') : t('bedBoard.female')}, {bed.patientAge}{t('bedBoard.age')}
            </Text>
          </div>

          {/* Row 3: Diagnosis */}
          {bed.primaryDiagnosis && (
            <div style={{ marginBottom: 4 }}>
              <Text type="secondary" style={{ fontSize: 13 }} ellipsis={{ tooltip: bed.primaryDiagnosis }}>
                {bed.primaryDiagnosis}
              </Text>
            </div>
          )}

          {/* Row 4: Alert badges */}
          <Space size={4} wrap style={{ marginBottom: 4 }}>
            {bed.allergies && bed.allergies.length > 0 && (
              <Tooltip title={bed.allergies.join(', ')}>
                <Tag color="red" icon={<AlertOutlined />} style={{ fontWeight: 600 }}>
                  {t('bedBoard.allergy')}
                </Tag>
              </Tooltip>
            )}
            {bed.fallRiskLevel && bed.fallRiskLevel !== 'low' && (
              <FallRiskBadge level={bed.fallRiskLevel} score={bed.fallRiskScore} showScore={false} />
            )}
            {bed.isolationType && (
              <Tag color="purple" icon={<ExperimentOutlined />} style={{ fontWeight: 600 }}>
                {t(`bedBoard.isolation.${bed.isolationType}`)}
              </Tag>
            )}
            {bed.newsScore !== undefined && bed.newsLevel && (
              <NEWSTag score={bed.newsScore} level={bed.newsLevel} />
            )}
          </Space>

          {/* Row 5: Abnormal vitals (optional) */}
          {bed.latestVitals && bed.newsLevel && (bed.newsLevel === 'high' || bed.newsLevel === 'low_medium' || bed.newsLevel === 'medium') && (
            <div style={{ fontSize: 12 }}>
              {bed.latestVitals.spo2 !== undefined && bed.latestVitals.spo2 < 95 && (
                <Text type="danger" style={{ marginRight: 8 }}>SpO2: {bed.latestVitals.spo2}%</Text>
              )}
              {bed.latestVitals.systolic !== undefined && (bed.latestVitals.systolic > 140 || bed.latestVitals.systolic < 90) && (
                <Text type="danger">HA: {bed.latestVitals.systolic}/{bed.latestVitals.diastolic}</Text>
              )}
            </div>
          )}
        </>
      )}

      {/* Available bed */}
      {bed.status === 'available' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 60 }}>
          <Text type="secondary">{t('bedBoard.statuses.available')}</Text>
        </div>
      )}

      {/* Reserved bed */}
      {bed.status === 'reserved' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 60 }}>
          <Text style={{ color: '#CA8A04' }}>{t('bedBoard.statuses.reserved')}</Text>
        </div>
      )}

      {/* Cleaning bed */}
      {bed.status === 'cleaning' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 60 }}>
          <Text style={{ color: '#2563EB' }}>{t('bedBoard.statuses.cleaning')}</Text>
        </div>
      )}

      {/* Maintenance bed */}
      {bed.status === 'maintenance' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 60 }}>
          <Space direction="vertical" align="center" size={0}>
            <ToolOutlined style={{ color: '#6B7280', fontSize: 18 }} />
            <Text style={{ color: '#6B7280' }}>{t('bedBoard.statuses.maintenance')}</Text>
          </Space>
        </div>
      )}
    </Card>
  );
}
