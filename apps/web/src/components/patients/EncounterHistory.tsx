'use client';

import React from 'react';
import { Timeline, Tag, Typography, Empty, Space } from 'antd';
import {
  CheckCircleOutlined,
  SyncOutlined,
  CloseCircleOutlined,
  MedicineBoxOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/lib/utils';
import type { EncounterHistory as EncounterHistoryType } from '@/types/patient';

const { Text } = Typography;

const encounterStatusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  completed: { color: 'green', icon: <CheckCircleOutlined /> },
  in_progress: { color: 'blue', icon: <SyncOutlined spin /> },
  cancelled: { color: 'red', icon: <CloseCircleOutlined /> },
};

const encounterTypeConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  outpatient: { color: 'blue', icon: <MedicineBoxOutlined /> },
  inpatient: { color: 'purple', icon: <MedicineBoxOutlined /> },
  emergency: { color: 'red', icon: <AlertOutlined /> },
};

interface EncounterHistoryProps {
  encounters: EncounterHistoryType[];
}

export function EncounterHistoryTimeline({ encounters }: EncounterHistoryProps) {
  const t = useTranslations('patients');

  if (encounters.length === 0) {
    return <Empty description={t('encounter.noHistory')} image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  const sorted = [...encounters].sort(
    (a, b) => b.encounterDate.localeCompare(a.encounterDate),
  );

  return (
    <Timeline
      items={sorted.map((enc) => {
        const statusCfg = encounterStatusConfig[enc.status] ?? { color: 'green', icon: <CheckCircleOutlined /> };
        const typeCfg = encounterTypeConfig[enc.encounterType] ?? { color: 'blue', icon: <MedicineBoxOutlined /> };
        return {
          color: statusCfg.color,
          dot: statusCfg.icon,
          children: (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Text strong>{formatDate(enc.encounterDate)}</Text>
                <Tag color={typeCfg.color} icon={typeCfg.icon}>
                  {enc.encounterTypeLabel}
                </Tag>
                <Tag color={statusCfg.color}>{enc.statusLabel}</Tag>
              </div>
              <Space direction="vertical" size={2} style={{ width: '100%' }}>
                <Text>
                  <Text type="secondary">{t('encounter.department')}: </Text>
                  {enc.department}
                </Text>
                <Text>
                  <Text type="secondary">{t('encounter.doctor')}: </Text>
                  {enc.doctor}
                </Text>
                <Text>
                  <Text type="secondary">{t('encounter.chiefComplaint')}: </Text>
                  {enc.chiefComplaint}
                </Text>
                <Text>
                  <Text type="secondary">{t('encounter.diagnosis')}: </Text>
                  {enc.diagnosis}
                  {enc.icdCode && (
                    <Tag color="geekblue" style={{ marginLeft: 8, fontFamily: 'monospace', fontSize: 12 }}>
                      {enc.icdCode}
                    </Tag>
                  )}
                </Text>
              </Space>
            </div>
          ),
        };
      })}
    />
  );
}
