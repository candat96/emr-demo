'use client';

import React from 'react';
import { Card, Space, Tag, Typography, Tooltip } from 'antd';
import {
  ClockCircleOutlined,
  UserOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { SurgeryStatusTag } from './SurgeryStatusTag';
import { SurgeryPriorityTag } from './SurgeryPriorityTag';
import type { SurgeryCase } from '@/types/surgery';

const { Text } = Typography;

interface SurgeryCardProps {
  surgeryCase: SurgeryCase;
  onClick?: () => void;
}

export function SurgeryCard({ surgeryCase, onClick }: SurgeryCardProps) {
  const t = useTranslations('surgery');

  const isEmergency = surgeryCase.priority === 'emergency';

  return (
    <Card
      size="small"
      hoverable
      onClick={onClick}
      style={{
        borderLeft: isEmergency
          ? '4px solid #DC2626'
          : surgeryCase.status === 'in_progress'
            ? '4px solid #16A34A'
            : undefined,
        cursor: 'pointer',
      }}
      className={isEmergency ? 'surgery-card-emergency' : undefined}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Space size={4} style={{ marginBottom: 4 }}>
            <SurgeryPriorityTag priority={surgeryCase.priority} />
            <SurgeryStatusTag status={surgeryCase.status} />
          </Space>
          <div>
            <Text strong>{surgeryCase.procedureName}</Text>
          </div>
          <Space size={16} style={{ marginTop: 4 }}>
            <Text type="secondary" style={{ fontSize: 13 }}>
              <UserOutlined style={{ marginRight: 4 }} />
              {surgeryCase.patientName} ({surgeryCase.patientMrn})
            </Text>
            <Text type="secondary" style={{ fontSize: 13 }}>
              <ClockCircleOutlined style={{ marginRight: 4 }} />
              {surgeryCase.scheduledStartTime} - {surgeryCase.scheduledEndTime}
            </Text>
          </Space>
          {surgeryCase.allergies.length > 0 && (
            <div style={{ marginTop: 4 }}>
              <Tooltip title={t('case.allergies')}>
                <Tag color="red" icon={<AlertOutlined />}>
                  {surgeryCase.allergies.join(', ')}
                </Tag>
              </Tooltip>
            </div>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {surgeryCase.operatingRoomName}
          </Text>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {surgeryCase.estimatedDurationMinutes} {t('case.minutes')}
            </Text>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 4 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {t('case.preOpDiagnosis')}: {surgeryCase.preOpDiagnosis} ({surgeryCase.preOpDiagnosisIcd})
        </Text>
      </div>
    </Card>
  );
}
