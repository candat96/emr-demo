'use client';

import React from 'react';
import { Typography, Empty } from 'antd';
import { useTranslations } from 'next-intl';
import type { Appointment, Doctor } from '@/types/appointment';
import { AppointmentCard } from './AppointmentCard';

const { Text } = Typography;

interface DayViewProps {
  date: string;
  appointments: Appointment[];
  doctors: Doctor[];
  onAppointmentClick: (appointment: Appointment) => void;
  onSlotClick?: (doctorId: string, time: string) => void;
}

const hours = Array.from({ length: 21 }, (_, i) => {
  const h = 7 + Math.floor(i / 2);
  const m = i % 2 === 0 ? '00' : '30';
  return `${h.toString().padStart(2, '0')}:${m}`;
});

const HOUR_HEIGHT = 48;
const HEADER_HEIGHT = 56;
const TIME_COL_WIDTH = 64;

export function DayView({ date, appointments, doctors, onAppointmentClick, onSlotClick }: DayViewProps) {
  const t = useTranslations();

  // Only show doctors who have appointments or are active
  const activeDoctors = doctors.filter((d) =>
    d.status !== 'off_duty' && d.status !== 'on_leave',
  );

  const getDoctorAppointments = (doctorId: string) =>
    appointments.filter((a) => a.doctor.id === doctorId && a.date === date);

  const getTopPosition = (time: string): number => {
    const [hStr, mStr] = time.split(':');
    const h = parseInt(hStr ?? '7', 10);
    const m = parseInt(mStr ?? '0', 10);
    return (h - 7) * HOUR_HEIGHT * 2 + (m / 30) * HOUR_HEIGHT;
  };

  const getHeight = (startTime: string, endTime: string): number => {
    const [sh, sm] = startTime.split(':').map(Number);
    const [eh, em] = endTime.split(':').map(Number);
    const startMin = (sh ?? 0) * 60 + (sm ?? 0);
    const endMin = (eh ?? 0) * 60 + (em ?? 0);
    const diff = endMin - startMin;
    return (diff / 30) * HOUR_HEIGHT;
  };

  if (activeDoctors.length === 0) {
    return <Empty description={t('appointments.calendar_view.noDoctorsToday')} />;
  }

  const colWidth = Math.max(180, Math.floor((window?.innerWidth ? window.innerWidth - 400 : 900) / activeDoctors.length));

  return (
    <div style={{ overflowX: 'auto', overflowY: 'auto', maxHeight: 'calc(100vh - 300px)', border: '1px solid #f0f0f0', borderRadius: 8 }}>
      <div style={{ display: 'flex', minWidth: TIME_COL_WIDTH + activeDoctors.length * colWidth }}>
        {/* Time column header */}
        <div style={{ width: TIME_COL_WIDTH, minWidth: TIME_COL_WIDTH, position: 'sticky', left: 0, zIndex: 3, backgroundColor: '#fafafa', borderRight: '1px solid #f0f0f0' }}>
          <div style={{ height: HEADER_HEIGHT, borderBottom: '2px solid #e8e8e8', padding: 8 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>{t('appointments.timeColumn')}</Text>
          </div>
        </div>

        {/* Doctor columns */}
        {activeDoctors.map((doc) => (
          <div key={doc.id} style={{ width: colWidth, minWidth: colWidth, borderRight: '1px solid #f0f0f0' }}>
            {/* Header */}
            <div style={{
              height: HEADER_HEIGHT,
              borderBottom: '2px solid #e8e8e8',
              padding: '8px 12px',
              backgroundColor: '#fafafa',
              position: 'sticky',
              top: 0,
              zIndex: 2,
            }}>
              <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {doc.fullName}
              </div>
              <Text type="secondary" style={{ fontSize: 11 }}>{doc.roomName} | {doc.specialty}</Text>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', minWidth: TIME_COL_WIDTH + activeDoctors.length * colWidth }}>
        {/* Time labels */}
        <div style={{ width: TIME_COL_WIDTH, minWidth: TIME_COL_WIDTH, position: 'sticky', left: 0, zIndex: 2, backgroundColor: '#fff' }}>
          {hours.map((time) => (
            <div
              key={time}
              style={{
                height: HOUR_HEIGHT,
                borderBottom: time.endsWith(':00') ? '1px solid #e8e8e8' : '1px dashed #f0f0f0',
                display: 'flex',
                alignItems: 'flex-start',
                paddingTop: 2,
                paddingRight: 8,
                justifyContent: 'flex-end',
              }}
            >
              {time.endsWith(':00') && (
                <Text type="secondary" style={{ fontSize: 11 }}>{time}</Text>
              )}
            </div>
          ))}
        </div>

        {/* Doctor columns with appointments */}
        {activeDoctors.map((doc) => {
          const docApts = getDoctorAppointments(doc.id);
          return (
            <div key={doc.id} style={{ width: colWidth, minWidth: colWidth, position: 'relative', borderRight: '1px solid #f0f0f0' }}>
              {/* Time grid lines */}
              {hours.map((time) => (
                <div
                  key={time}
                  style={{
                    height: HOUR_HEIGHT,
                    borderBottom: time.endsWith(':00') ? '1px solid #e8e8e8' : '1px dashed #f0f0f0',
                    cursor: 'pointer',
                  }}
                  onClick={() => onSlotClick?.(doc.id, time)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Slot ${time} - ${doc.fullName}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSlotClick?.(doc.id, time);
                    }
                  }}
                />
              ))}

              {/* Appointment blocks */}
              {docApts.map((apt) => {
                const top = getTopPosition(apt.startTime);
                const height = getHeight(apt.startTime, apt.endTime);
                return (
                  <div
                    key={apt.id}
                    style={{
                      position: 'absolute',
                      top,
                      left: 4,
                      right: 4,
                      height: Math.max(height - 2, 24),
                      zIndex: 1,
                    }}
                  >
                    <AppointmentCard
                      appointment={apt}
                      compact={height < 50}
                      onClick={onAppointmentClick}
                    />
                  </div>
                );
              })}

              {/* Lunch break indicator */}
              <div
                style={{
                  position: 'absolute',
                  top: getTopPosition('11:30'),
                  left: 0,
                  right: 0,
                  height: getHeight('11:30', '13:00'),
                  backgroundColor: 'rgba(0,0,0,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              >
                <Text type="secondary" style={{ fontSize: 11 }}>{t('appointments.calendar_view.lunchBreak')}</Text>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
