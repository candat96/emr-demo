'use client';

import React from 'react';
import { Modal, Descriptions, Tag, Steps, Button, Space, Divider, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import {
  UserOutlined,
  PhoneOutlined,
  MedicineBoxOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import { appointmentTypeConfig } from '@/types/appointment';
import { AppointmentStatusTag } from './AppointmentStatusTag';
import { formatDate, calculateAge } from '@/lib/utils';

const { Text } = Typography;

interface AppointmentModalProps {
  appointment: Appointment | null;
  open: boolean;
  onClose: () => void;
  onStatusChange?: (id: string, status: AppointmentStatus) => void;
}

function getStepCurrent(status: AppointmentStatus): number {
  switch (status) {
    case 'scheduled': return 0;
    case 'confirmed': return 1;
    case 'checked_in': return 2;
    case 'in_progress': return 3;
    case 'completed': return 4;
    case 'cancelled': return -1;
    case 'no_show': return -1;
    default: return 0;
  }
}

export function AppointmentModal({ appointment, open, onClose, onStatusChange }: AppointmentModalProps) {
  const t = useTranslations();

  if (!appointment) return null;

  const stepCurrent = getStepCurrent(appointment.status);
  const isCancelledOrNoShow = appointment.status === 'cancelled' || appointment.status === 'no_show';

  const stepItems = [
    { title: t('appointments.status.scheduled'), description: 'Scheduled' },
    { title: t('appointments.status.confirmed'), description: 'Confirmed' },
    { title: t('appointments.actions.checkIn'), description: 'Checked in' },
    { title: t('appointments.status.inProgress'), description: 'In progress' },
    { title: t('appointments.status.completed'), description: 'Completed' },
  ];

  return (
    <Modal
      title={
        <Space>
          <CalendarOutlined />
          <span>{t('appointments.appointmentDetail')} - {appointment.appointmentNumber}</span>
        </Space>
      }
      open={open}
      onCancel={onClose}
      width={720}
      footer={
        <Space>
          {appointment.status === 'scheduled' && (
            <Button type="primary" onClick={() => onStatusChange?.(appointment.id, 'confirmed')}>
              {t('appointments.actions.confirm')}
            </Button>
          )}
          {appointment.status === 'confirmed' && (
            <Button type="primary" style={{ backgroundColor: '#faad14', borderColor: '#faad14' }}
              onClick={() => onStatusChange?.(appointment.id, 'checked_in')}>
              {t('appointments.actions.checkIn')}
            </Button>
          )}
          {appointment.status === 'checked_in' && (
            <Button type="primary" style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
              onClick={() => onStatusChange?.(appointment.id, 'in_progress')}>
              {t('appointments.actions.startExam')}
            </Button>
          )}
          {appointment.status === 'in_progress' && (
            <Button type="primary" onClick={() => onStatusChange?.(appointment.id, 'completed')}>
              {t('appointments.actions.complete')}
            </Button>
          )}
          {!isCancelledOrNoShow && appointment.status !== 'completed' && (
            <>
              <Button danger onClick={() => onStatusChange?.(appointment.id, 'cancelled')}>
                {t('appointments.actions.cancel')}
              </Button>
              <Button onClick={onClose}>{t('appointments.actions.reschedule')}</Button>
            </>
          )}
          <Button onClick={onClose}>{t('appointments.actions.close')}</Button>
        </Space>
      }
    >
      {/* Status Timeline */}
      {!isCancelledOrNoShow ? (
        <Steps
          current={stepCurrent}
          size="small"
          items={stepItems}
          style={{ marginBottom: 24 }}
        />
      ) : (
        <div style={{ marginBottom: 24, textAlign: 'center' }}>
          <AppointmentStatusTag status={appointment.status} />
        </div>
      )}

      <Divider style={{ margin: '16px 0' }} />

      {/* Appointment Info */}
      <Descriptions
        column={2}
        size="small"
        bordered
        title={
          <Space>
            <CalendarOutlined />
            <span>{t('appointments.appointmentInfo')}</span>
          </Space>
        }
      >
        <Descriptions.Item label={t('appointments.date')}>
          {formatDate(appointment.date)}
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.time')}>
          <ClockCircleOutlined style={{ marginRight: 4 }} />
          {appointment.startTime} - {appointment.endTime}
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.type')}>
          <Tag color={appointmentTypeConfig[appointment.type].color}>
            {t(appointmentTypeConfig[appointment.type].label)}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t('common.status')}>
          <AppointmentStatusTag status={appointment.status} />
        </Descriptions.Item>
        {appointment.queueNumber && (
          <Descriptions.Item label={t('appointments.queueNumber')}>
            <Text strong style={{ fontSize: 16, color: '#1677ff' }}>
              #{appointment.queueNumber}
            </Text>
          </Descriptions.Item>
        )}
        <Descriptions.Item label={t('appointments.reason')} span={appointment.queueNumber ? 1 : 2}>
          {appointment.reasonForVisit}
        </Descriptions.Item>
        {appointment.notes && (
          <Descriptions.Item label={t('appointments.notes')} span={2}>
            {appointment.notes}
          </Descriptions.Item>
        )}
      </Descriptions>

      <Divider style={{ margin: '16px 0' }} />

      {/* Patient Info */}
      <Descriptions
        column={2}
        size="small"
        bordered
        title={
          <Space>
            <UserOutlined />
            <span>{t('appointments.patientInfo')}</span>
          </Space>
        }
      >
        <Descriptions.Item label={t('appointments.fullName')}>
          <Text strong>{appointment.patient.fullName}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.mrn')}>
          <Text code>{appointment.patient.mrn}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.dob')}>
          {formatDate(appointment.patient.dateOfBirth)} ({calculateAge(appointment.patient.dateOfBirth)} {t('appointments.age')})
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.genderLabel')}>
          {appointment.patient.gender === 'male' ? t('common.male') : appointment.patient.gender === 'female' ? t('common.female') : t('common.other')}
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.phone')}>
          <PhoneOutlined style={{ marginRight: 4 }} />
          {appointment.patient.phone}
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.insuranceNumber')}>
          {appointment.patient.insuranceNumber ? (
            <Text code>{appointment.patient.insuranceNumber}</Text>
          ) : (
            <Text type="secondary">{t('appointments.noInsurance')}</Text>
          )}
        </Descriptions.Item>
      </Descriptions>

      <Divider style={{ margin: '16px 0' }} />

      {/* Doctor & Room Info */}
      <Descriptions
        column={2}
        size="small"
        bordered
        title={
          <Space>
            <MedicineBoxOutlined />
            <span>{t('appointments.doctorAndRoom')}</span>
          </Space>
        }
      >
        <Descriptions.Item label={t('appointments.doctor')}>
          <Text strong>{appointment.doctor.fullName}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.specialty')}>
          {appointment.doctor.specialty}
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.department')}>
          {appointment.department.name}
        </Descriptions.Item>
        <Descriptions.Item label={t('appointments.room')}>
          <EnvironmentOutlined style={{ marginRight: 4 }} />
          {appointment.room.name} ({appointment.room.code})
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
