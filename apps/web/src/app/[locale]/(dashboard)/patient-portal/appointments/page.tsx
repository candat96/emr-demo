'use client';

import React, { useState, useMemo } from 'react';
import { Typography, Segmented, Button, Empty, Modal } from 'antd';
import { PlusOutlined, CalendarOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { AppointmentCard } from '@/components/patient-portal/AppointmentCard';
import { mockPatientAppointments } from '@/mocks/patientPortalData';

const { Text } = Typography;

type TabKey = 'upcoming' | 'past';

export default function PatientAppointmentsPage() {
  const t = useTranslations('patientPortal.appointments');
  const tCommon = useTranslations('common');
  const [activeTab, setActiveTab] = useState<TabKey>('upcoming');

  const upcomingAppointments = useMemo(
    () =>
      mockPatientAppointments.filter(
        (a) => a.status === 'confirmed' || a.status === 'pending',
      ),
    [],
  );

  const pastAppointments = useMemo(
    () =>
      mockPatientAppointments.filter(
        (a) => a.status === 'completed' || a.status === 'cancelled',
      ),
    [],
  );

  const currentList = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

  const handleCancel = (id: string) => {
    Modal.confirm({
      title: t('cancel'),
      content: t('cancelConfirm'),
      okText: tCommon('confirm'),
      cancelText: tCommon('cancel'),
      okButtonProps: { danger: true, style: { minHeight: 44 } },
      cancelButtonProps: { style: { minHeight: 44 } },
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      <PageHeader
        title={t('title')}
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            style={{ minHeight: 48 }}
          >
            {t('bookNew')}
          </Button>
        }
      />

      <Segmented
        value={activeTab}
        onChange={(val) => setActiveTab(val as TabKey)}
        options={[
          { label: t('upcoming'), value: 'upcoming' },
          { label: t('past'), value: 'past' },
        ]}
        block
        size="large"
        className="mb-4"
      />

      {currentList.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Text type="secondary" className="text-base">
              {t('noAppointments')}
            </Text>
          }
        >
          {activeTab === 'upcoming' && (
            <Button type="primary" icon={<CalendarOutlined />} size="large" style={{ minHeight: 48 }}>
              {t('bookNew')}
            </Button>
          )}
        </Empty>
      ) : (
        currentList.map((apt) => (
          <AppointmentCard
            key={apt.id}
            appointment={apt}
            onViewDetail={(id) => {/* navigate to detail */}}
            onCancel={activeTab === 'upcoming' ? handleCancel : undefined}
          />
        ))
      )}
    </div>
  );
}
