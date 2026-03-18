'use client';

import React, { useState, useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  Card,
  Steps,
  Button,
  Space,
  Form,
  Select,
  DatePicker,
  Input,
  Result,
  Descriptions,
  Tag,
  Alert,
  Typography,
  message,
} from 'antd';
import {
  UserOutlined,
  MedicineBoxOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { PageHeader } from '@/components/common/PageHeader';
import { PatientSearchSelect } from '@/components/appointments/PatientSearchSelect';
import { SlotPicker } from '@/components/appointments/SlotPicker';
import type { AppointmentPatient, AppointmentType, TimeSlot } from '@/types/appointment';
import { appointmentTypeConfig } from '@/types/appointment';
import { mockDoctors, mockDepartments } from '@/mocks/doctors';
import { getTimeSlotsForDoctorDate, mockAppointments } from '@/mocks/appointments';
import { formatDate, calculateAge } from '@/lib/utils';

const { TextArea } = Input;
const { Text } = Typography;

interface BookingData {
  patient?: AppointmentPatient;
  departmentId?: string;
  doctorId?: string;
  appointmentType?: AppointmentType;
  date?: string;
  selectedSlot?: TimeSlot;
  reasonForVisit?: string;
  notes?: string;
}

export default function NewAppointmentPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [currentStep, setCurrentStep] = useState(0);
  const [booking, setBooking] = useState<BookingData>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check conflict: patient already has appointment on selected date
  const hasConflict = useMemo(() => {
    if (!booking.patient || !booking.date) return false;
    return mockAppointments.some(
      (a) =>
        a.patient.id === booking.patient?.id &&
        a.date === booking.date &&
        a.status !== 'cancelled',
    );
  }, [booking.patient, booking.date]);

  // Get available doctors filtered by department
  const filteredDoctors = useMemo(() => {
    if (!booking.departmentId) return mockDoctors;
    return mockDoctors.filter((d) => d.departmentId === booking.departmentId);
  }, [booking.departmentId]);

  // Get time slots for selected doctor and date
  const timeSlots = useMemo(() => {
    if (!booking.doctorId || !booking.date) return [];
    return getTimeSlotsForDoctorDate(booking.doctorId, booking.date);
  }, [booking.doctorId, booking.date]);

  const selectedDoctor = mockDoctors.find((d) => d.id === booking.doctorId);
  const selectedDept = mockDepartments.find((d) => d.id === booking.departmentId);

  const canProceed = (step: number): boolean => {
    switch (step) {
      case 0: return !!booking.patient;
      case 1: return !!booking.departmentId && !!booking.doctorId && !!booking.appointmentType;
      case 2: return !!booking.date && !!booking.selectedSlot;
      case 3: return !!booking.reasonForVisit && booking.reasonForVisit.length >= 10;
      default: return false;
    }
  };

  const handleSubmit = () => {
    message.success(t('appointments.booking.bookingSuccess'));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div>
        <PageHeader
          title={t('appointments.booking.bookingTitle')}
          breadcrumbs={[
            { title: 'Dashboard', href: '/' },
            { title: t('appointments.title'), href: `/${locale}/appointments` },
            { title: t('appointments.newAppointment') },
          ]}
        />
        <Card>
          <Result
            status="success"
            title={t('appointments.booking.bookingSuccess')}
            subTitle={
              <div>
                <p>{t('appointments.patient')}: <strong>{booking.patient?.fullName}</strong></p>
                <p>{t('appointments.doctor')}: <strong>{selectedDoctor?.fullName}</strong></p>
                <p>{t('appointments.date')}: <strong>{booking.date ? formatDate(booking.date) : ''}</strong></p>
                <p>{t('appointments.time')}: <strong>{booking.selectedSlot?.startTime}</strong></p>
              </div>
            }
            extra={[
              <Button
                type="primary"
                key="new"
                onClick={() => {
                  setBooking({});
                  setCurrentStep(0);
                  setIsSubmitted(false);
                }}
              >
                {t('appointments.newAppointment')}
              </Button>,
              <Button key="list" href={`/${locale}/appointments`}>
                {t('appointments.backToList')}
              </Button>,
            ]}
          />
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={t('appointments.newAppointment')}
        breadcrumbs={[
          { title: 'Dashboard', href: '/' },
          { title: t('appointments.title'), href: `/${locale}/appointments` },
          { title: t('appointments.newAppointment') },
        ]}
      />

      <Card>
        <Steps
          current={currentStep}
          style={{ marginBottom: 32 }}
          items={[
            { title: t('appointments.booking.step1'), icon: <UserOutlined /> },
            { title: t('appointments.booking.stepDoctor'), icon: <MedicineBoxOutlined /> },
            { title: t('appointments.booking.stepDateTime'), icon: <CalendarOutlined /> },
            { title: t('appointments.booking.stepConfirm'), icon: <CheckCircleOutlined /> },
          ]}
        />

        {/* Step 1: Select Patient */}
        {currentStep === 0 && (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <Form layout="vertical">
              <Form.Item label={t('appointments.booking.selectPatient')} required>
                <PatientSearchSelect
                  value={booking.patient?.id}
                  onChange={(_, patient) => setBooking((prev) => ({ ...prev, patient }))}
                />
              </Form.Item>
              {booking.patient && (
                <Card size="small" style={{ backgroundColor: '#f6ffed', marginTop: 16 }}>
                  <Descriptions size="small" column={2}>
                    <Descriptions.Item label={t('appointments.fullName')}>
                      <Text strong>{booking.patient.fullName}</Text>
                    </Descriptions.Item>
                    <Descriptions.Item label={t('appointments.mrn')}>
                      <Text code>{booking.patient.mrn}</Text>
                    </Descriptions.Item>
                    <Descriptions.Item label={t('appointments.dob')}>
                      {formatDate(booking.patient.dateOfBirth)} ({calculateAge(booking.patient.dateOfBirth)} {t('appointments.age')})
                    </Descriptions.Item>
                    <Descriptions.Item label={t('appointments.phone')}>{booking.patient.phone}</Descriptions.Item>
                    <Descriptions.Item label={t('appointments.insuranceNumber')}>
                      {booking.patient.insuranceNumber ? (
                        <Tag color="green">{booking.patient.insuranceNumber}</Tag>
                      ) : (
                        <Text type="secondary">{t('appointments.noInsurance')}</Text>
                      )}
                    </Descriptions.Item>
                  </Descriptions>
                </Card>
              )}
            </Form>
          </div>
        )}

        {/* Step 2: Select Department, Doctor, Type */}
        {currentStep === 1 && (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <Form layout="vertical">
              <Form.Item label={t('appointments.department')}>
                <Select
                  placeholder={t('appointments.booking.selectDepartment')}
                  size="large"
                  value={booking.departmentId}
                  onChange={(val) => setBooking((prev) => ({ ...prev, departmentId: val, doctorId: undefined }))}
                  options={mockDepartments.map((d) => ({ label: d.name, value: d.id }))}
                  allowClear
                />
              </Form.Item>
              <Form.Item label={t('appointments.doctor')} required>
                <Select
                  placeholder={t('appointments.booking.selectDoctor')}
                  size="large"
                  value={booking.doctorId}
                  onChange={(val) => {
                    const doc = mockDoctors.find((d) => d.id === val);
                    setBooking((prev) => ({
                      ...prev,
                      doctorId: val,
                      departmentId: doc?.departmentId ?? prev.departmentId,
                    }));
                  }}
                  optionLabelProp="label"
                >
                  {filteredDoctors.map((d) => (
                    <Select.Option key={d.id} value={d.id} label={d.fullName}>
                      <div>
                        <div style={{ fontWeight: 500 }}>{d.fullName} ({d.title})</div>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {d.specialty} | {d.roomName}
                        </Text>
                      </div>
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item label={t('appointments.type')} required>
                <Select
                  placeholder={t('appointments.booking.selectType')}
                  size="large"
                  value={booking.appointmentType}
                  onChange={(val) => setBooking((prev) => ({ ...prev, appointmentType: val }))}
                  options={Object.entries(appointmentTypeConfig).map(([value, config]) => ({
                    label: t(config.label),
                    value,
                  }))}
                />
              </Form.Item>
            </Form>
          </div>
        )}

        {/* Step 3: Select Date & Time Slot */}
        {currentStep === 2 && (
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <Form layout="vertical">
              <Form.Item label={t('appointments.booking.selectDateLabel')} required>
                <DatePicker
                  size="large"
                  style={{ width: '100%' }}
                  format="DD/MM/YYYY"
                  value={booking.date ? dayjs(booking.date) : undefined}
                  onChange={(date) => {
                    setBooking((prev) => ({
                      ...prev,
                      date: date?.format('YYYY-MM-DD'),
                      selectedSlot: undefined,
                    }));
                  }}
                  disabledDate={(current) => current && current.isBefore(dayjs('2026-03-18'), 'day')}
                />
              </Form.Item>

              {hasConflict && (
                <Alert
                  type="warning"
                  showIcon
                  message={t('appointments.booking.conflictWarning')}
                  description={t('appointments.booking.conflictDescription', {
                    name: booking.patient?.fullName ?? '',
                    date: booking.date ? formatDate(booking.date) : '',
                  })}
                  style={{ marginBottom: 16 }}
                />
              )}

              {booking.date && booking.doctorId && (
                <Form.Item label={t('appointments.booking.selectTimeFor', { doctor: selectedDoctor?.fullName ?? '' })} required>
                  <SlotPicker
                    slots={timeSlots}
                    selectedSlotId={booking.selectedSlot?.id}
                    onSelect={(slot) => setBooking((prev) => ({ ...prev, selectedSlot: slot }))}
                  />
                </Form.Item>
              )}

              {!booking.date && (
                <Text type="secondary">{t('appointments.booking.selectDateFirst')}</Text>
              )}
            </Form>
          </div>
        )}

        {/* Step 4: Confirm */}
        {currentStep === 3 && (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <Form layout="vertical">
              <Form.Item label={t('appointments.booking.reasonLabel')} required>
                <TextArea
                  rows={3}
                  placeholder={t('appointments.booking.reasonPlaceholder')}
                  value={booking.reasonForVisit}
                  onChange={(e) => setBooking((prev) => ({ ...prev, reasonForVisit: e.target.value }))}
                  showCount
                  minLength={10}
                />
              </Form.Item>
              <Form.Item label={t('appointments.booking.notesOptional')}>
                <TextArea
                  rows={2}
                  placeholder={t('appointments.booking.notesPlaceholder')}
                  value={booking.notes}
                  onChange={(e) => setBooking((prev) => ({ ...prev, notes: e.target.value }))}
                />
              </Form.Item>

              <Card title={t('appointments.booking.confirmInfo')} size="small" style={{ backgroundColor: '#fafafa', marginTop: 16 }}>
                <Descriptions size="small" column={2} bordered>
                  <Descriptions.Item label={t('appointments.patient')}>
                    <Text strong>{booking.patient?.fullName}</Text>
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.mrn')}>
                    {booking.patient?.mrn}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.doctor')}>
                    {selectedDoctor?.fullName}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.specialty')}>
                    {selectedDoctor?.specialty}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.department')}>
                    {selectedDept?.name}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.room')}>
                    {selectedDoctor?.roomName}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.date')}>
                    {booking.date ? formatDate(booking.date) : ''}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.time')}>
                    <Text strong style={{ color: '#1677ff' }}>
                      {booking.selectedSlot?.startTime} - {booking.selectedSlot?.endTime}
                    </Text>
                  </Descriptions.Item>
                  <Descriptions.Item label={t('appointments.type')} span={2}>
                    {booking.appointmentType && (
                      <Tag color={appointmentTypeConfig[booking.appointmentType].color}>
                        {t(appointmentTypeConfig[booking.appointmentType].label)}
                      </Tag>
                    )}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            </Form>
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
          <Button
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((prev) => prev - 1)}
          >
            {t('common.back')}
          </Button>
          <Space>
            {currentStep < 3 && (
              <Button
                type="primary"
                disabled={!canProceed(currentStep)}
                onClick={() => setCurrentStep((prev) => prev + 1)}
              >
                {t('common.next')}
              </Button>
            )}
            {currentStep === 3 && (
              <Button
                type="primary"
                size="large"
                disabled={!canProceed(3)}
                onClick={handleSubmit}
              >
                {t('appointments.booking.confirmBooking')}
              </Button>
            )}
          </Space>
        </div>
      </Card>
    </div>
  );
}
