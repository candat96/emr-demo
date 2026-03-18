'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  Card,
  Descriptions,
  Tag,
  Steps,
  Button,
  Space,
  Divider,
  Typography,
  Row,
  Col,
  Timeline,
  message,
  Result,
} from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  MedicineBoxOutlined,
  EnvironmentOutlined,
  ArrowLeftOutlined,
  CheckCircleOutlined,
  PlayCircleOutlined,
  LoginOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useParams } from 'next/navigation';
import { PageHeader } from '@/components/common/PageHeader';
import { AppointmentStatusTag } from '@/components/appointments/AppointmentStatusTag';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import { appointmentTypeConfig } from '@/types/appointment';
import { getAppointmentById } from '@/mocks/appointments';
import { formatDate, calculateAge, formatDateTime } from '@/lib/utils';

const { Text } = Typography;

function getStepCurrent(status: AppointmentStatus): number {
  switch (status) {
    case 'scheduled': return 0;
    case 'confirmed': return 1;
    case 'checked_in': return 2;
    case 'in_progress': return 3;
    case 'completed': return 4;
    default: return -1;
  }
}

export default function AppointmentDetailPage() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const id = params?.id as string;

  const [appointment, setAppointment] = useState<Appointment | undefined>(() => getAppointmentById(id));

  const stepItems = [
    { title: t('appointments.status.scheduled'), icon: <CalendarOutlined /> },
    { title: t('appointments.status.confirmed'), icon: <CheckCircleOutlined /> },
    { title: t('appointments.actions.checkIn'), icon: <LoginOutlined /> },
    { title: t('appointments.status.inProgress'), icon: <PlayCircleOutlined /> },
    { title: t('appointments.status.completed'), icon: <CheckCircleOutlined /> },
  ];

  if (!appointment) {
    return (
      <div>
        <PageHeader
          title={t('appointments.appointmentDetail')}
          breadcrumbs={[
            { title: 'Dashboard', href: '/' },
            { title: t('appointments.title'), href: `/${locale}/appointments` },
            { title: t('appointments.detail') },
          ]}
        />
        <Card>
          <Result
            status="404"
            title={t('appointments.notFound')}
            subTitle={t('appointments.notFoundDesc', { id })}
            extra={
              <Button type="primary" href={`/${locale}/appointments`}>
                {t('appointments.backToList')}
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  const stepCurrent = getStepCurrent(appointment.status);
  const isCancelledOrNoShow = appointment.status === 'cancelled' || appointment.status === 'no_show';
  const typeConfig = appointmentTypeConfig[appointment.type];

  const handleStatusChange = (newStatus: AppointmentStatus) => {
    setAppointment((prev) => prev ? { ...prev, status: newStatus } : prev);
    message.success(t('appointments.statusUpdated', { status: t(`appointments.status.${newStatus === 'checked_in' ? 'checkedIn' : newStatus === 'in_progress' ? 'inProgress' : newStatus === 'no_show' ? 'noShow' : newStatus}`) }));
  };

  return (
    <div>
      <PageHeader
        title={`${t('appointments.title')} - ${appointment.appointmentNumber}`}
        breadcrumbs={[
          { title: 'Dashboard', href: '/' },
          { title: t('appointments.title'), href: `/${locale}/appointments` },
          { title: appointment.appointmentNumber },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} href={`/${locale}/appointments`}>
            {t('common.back')}
          </Button>
        }
      />

      {/* Status Timeline */}
      <Card style={{ marginBottom: 16 }}>
        {!isCancelledOrNoShow ? (
          <Steps
            current={stepCurrent}
            items={stepItems}
          />
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <AppointmentStatusTag status={appointment.status} />
            <Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
              {appointment.status === 'cancelled' ? t('appointments.cancelledMessage') : t('appointments.noShowMessage')}
            </Text>
          </div>
        )}
      </Card>

      <Row gutter={[16, 16]}>
        {/* Left column: Appointment details */}
        <Col xs={24} lg={16}>
          {/* Appointment Info */}
          <Card
            title={
              <Space>
                <CalendarOutlined />
                <span>{t('appointments.appointmentInfo')}</span>
              </Space>
            }
            style={{ marginBottom: 16 }}
          >
            <Descriptions column={{ xs: 1, sm: 2 }} bordered size="small">
              <Descriptions.Item label={t('appointments.appointmentNumber')}>
                <Text code>{appointment.appointmentNumber}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('common.status')}>
                <AppointmentStatusTag status={appointment.status} />
              </Descriptions.Item>
              <Descriptions.Item label={t('appointments.date')}>
                <CalendarOutlined style={{ marginRight: 4 }} />
                {formatDate(appointment.date)}
              </Descriptions.Item>
              <Descriptions.Item label={t('appointments.time')}>
                <ClockCircleOutlined style={{ marginRight: 4 }} />
                <Text strong>{appointment.startTime} - {appointment.endTime}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('appointments.type')}>
                <Tag color={typeConfig.color}>{t(typeConfig.label)}</Tag>
              </Descriptions.Item>
              {appointment.queueNumber && (
                <Descriptions.Item label={t('appointments.queueNumber')}>
                  <Text strong style={{ fontSize: 18, color: '#1677ff' }}>#{appointment.queueNumber}</Text>
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t('appointments.reason')} span={2}>
                {appointment.reasonForVisit}
              </Descriptions.Item>
              {appointment.notes && (
                <Descriptions.Item label={t('appointments.notes')} span={2}>
                  {appointment.notes}
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t('appointments.createdAt')}>
                {formatDateTime(appointment.createdAt)}
              </Descriptions.Item>
              <Descriptions.Item label={t('appointments.updatedAt')}>
                {formatDateTime(appointment.updatedAt)}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Patient Info */}
          <Card
            title={
              <Space>
                <UserOutlined />
                <span>{t('appointments.patientInfo')}</span>
              </Space>
            }
            style={{ marginBottom: 16 }}
          >
            <Descriptions column={{ xs: 1, sm: 2 }} bordered size="small">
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
                  <Tag color="green">{appointment.patient.insuranceNumber}</Tag>
                ) : (
                  <Text type="secondary">{t('appointments.noInsurance')}</Text>
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Doctor & Room Info */}
          <Card
            title={
              <Space>
                <MedicineBoxOutlined />
                <span>{t('appointments.doctorAndRoom')}</span>
              </Space>
            }
          >
            <Descriptions column={{ xs: 1, sm: 2 }} bordered size="small">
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
          </Card>
        </Col>

        {/* Right column: Actions */}
        <Col xs={24} lg={8}>
          <Card title={t('common.actions')} style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              {appointment.status === 'scheduled' && (
                <Button
                  type="primary"
                  block
                  icon={<CheckCircleOutlined />}
                  onClick={() => handleStatusChange('confirmed')}
                >
                  {t('appointments.confirmAppointment')}
                </Button>
              )}
              {appointment.status === 'confirmed' && (
                <Button
                  type="primary"
                  block
                  icon={<LoginOutlined />}
                  style={{ backgroundColor: '#faad14', borderColor: '#faad14' }}
                  onClick={() => handleStatusChange('checked_in')}
                >
                  {t('appointments.checkInPatient')}
                </Button>
              )}
              {appointment.status === 'checked_in' && (
                <Button
                  type="primary"
                  block
                  icon={<PlayCircleOutlined />}
                  style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
                  onClick={() => handleStatusChange('in_progress')}
                >
                  {t('appointments.actions.startExam')}
                </Button>
              )}
              {appointment.status === 'in_progress' && (
                <Button
                  type="primary"
                  block
                  icon={<CheckCircleOutlined />}
                  onClick={() => handleStatusChange('completed')}
                >
                  {t('appointments.completeExam')}
                </Button>
              )}
              {!isCancelledOrNoShow && appointment.status !== 'completed' && (
                <>
                  <Divider style={{ margin: '8px 0' }} />
                  <Button
                    block
                    onClick={() => message.info(t('appointments.rescheduleInDev'))}
                  >
                    {t('appointments.rescheduleAppointment')}
                  </Button>
                  <Button
                    danger
                    block
                    icon={<CloseCircleOutlined />}
                    onClick={() => handleStatusChange('cancelled')}
                  >
                    {t('appointments.cancelAppointment')}
                  </Button>
                </>
              )}
            </Space>
          </Card>

          {/* Activity Timeline */}
          <Card title={t('appointments.activityHistory')}>
            <Timeline
              items={[
                {
                  color: 'blue',
                  children: (
                    <div>
                      <div style={{ fontWeight: 500 }}>{t('appointments.activity.created')}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(appointment.createdAt)}</Text>
                    </div>
                  ),
                },
                ...(appointment.status !== 'scheduled' ? [{
                  color: 'cyan' as const,
                  children: (
                    <div>
                      <div style={{ fontWeight: 500 }}>{t('appointments.activity.confirmed')}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>{t('appointments.activity.receptionConfirm')}</Text>
                    </div>
                  ),
                }] : []),
                ...(appointment.status === 'checked_in' || appointment.status === 'in_progress' || appointment.status === 'completed' ? [{
                  color: 'gold' as const,
                  children: (
                    <div>
                      <div style={{ fontWeight: 500 }}>{t('appointments.activity.patientCheckIn')}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>{t('appointments.activity.assignQueue', { number: String(appointment.queueNumber ?? '-') })}</Text>
                    </div>
                  ),
                }] : []),
                ...(appointment.status === 'in_progress' || appointment.status === 'completed' ? [{
                  color: 'green' as const,
                  children: (
                    <div>
                      <div style={{ fontWeight: 500 }}>{t('appointments.activity.startExam')}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>{appointment.doctor.fullName}</Text>
                    </div>
                  ),
                }] : []),
                ...(appointment.status === 'completed' ? [{
                  color: 'gray' as const,
                  children: (
                    <div>
                      <div style={{ fontWeight: 500 }}>{t('appointments.activity.completeExam')}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(appointment.updatedAt)}</Text>
                    </div>
                  ),
                }] : []),
                ...(appointment.status === 'cancelled' ? [{
                  color: 'red' as const,
                  children: (
                    <div>
                      <div style={{ fontWeight: 500 }}>{t('appointments.activity.cancelled')}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>{t('appointments.activity.patientRequestCancel')}</Text>
                    </div>
                  ),
                }] : []),
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
