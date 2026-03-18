'use client';

import React, { useState } from 'react';
import { Card, message } from 'antd';
import { useTranslations, useLocale } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { AppointmentCalendar } from '@/components/appointments/AppointmentCalendar';
import { AppointmentModal } from '@/components/appointments/AppointmentModal';
import type { Appointment } from '@/types/appointment';
import { mockAppointments } from '@/mocks/appointments';

export default function CalendarPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleAppointmentClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setModalOpen(true);
  };

  const handleSlotClick = (doctorId: string, time: string, date: string) => {
    message.info(t('appointments.booking.bookingMsg', { date, time }));
  };

  return (
    <div>
      <PageHeader
        title={t('appointments.calendarTitle')}
        breadcrumbs={[
          { title: 'Dashboard', href: '/' },
          { title: t('appointments.title'), href: `/${locale}/appointments` },
          { title: t('appointments.calendar') },
        ]}
        onAdd={() => {
          if (typeof window !== 'undefined') {
            window.location.href = `/${locale}/appointments/new`;
          }
        }}
        addLabel={t('appointments.newAppointment')}
      />

      <Card>
        <AppointmentCalendar
          appointments={mockAppointments}
          onAppointmentClick={handleAppointmentClick}
          onSlotClick={handleSlotClick}
        />
      </Card>

      <AppointmentModal
        appointment={selectedAppointment}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedAppointment(null);
        }}
      />
    </div>
  );
}
