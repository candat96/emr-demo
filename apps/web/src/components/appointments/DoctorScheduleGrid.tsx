'use client';

import React, { useState } from 'react';
import { Table, Tag, Button, message, Tooltip } from 'antd';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import { CheckOutlined, CloseOutlined, EditOutlined } from '@ant-design/icons';
import type { DoctorSchedule, DayOfWeek } from '@/types/appointment';
import { dayOfWeekLabelKeys } from '@/types/appointment';

interface DoctorScheduleGridProps {
  schedules: DoctorSchedule[];
}

const days: DayOfWeek[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

function SlotCell({
  available,
  editable,
  onToggle,
  label,
  enableTooltip,
  disableTooltip,
}: {
  available: boolean;
  editable: boolean;
  onToggle: () => void;
  label: string;
  enableTooltip: string;
  disableTooltip: string;
}) {
  if (editable) {
    return (
      <Tooltip title={available ? disableTooltip : enableTooltip}>
        <Tag
          color={available ? 'green' : 'default'}
          style={{ cursor: 'pointer', minWidth: 44, textAlign: 'center' }}
          onClick={onToggle}
        >
          {available ? <CheckOutlined /> : <CloseOutlined />}
        </Tag>
      </Tooltip>
    );
  }
  return available ? (
    <Tag color="green"><CheckOutlined /> {label}</Tag>
  ) : (
    <Tag color="default"><CloseOutlined /></Tag>
  );
}

export function DoctorScheduleGrid({ schedules: initialSchedules }: DoctorScheduleGridProps) {
  const t = useTranslations();
  const [schedules, setSchedules] = useState(initialSchedules);
  const [editMode, setEditMode] = useState(false);

  const toggleSlot = (doctorId: string, dayIndex: number, shift: 'morning' | 'afternoon') => {
    setSchedules((prev) =>
      prev.map((s) => {
        if (s.doctorId !== doctorId) return s;
        return {
          ...s,
          weekSlots: s.weekSlots.map((ws, idx) => {
            if (idx !== dayIndex) return ws;
            return { ...ws, [shift]: !ws[shift] };
          }),
        };
      }),
    );
  };

  const columns: ColumnsType<DoctorSchedule> = [
    {
      title: t('appointments.doctor'),
      key: 'doctor',
      width: 200,
      fixed: 'left',
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.doctorName}</div>
          <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.specialty} | {record.roomName}</div>
        </div>
      ),
    },
    ...days.map((day, dayIndex) => ({
      title: t(dayOfWeekLabelKeys[day]),
      key: day,
      width: 140,
      align: 'center' as const,
      render: (_: unknown, record: DoctorSchedule) => {
        const slot = record.weekSlots[dayIndex];
        if (!slot) return null;
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
            <SlotCell
              available={slot.morning}
              editable={editMode}
              onToggle={() => toggleSlot(record.doctorId, dayIndex, 'morning')}
              label={t('appointments.schedule.morningShort')}
              enableTooltip={t('appointments.schedule.clickToEnable')}
              disableTooltip={t('appointments.schedule.clickToDisable')}
            />
            <SlotCell
              available={slot.afternoon}
              editable={editMode}
              onToggle={() => toggleSlot(record.doctorId, dayIndex, 'afternoon')}
              label={t('appointments.schedule.afternoonShort')}
              enableTooltip={t('appointments.schedule.clickToEnable')}
              disableTooltip={t('appointments.schedule.clickToDisable')}
            />
          </div>
        );
      },
    })),
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#8c8c8c' }}>
          <span><Tag color="green" style={{ fontSize: 11 }}><CheckOutlined /> {t('appointments.schedule.morningShort')}</Tag> = {t('appointments.schedule.morningLabel')}</span>
          <span><Tag color="green" style={{ fontSize: 11 }}><CheckOutlined /> {t('appointments.schedule.afternoonShort')}</Tag> = {t('appointments.schedule.afternoonLabel')}</span>
          <span><Tag color="default" style={{ fontSize: 11 }}><CloseOutlined /></Tag> = {t('appointments.schedule.offLabel')}</span>
        </div>
        <Button
          type={editMode ? 'primary' : 'default'}
          icon={<EditOutlined />}
          onClick={() => {
            if (editMode) {
              message.success(t('appointments.schedule.savedSchedule'));
            }
            setEditMode(!editMode);
          }}
        >
          {editMode ? t('appointments.schedule.saveSchedule') : t('appointments.schedule.editBtn')}
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={schedules}
        rowKey="doctorId"
        pagination={false}
        bordered
        size="middle"
        scroll={{ x: 1200 }}
      />
    </div>
  );
}
