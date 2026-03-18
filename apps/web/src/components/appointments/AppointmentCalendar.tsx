'use client';

import React, { useState, useMemo } from 'react';
import { Segmented, Button, Space, Select, Calendar, Badge, Typography } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import dayjs from 'dayjs';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import { mockDoctors, mockDepartments } from '@/mocks/doctors';
import { DayView } from './DayView';
import { WeekView } from './WeekView';

const { Text } = Typography;

type CalendarViewMode = 'day' | 'week' | 'month';

const statusColorMap: Record<AppointmentStatus, string> = {
  scheduled: 'processing',
  confirmed: 'success',
  checked_in: 'warning',
  in_progress: 'success',
  completed: 'default',
  cancelled: 'error',
  no_show: 'warning',
};

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onAppointmentClick: (appointment: Appointment) => void;
  onSlotClick?: (doctorId: string, time: string, date: string) => void;
}

export function AppointmentCalendar({ appointments, onAppointmentClick, onSlotClick }: AppointmentCalendarProps) {
  const t = useTranslations();
  const [viewMode, setViewMode] = useState<CalendarViewMode>('day');
  const [currentDate, setCurrentDate] = useState(dayjs('2026-03-18'));
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);
  const [selectedDeptId, setSelectedDeptId] = useState<string | undefined>(undefined);

  const filteredAppointments = useMemo(() => {
    let result = appointments;
    if (selectedDoctorId) {
      result = result.filter((a) => a.doctor.id === selectedDoctorId);
    }
    if (selectedDeptId) {
      result = result.filter((a) => a.department.id === selectedDeptId);
    }
    return result;
  }, [appointments, selectedDoctorId, selectedDeptId]);

  const filteredDoctors = useMemo(() => {
    let docs = mockDoctors;
    if (selectedDeptId) {
      docs = docs.filter((d) => d.departmentId === selectedDeptId);
    }
    return docs;
  }, [selectedDeptId]);

  const getMonday = (d: dayjs.Dayjs) => {
    const day = d.day();
    const diff = day === 0 ? -6 : 1 - day;
    return d.add(diff, 'day');
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const unit = viewMode === 'day' ? 'day' : viewMode === 'week' ? 'week' : 'month';
    const amount = direction === 'prev' ? -1 : 1;
    setCurrentDate((prev) => prev.add(amount, unit));
  };

  const goToToday = () => setCurrentDate(dayjs('2026-03-18'));

  const dateLabel = useMemo(() => {
    if (viewMode === 'day') return currentDate.format('dddd, DD/MM/YYYY');
    if (viewMode === 'week') {
      const mon = getMonday(currentDate);
      const sun = mon.add(6, 'day');
      return `${mon.format('DD/MM')} - ${sun.format('DD/MM/YYYY')}`;
    }
    return currentDate.format('MM/YYYY');
  }, [currentDate, viewMode]);

  const getMonthCellData = (date: dayjs.Dayjs) => {
    return filteredAppointments.filter(
      (a) => a.date === date.format('YYYY-MM-DD'),
    );
  };

  return (
    <div>
      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <Space size="middle">
          <Segmented
            value={viewMode}
            onChange={(v) => setViewMode(v as CalendarViewMode)}
            options={[
              { label: t('appointments.calendar_view.dayView'), value: 'day' },
              { label: t('appointments.calendar_view.weekView'), value: 'week' },
              { label: t('appointments.calendar_view.monthView'), value: 'month' },
            ]}
          />
          <Space>
            <Button icon={<LeftOutlined />} onClick={() => navigateDate('prev')} />
            <Button onClick={goToToday}>{t('appointments.calendar_view.today')}</Button>
            <Button icon={<RightOutlined />} onClick={() => navigateDate('next')} />
          </Space>
          <Text strong style={{ fontSize: 16 }}>{dateLabel}</Text>
        </Space>

        <Space>
          <Select
            placeholder={t('appointments.queue_detail.allDepartments')}
            allowClear
            style={{ width: 160 }}
            value={selectedDeptId}
            onChange={setSelectedDeptId}
            options={mockDepartments.map((d) => ({ label: d.name, value: d.id }))}
          />
          <Select
            placeholder={t('appointments.doctor')}
            allowClear
            style={{ width: 200 }}
            value={selectedDoctorId}
            onChange={setSelectedDoctorId}
            options={filteredDoctors.map((d) => ({ label: d.fullName, value: d.id }))}
          />
        </Space>
      </div>

      {/* Calendar Views */}
      {viewMode === 'day' && (
        <DayView
          date={currentDate.format('YYYY-MM-DD')}
          appointments={filteredAppointments}
          doctors={filteredDoctors}
          onAppointmentClick={onAppointmentClick}
          onSlotClick={(doctorId, time) => onSlotClick?.(doctorId, time, currentDate.format('YYYY-MM-DD'))}
        />
      )}

      {viewMode === 'week' && (
        <WeekView
          startDate={getMonday(currentDate).format('YYYY-MM-DD')}
          appointments={filteredAppointments}
          onAppointmentClick={onAppointmentClick}
          onDayClick={(date) => {
            setCurrentDate(dayjs(date));
            setViewMode('day');
          }}
        />
      )}

      {viewMode === 'month' && (
        <Calendar
          value={currentDate}
          onSelect={(date) => {
            setCurrentDate(date);
            setViewMode('day');
          }}
          fullCellRender={(date) => {
            const apts = getMonthCellData(date);
            const isCurrentMonth = date.month() === currentDate.month();
            return (
              <div
                style={{
                  padding: 4,
                  minHeight: 80,
                  opacity: isCurrentMonth ? 1 : 0.4,
                }}
              >
                <div style={{
                  fontWeight: date.format('YYYY-MM-DD') === '2026-03-18' ? 700 : 400,
                  color: date.format('YYYY-MM-DD') === '2026-03-18' ? '#1677ff' : undefined,
                  marginBottom: 4,
                }}>
                  {date.date()}
                </div>
                {apts.slice(0, 3).map((apt) => (
                  <Badge
                    key={apt.id}
                    status={statusColorMap[apt.status] as 'processing' | 'success' | 'default' | 'error' | 'warning'}
                    text={
                      <span style={{ fontSize: 11 }}>
                        {apt.startTime} {apt.patient.fullName.split(' ').pop()}
                      </span>
                    }
                    style={{ display: 'block', marginBottom: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}
                  />
                ))}
                {apts.length > 3 && (
                  <Text type="secondary" style={{ fontSize: 10 }}>
                    {t('appointments.calendar_view.more', { count: apts.length - 3 })}
                  </Text>
                )}
              </div>
            );
          }}
        />
      )}
    </div>
  );
}
