'use client';

import React from 'react';
import { Badge, Typography, Tag } from 'antd';
import { useTranslations } from 'next-intl';
import dayjs from 'dayjs';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import { appointmentStatusConfig } from '@/types/appointment';
import { AppointmentCard } from './AppointmentCard';

const { Text } = Typography;

interface WeekViewProps {
  startDate: string; // Monday of the week
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
  onDayClick?: (date: string) => void;
}

export function WeekView({ startDate, appointments, onAppointmentClick, onDayClick }: WeekViewProps) {
  const t = useTranslations();
  const monday = dayjs(startDate);
  const days = Array.from({ length: 7 }, (_, i) => monday.add(i, 'day'));
  const today = dayjs('2026-03-18');

  const getDateAppointments = (date: dayjs.Dayjs) =>
    appointments.filter((a) => a.date === date.format('YYYY-MM-DD'));

  const getStatusCounts = (apts: Appointment[]) => {
    const counts: Partial<Record<AppointmentStatus, number>> = {};
    apts.forEach((a) => {
      counts[a.status] = (counts[a.status] ?? 0) + 1;
    });
    return counts;
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
      {days.map((day) => {
        const isToday = day.isSame(today, 'day');
        const isSunday = day.day() === 0;
        const apts = getDateAppointments(day);
        const statusCounts = getStatusCounts(apts);

        return (
          <div
            key={day.format('YYYY-MM-DD')}
            style={{
              border: isToday ? '2px solid #1677ff' : '1px solid #f0f0f0',
              borderRadius: 8,
              backgroundColor: isSunday ? '#fafafa' : '#fff',
              minHeight: 280,
              overflow: 'hidden',
            }}
          >
            {/* Day header */}
            <div
              style={{
                padding: '8px 12px',
                borderBottom: '1px solid #f0f0f0',
                backgroundColor: isToday ? '#e6f4ff' : '#fafafa',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
              onClick={() => onDayClick?.(day.format('YYYY-MM-DD'))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onDayClick?.(day.format('YYYY-MM-DD'));
                }
              }}
            >
              <div>
                <Text type={isSunday ? 'danger' : undefined} style={{ fontSize: 12 }}>
                  {day.format('dd')}
                </Text>
                <div style={{ fontWeight: isToday ? 700 : 500, fontSize: 18, color: isToday ? '#1677ff' : undefined }}>
                  {day.format('DD')}
                </div>
              </div>
              <Badge count={apts.length} style={{ backgroundColor: apts.length > 0 ? '#1677ff' : '#d9d9d9' }} />
            </div>

            {/* Status summary */}
            {Object.keys(statusCounts).length > 0 && (
              <div style={{ padding: '4px 8px', display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                {Object.entries(statusCounts).map(([status, count]) => (
                  <Tag
                    key={status}
                    color={appointmentStatusConfig[status as AppointmentStatus]?.color}
                    style={{ fontSize: 10, padding: '0 4px', margin: 0, lineHeight: '18px' }}
                  >
                    {count}
                  </Tag>
                ))}
              </div>
            )}

            {/* Appointments list */}
            <div style={{ padding: '4px 8px', maxHeight: 200, overflowY: 'auto' }}>
              {apts.slice(0, 6).map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} compact onClick={onAppointmentClick} />
              ))}
              {apts.length > 6 && (
                <Text type="secondary" style={{ fontSize: 11, display: 'block', textAlign: 'center', padding: 4 }}>
                  {t('appointments.calendar_view.moreAppointments', { count: apts.length - 6 })}
                </Text>
              )}
              {apts.length === 0 && isSunday && (
                <Text type="secondary" style={{ fontSize: 12, display: 'block', textAlign: 'center', padding: 16 }}>
                  {t('appointments.calendar_view.dayOff')}
                </Text>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
