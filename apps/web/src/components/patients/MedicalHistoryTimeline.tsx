'use client';

import React from 'react';
import { Timeline, Tag, Typography, Empty } from 'antd';
import {
  MedicineBoxOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/lib/utils';
import type { MedicalHistory, MedicalHistoryStatus } from '@/types/patient';

const { Text } = Typography;

interface MedicalHistoryTimelineProps {
  history: MedicalHistory[];
}

export function MedicalHistoryTimeline({ history }: MedicalHistoryTimelineProps) {
  const t = useTranslations('patients.medicalHistory_timeline');

  const statusConfig: Record<MedicalHistoryStatus, { color: string; icon: React.ReactNode; label: string }> = {
    active_treatment: { color: 'blue', icon: <ClockCircleOutlined />, label: t('activeTreatment') },
    chronic: { color: 'orange', icon: <MedicineBoxOutlined />, label: t('chronic') },
    resolved: { color: 'green', icon: <CheckCircleOutlined />, label: t('resolved') },
    unknown: { color: 'default', icon: <QuestionCircleOutlined />, label: t('unknown') },
  };

  if (history.length === 0) {
    return <Empty description={t('noHistory')} image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  const sorted = [...history].sort((a, b) => {
    if (!a.diagnosedDate) return 1;
    if (!b.diagnosedDate) return -1;
    return b.diagnosedDate.localeCompare(a.diagnosedDate);
  });

  return (
    <Timeline
      items={sorted.map((item) => {
        const config = statusConfig[item.status];
        return {
          color: config.color === 'default' ? 'gray' : config.color,
          dot: config.icon,
          children: (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Text strong>{item.diseaseName}</Text>
                {item.icdCode && (
                  <Tag color="geekblue" style={{ fontFamily: 'monospace', fontSize: 12 }}>
                    {item.icdCode}
                  </Tag>
                )}
                <Tag color={config.color}>{config.label}</Tag>
              </div>
              {item.diagnosedDate && (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {t('diagnosedDate', { date: formatDate(item.diagnosedDate) })}
                </Text>
              )}
              {item.treatmentFacility && (
                <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
                  {t('treatmentFacility', { facility: item.treatmentFacility })}
                </Text>
              )}
              {item.notes && (
                <Text style={{ fontSize: 13, display: 'block', marginTop: 4, fontStyle: 'italic' }}>
                  {item.notes}
                </Text>
              )}
            </div>
          ),
        };
      })}
    />
  );
}
