'use client';

import React from 'react';
import { Card, Tag, Button, Typography, Space } from 'antd';
import {
  MedicineBoxOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  MinusCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { MedicationReminder, ReminderStatus } from '@/types/patientPortal';

const { Text } = Typography;

interface MedicationCardProps {
  reminder: MedicationReminder;
  onMarkTaken?: (id: string) => void;
  onMarkSkipped?: (id: string) => void;
  compact?: boolean;
}

function useReminderStatusConfig() {
  const t = useTranslations('patientPortal.prescriptions.reminders');
  const config: Record<ReminderStatus, { color: string; label: string; icon: React.ReactNode }> = {
    taken: {
      color: 'green',
      label: t('taken'),
      icon: <CheckCircleOutlined className="text-green-500" />,
    },
    skipped: {
      color: 'orange',
      label: t('skipped'),
      icon: <MinusCircleOutlined className="text-yellow-500" />,
    },
    missed: {
      color: 'red',
      label: t('missed'),
      icon: <MinusCircleOutlined className="text-red-500" />,
    },
    upcoming: {
      color: 'default',
      label: t('upcoming'),
      icon: <ClockCircleOutlined className="text-gray-400" />,
    },
  };
  return config;
}

export function MedicationCard({
  reminder,
  onMarkTaken,
  onMarkSkipped,
  compact = false,
}: MedicationCardProps) {
  const t = useTranslations('patientPortal.prescriptions.reminders');
  const statusConfig = useReminderStatusConfig();
  const status = statusConfig[reminder.status];

  const isActionable = reminder.status === 'upcoming';

  return (
    <Card
      className="mb-2 rounded-lg"
      styles={{ body: { padding: compact ? '10px 12px' : '12px 16px' } }}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{status.icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <Text strong className="text-base">
              {reminder.medicationName}
            </Text>
            <Text type="secondary" className="text-sm">
              {reminder.scheduledTime}
            </Text>
          </div>
          <Text type="secondary" className="text-sm block">
            {reminder.dosage}, {reminder.instruction}
          </Text>
          {reminder.status === 'taken' && reminder.takenAt && (
            <Text type="success" className="text-xs block mt-1">
              {t('takenAt', { time: reminder.takenAt })}
            </Text>
          )}
          {isActionable && (
            <Space className="mt-2" size={8}>
              <Button
                type="primary"
                size="middle"
                icon={<CheckCircleOutlined />}
                onClick={() => onMarkTaken?.(reminder.id)}
                style={{ minHeight: 44 }}
              >
                {t('markTaken')}
              </Button>
              <Button
                size="middle"
                onClick={() => onMarkSkipped?.(reminder.id)}
                style={{ minHeight: 44 }}
              >
                {t('markSkipped')}
              </Button>
            </Space>
          )}
        </div>
      </div>
    </Card>
  );
}
