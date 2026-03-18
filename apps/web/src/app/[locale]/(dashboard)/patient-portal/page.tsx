'use client';

import React from 'react';
import { Typography, Button } from 'antd';
import {
  CalendarOutlined,
  MedicineBoxOutlined,
  ExperimentOutlined,
  MessageOutlined,
  DollarOutlined,
  ReadOutlined,
  PlusOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PatientDashboardCard } from '@/components/patient-portal/PatientDashboardCard';
import { AppointmentCard } from '@/components/patient-portal/AppointmentCard';
import { LabResultCard } from '@/components/patient-portal/LabResultCard';
import { MedicationCard } from '@/components/patient-portal/MedicationCard';
import { PaymentCard } from '@/components/patient-portal/PaymentCard';
import {
  mockPatientAppointments,
  mockPatientLabResults,
  mockMedicationReminders,
  mockPatientPayments,
  mockHealthArticles,
  mockMessageThreads,
} from '@/mocks/patientPortalData';

const { Title, Text } = Typography;

export default function PatientPortalDashboardPage() {
  const router = useRouter();
  const t = useTranslations('patientPortal');
  const tDash = useTranslations('patientPortal.dashboard');

  // Upcoming appointments (future + confirmed/pending)
  const upcomingAppointments = mockPatientAppointments
    .filter((a) => a.status === 'confirmed' || a.status === 'pending')
    .slice(0, 2);

  // Today's medication reminders
  const todayReminders = mockMedicationReminders.slice(0, 4);

  // Recent lab results
  const recentResults = mockPatientLabResults.slice(0, 2);

  // Unpaid bills
  const unpaidPayments = mockPatientPayments.filter((p) => p.status === 'unpaid');
  const unpaidTotal = unpaidPayments.reduce((sum, p) => sum + p.patientAmount, 0);

  // Unread messages
  const unreadCount = mockMessageThreads.reduce((sum, t) => sum + t.unreadCount, 0);

  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between py-4">
        <div>
          <Title level={4} className="!mb-0">
            {t('greeting', { name: 'Minh' })}
          </Title>
        </div>
        <Button
          type="text"
          icon={<BellOutlined className="text-xl" />}
          size="large"
          style={{ minWidth: 48, minHeight: 48 }}
          aria-label="Notifications"
        />
      </div>

      {/* Upcoming Appointments */}
      <PatientDashboardCard
        title={tDash('upcomingAppointments')}
        icon={<CalendarOutlined className="text-blue-500" />}
        onViewAll={() => router.push('/patient-portal/appointments')}
        viewAllLabel={t('viewAll')}
        empty={upcomingAppointments.length === 0}
        emptyText={tDash('noUpcomingAppointments')}
      >
        {upcomingAppointments.map((apt) => (
          <AppointmentCard
            key={apt.id}
            appointment={apt}
            compact
            onViewDetail={() => router.push('/patient-portal/appointments')}
          />
        ))}
        <Button
          type="dashed"
          block
          icon={<PlusOutlined />}
          size="large"
          style={{ minHeight: 48 }}
          onClick={() => router.push('/patient-portal/appointments')}
        >
          {tDash('bookAppointment')}
        </Button>
      </PatientDashboardCard>

      {/* Today's Medications */}
      <PatientDashboardCard
        title={tDash('todayMedications')}
        icon={<MedicineBoxOutlined className="text-teal-500" />}
        onViewAll={() => router.push('/patient-portal/prescriptions')}
        viewAllLabel={t('viewAll')}
        empty={todayReminders.length === 0}
        emptyText={tDash('noMedications')}
      >
        {todayReminders.map((rem) => (
          <MedicationCard key={rem.id} reminder={rem} compact />
        ))}
      </PatientDashboardCard>

      {/* Recent Lab Results */}
      <PatientDashboardCard
        title={tDash('recentResults')}
        icon={<ExperimentOutlined className="text-green-500" />}
        onViewAll={() => router.push('/patient-portal/results')}
        viewAllLabel={t('viewAll')}
        empty={recentResults.length === 0}
        emptyText={tDash('noRecentResults')}
      >
        {recentResults.map((res) => (
          <LabResultCard
            key={res.id}
            result={res}
            compact
            onClick={() => router.push('/patient-portal/results')}
          />
        ))}
      </PatientDashboardCard>

      {/* Unread Messages */}
      <PatientDashboardCard
        title={tDash('unreadMessages')}
        icon={<MessageOutlined className="text-purple-500" />}
        badgeCount={unreadCount}
        onViewAll={() => router.push('/patient-portal/messages')}
        viewAllLabel={t('viewAll')}
        empty={unreadCount === 0}
        emptyText={tDash('noUnreadMessages')}
      >
        {mockMessageThreads
          .filter((th) => th.unreadCount > 0)
          .slice(0, 2)
          .map((th) => (
            <div
              key={th.id}
              className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0 cursor-pointer"
              onClick={() => router.push('/patient-portal/messages')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') router.push('/patient-portal/messages');
              }}
            >
              <MedicineBoxOutlined className="text-blue-500 text-lg" />
              <div className="flex-1 min-w-0">
                <Text strong className="text-sm block">
                  {th.doctorName}
                </Text>
                <Text type="secondary" className="text-sm block truncate">
                  {th.lastMessage}
                </Text>
              </div>
            </div>
          ))}
      </PatientDashboardCard>

      {/* Unpaid Bills */}
      <PatientDashboardCard
        title={tDash('unpaidBills')}
        icon={<DollarOutlined className="text-red-500" />}
        badgeCount={unpaidPayments.length}
        onViewAll={() => router.push('/patient-portal/payments')}
        viewAllLabel={t('viewAll')}
        empty={unpaidPayments.length === 0}
        emptyText={tDash('noUnpaidBills')}
      >
        {unpaidPayments.slice(0, 2).map((pay) => (
          <PaymentCard
            key={pay.id}
            payment={pay}
            onPay={() => router.push('/patient-portal/payments')}
          />
        ))}
      </PatientDashboardCard>

      {/* Health Articles */}
      <PatientDashboardCard
        title={tDash('healthArticles')}
        icon={<ReadOutlined className="text-amber-500" />}
      >
        {mockHealthArticles.slice(0, 2).map((article) => (
          <div
            key={article.id}
            className="flex gap-3 py-3 border-b border-gray-50 last:border-0 cursor-pointer"
            role="button"
            tabIndex={0}
          >
            <div
              className="w-16 h-16 rounded-lg bg-gray-200 flex-shrink-0"
              aria-hidden="true"
            />
            <div className="flex-1 min-w-0">
              <Text strong className="text-sm block line-clamp-2">
                {article.title}
              </Text>
              <Text type="secondary" className="text-xs block mt-1">
                {article.readingTimeMinutes} {t('articles.readingTime', { minutes: article.readingTimeMinutes }).replace(`${article.readingTimeMinutes} `, '')} | {article.categoryLabel}
              </Text>
            </div>
          </div>
        ))}
      </PatientDashboardCard>
    </div>
  );
}
