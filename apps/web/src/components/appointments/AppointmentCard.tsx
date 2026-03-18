'use client';

import React from 'react';
import { Tag, Tooltip } from 'antd';
import { UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import { appointmentTypeConfig } from '@/types/appointment';

const statusColorMap: Record<AppointmentStatus, string> = {
  scheduled: '#1677ff',
  confirmed: '#13c2c2',
  checked_in: '#faad14',
  in_progress: '#52c41a',
  completed: '#8c8c8c',
  cancelled: '#ff4d4f',
  no_show: '#fa8c16',
};

const statusBgMap: Record<AppointmentStatus, string> = {
  scheduled: '#e6f4ff',
  confirmed: '#e6fffb',
  checked_in: '#fffbe6',
  in_progress: '#f6ffed',
  completed: '#f5f5f5',
  cancelled: '#fff2f0',
  no_show: '#fff7e6',
};

interface AppointmentCardProps {
  appointment: Appointment;
  compact?: boolean;
  onClick?: (appointment: Appointment) => void;
}

export function AppointmentCard({ appointment, compact = false, onClick }: AppointmentCardProps) {
  const t = useTranslations();
  const borderColor = statusColorMap[appointment.status];
  const bgColor = statusBgMap[appointment.status];
  const typeConfig = appointmentTypeConfig[appointment.type];

  if (compact) {
    return (
      <Tooltip
        title={
          <div>
            <div style={{ fontWeight: 600 }}>{appointment.patient.fullName}</div>
            <div>{appointment.startTime} - {appointment.endTime}</div>
            <div>{appointment.doctor.fullName}</div>
            <div>{t(typeConfig.label)}</div>
          </div>
        }
      >
        <div
          onClick={() => onClick?.(appointment)}
          style={{
            borderLeft: `3px solid ${borderColor}`,
            backgroundColor: bgColor,
            padding: '2px 6px',
            marginBottom: 2,
            borderRadius: 4,
            cursor: 'pointer',
            fontSize: 12,
            lineHeight: 1.4,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
          }}
        >
          <span style={{ fontWeight: 500 }}>{appointment.startTime}</span>{' '}
          <span>{appointment.patient.fullName}</span>
        </div>
      </Tooltip>
    );
  }

  return (
    <div
      onClick={() => onClick?.(appointment)}
      style={{
        borderLeft: `4px solid ${borderColor}`,
        backgroundColor: bgColor,
        padding: '8px 12px',
        borderRadius: 6,
        cursor: 'pointer',
        marginBottom: 4,
        transition: 'box-shadow 0.2s',
      }}
      className="hover:shadow-md"
      role="button"
      tabIndex={0}
      aria-label={t('appointments.appointmentLabel', { name: appointment.patient.fullName, time: appointment.startTime })}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.(appointment);
        }
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <span style={{ fontWeight: 600, fontSize: 14 }}>
          <ClockCircleOutlined style={{ marginRight: 4 }} />
          {appointment.startTime} - {appointment.endTime}
        </span>
        <Tag color={typeConfig.color} style={{ margin: 0, fontSize: 11 }}>{t(typeConfig.label)}</Tag>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <UserOutlined style={{ color: '#8c8c8c' }} />
        <span style={{ fontWeight: 500 }}>{appointment.patient.fullName}</span>
        <span style={{ color: '#8c8c8c', fontSize: 12 }}>({appointment.patient.mrn})</span>
      </div>
      <div style={{ fontSize: 12, color: '#595959', marginTop: 2 }}>
        {appointment.doctor.fullName} - {appointment.room.code}
      </div>
    </div>
  );
}
