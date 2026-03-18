'use client';

import React, { useState, useMemo } from 'react';
import {
  Typography,
  Segmented,
  Card,
  Tag,
  Button,
  Empty,
  Progress,
  Alert,
  Divider,
} from 'antd';
import {
  MedicineBoxOutlined,
  DownloadOutlined,
  InfoCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  MinusOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { MedicationCard } from '@/components/patient-portal/MedicationCard';
import {
  mockPatientPrescriptions,
  mockMedicationReminders,
  mockWeeklyAdherence,
} from '@/mocks/patientPortalData';

const { Text, Title } = Typography;

type TabKey = 'active' | 'completed' | 'reminders';

export default function PatientPrescriptionsPage() {
  const t = useTranslations('patientPortal.prescriptions');
  const tRem = useTranslations('patientPortal.prescriptions.reminders');
  const [activeTab, setActiveTab] = useState<TabKey>('active');

  const activePrescriptions = useMemo(
    () => mockPatientPrescriptions.filter((p) => p.isActive),
    [],
  );

  const completedPrescriptions = useMemo(
    () => mockPatientPrescriptions.filter((p) => !p.isActive),
    [],
  );

  // Group reminders by time slot
  const remindersBySlot = useMemo(() => {
    const groups: Record<string, typeof mockMedicationReminders> = {
      morning: [],
      noon: [],
      evening: [],
    };
    mockMedicationReminders.forEach((r) => {
      const slot = groups[r.timeSlot];
      if (slot) slot.push(r);
    });
    return groups;
  }, []);

  // Calculate adherence
  const takenCount = mockMedicationReminders.filter((r) => r.status === 'taken').length;
  const totalToday = mockMedicationReminders.length;
  const adherencePercent = totalToday > 0 ? Math.round((takenCount / totalToday) * 100) : 0;

  const timeSlotLabels: Record<string, string> = {
    morning: tRem('morning'),
    noon: tRem('noon'),
    evening: tRem('evening'),
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      <PageHeader title={t('title')} />

      <Segmented
        value={activeTab}
        onChange={(val) => setActiveTab(val as TabKey)}
        options={[
          { label: t('active'), value: 'active' },
          { label: t('completed'), value: 'completed' },
          { label: tRem('title'), value: 'reminders' },
        ]}
        block
        size="large"
        className="mb-4"
      />

      {/* Active prescriptions */}
      {activeTab === 'active' && (
        <>
          {activePrescriptions.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={<Text type="secondary" className="text-base">{t('noPrescriptions')}</Text>}
            />
          ) : (
            activePrescriptions.map((rx) => (
              <Card key={rx.id} className="mb-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <Text type="secondary" className="text-sm block">
                      {new Date(rx.date).toLocaleDateString('vi-VN')}
                    </Text>
                    <Text strong className="text-base">
                      {rx.doctorName} &mdash; {rx.specialty}
                    </Text>
                  </div>
                  <Tag color="green">{t('active')}</Tag>
                </div>
                {rx.medications.map((med) => (
                  <div key={med.id} className="py-3 border-t border-gray-100">
                    <div className="flex items-start gap-3">
                      <MedicineBoxOutlined className="text-teal-500 mt-1" />
                      <div className="flex-1">
                        <Text strong className="text-base block">
                          {med.name}
                        </Text>
                        <Text className="text-sm block">
                          {med.dosage}, {med.frequency}
                        </Text>
                        <Text type="secondary" className="text-sm block">
                          {med.instruction}
                        </Text>
                        <Text type="secondary" className="text-xs block mt-1">
                          {t('remainingDays', { days: med.remainingDays })}
                        </Text>
                      </div>
                    </div>
                  </div>
                ))}
                <Button
                  icon={<DownloadOutlined />}
                  block
                  className="mt-3"
                  size="large"
                  style={{ minHeight: 48 }}
                >
                  {t('downloadPdf')}
                </Button>
              </Card>
            ))
          )}
          <Alert
            message={t('medicationNote')}
            type="info"
            showIcon
            icon={<InfoCircleOutlined />}
            className="mt-2 rounded-lg"
          />
        </>
      )}

      {/* Completed prescriptions */}
      {activeTab === 'completed' && (
        <>
          {completedPrescriptions.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={<Text type="secondary" className="text-base">{t('noPrescriptions')}</Text>}
            />
          ) : (
            completedPrescriptions.map((rx) => (
              <Card key={rx.id} className="mb-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <Text type="secondary" className="text-sm block">
                      {new Date(rx.date).toLocaleDateString('vi-VN')}
                    </Text>
                    <Text strong className="text-base">
                      {rx.doctorName} &mdash; {rx.specialty}
                    </Text>
                  </div>
                  <Tag>{t('completed')}</Tag>
                </div>
                {rx.medications.map((med) => (
                  <div key={med.id} className="py-2 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <MedicineBoxOutlined className="text-gray-400" />
                      <Text className="text-sm">{med.name} &mdash; {med.dosage}, {med.frequency}</Text>
                    </div>
                  </div>
                ))}
              </Card>
            ))
          )}
        </>
      )}

      {/* Medication reminders */}
      {activeTab === 'reminders' && (
        <>
          {/* Weekly adherence */}
          <Card className="mb-4 rounded-xl">
            <Text strong className="text-base block mb-2">
              {tRem('weeklyAdherence', { percent: adherencePercent })}
            </Text>
            <Progress
              percent={adherencePercent}
              strokeColor="#16a34a"
              size={['100%', 12]}
              className="mb-3"
            />
            <div className="flex justify-between">
              {mockWeeklyAdherence.map((day) => (
                <div key={day.day} className="flex flex-col items-center gap-1">
                  {day.completed === true ? (
                    <CheckCircleOutlined className="text-green-500 text-lg" />
                  ) : day.completed === false ? (
                    <CloseCircleOutlined className="text-red-500 text-lg" />
                  ) : (
                    <MinusOutlined className="text-gray-300 text-lg" />
                  )}
                  <Text type="secondary" className="text-xs">
                    {day.day}
                  </Text>
                </div>
              ))}
            </div>
          </Card>

          {/* Reminders by time slot */}
          {Object.entries(remindersBySlot).map(([slot, reminders]) =>
            reminders.length > 0 ? (
              <div key={slot} className="mb-4">
                <Title level={5} className="!text-sm !text-gray-500 !mb-2">
                  {timeSlotLabels[slot]} &mdash; {reminders[0]?.scheduledTime}
                </Title>
                {reminders.map((rem) => (
                  <MedicationCard
                    key={rem.id}
                    reminder={rem}
                    onMarkTaken={(id) => {/* handle */}}
                    onMarkSkipped={(id) => {/* handle */}}
                  />
                ))}
              </div>
            ) : null,
          )}
        </>
      )}
    </div>
  );
}
