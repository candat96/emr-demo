'use client';

import React from 'react';
import { Card, Tag, Button, Space, Typography } from 'antd';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { PatientAppointment, AppointmentStatus } from '@/types/patientPortal';

const { Text } = Typography;

interface AppointmentCardProps {
  appointment: PatientAppointment;
  onViewDetail?: (id: string) => void;
  onCancel?: (id: string) => void;
  compact?: boolean;
}

function useStatusConfig() {
  const t = useTranslations('patientPortal.appointments.status');
  const config: Record<AppointmentStatus, { color: string; label: string }> = {
    confirmed: { color: 'green', label: t('confirmed') },
    pending: { color: 'orange', label: t('pending') },
    cancelled: { color: 'red', label: t('cancelled') },
    completed: { color: 'default', label: t('completed') },
  };
  return config;
}

export function AppointmentCard({
  appointment,
  onViewDetail,
  onCancel,
  compact = false,
}: AppointmentCardProps) {
  const t = useTranslations('patientPortal.appointments');
  const statusConfig = useStatusConfig();
  const status = statusConfig[appointment.status];

  const formattedDate = new Date(appointment.date).toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const isTelemedicine = appointment.visitType === 'telemedicine';

  return (
    <Card
      className="mb-3 rounded-lg"
      styles={{ body: { padding: compact ? '12px' : '16px' } }}
      hoverable
      onClick={() => onViewDetail?.(appointment.id)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <UserOutlined className="text-blue-500" />
            <Text strong className="text-base">
              {appointment.doctorName}
            </Text>
          </div>
          <Text type="secondary" className="block mb-2 text-sm">
            {appointment.specialty}
          </Text>
          <Space direction="vertical" size={4} className="w-full">
            <div className="flex items-center gap-2 text-sm">
              <CalendarOutlined className="text-gray-400" />
              <Text>{formattedDate} - {appointment.time}</Text>
            </div>
            {!compact && (
              <div className="flex items-center gap-2 text-sm">
                {isTelemedicine ? (
                  <VideoCameraOutlined className="text-green-500" />
                ) : (
                  <EnvironmentOutlined className="text-gray-400" />
                )}
                <Text>{appointment.location}</Text>
              </div>
            )}
          </Space>
        </div>
        <Tag color={status.color}>{status.label}</Tag>
      </div>

      {!compact && (appointment.status === 'confirmed' || appointment.status === 'pending') && (
        <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
          <Button
            size="middle"
            type="primary"
            block
            onClick={(e) => {
              e.stopPropagation();
              onViewDetail?.(appointment.id);
            }}
            style={{ minHeight: 44 }}
          >
            {t('viewDetail')}
          </Button>
          {onCancel && (
            <Button
              size="middle"
              danger
              block
              onClick={(e) => {
                e.stopPropagation();
                onCancel(appointment.id);
              }}
              style={{ minHeight: 44 }}
            >
              {t('cancel')}
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
