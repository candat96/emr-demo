'use client';

import React, { useState, useMemo } from 'react';
import { Card, Select, DatePicker, Space, Typography, Tag } from 'antd';
import { AlertOutlined, CalendarOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import dayjs from 'dayjs';
import { PageHeader } from '@/components/common/PageHeader';
import { MARGrid } from '@/components/nursing/MARGrid';
import { mockMARRecords, mockBedsNoiA } from '@/mocks/nursingData';
import type { MedicationAdministration } from '@/types/nursing';

const { Text } = Typography;

export default function MARPage() {
  const t = useTranslations('nursing');
  const tCommon = useTranslations('common');

  const [selectedPatient, setSelectedPatient] = useState<string>('pat-001');
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs>(dayjs('2026-03-18'));

  // Get occupied beds as patient options
  const patientOptions = useMemo(() => {
    return mockBedsNoiA
      .filter((b) => b.status === 'occupied' && b.patientId)
      .map((b) => ({
        label: `${b.patientName} (${b.patientMrn}) — ${b.bedNumber}`,
        value: b.patientId as string,
      }));
  }, []);

  // Filter MAR records for selected patient and date
  const filteredRecords = useMemo(() => {
    const dateStr = selectedDate.format('YYYY-MM-DD');
    return mockMARRecords.filter((r) => {
      const recDate = dayjs(r.scheduledTime).format('YYYY-MM-DD');
      return r.patientId === selectedPatient && recDate === dateStr;
    });
  }, [selectedPatient, selectedDate]);

  // Stats
  const stats = useMemo(() => {
    return {
      total: filteredRecords.length,
      given: filteredRecords.filter((r) => r.status === 'given').length,
      scheduled: filteredRecords.filter((r) => r.status === 'scheduled').length,
      missed: filteredRecords.filter((r) => r.status === 'missed').length,
      refused: filteredRecords.filter((r) => r.status === 'refused').length,
      held: filteredRecords.filter((r) => r.status === 'held').length,
    };
  }, [filteredRecords]);

  const selectedBed = mockBedsNoiA.find((b) => b.patientId === selectedPatient);

  const handleCellClick = (record: MedicationAdministration) => {
    console.log('MAR cell clicked:', record);
  };

  return (
    <div>
      <PageHeader
        title={t('mar.title')}
        breadcrumbs={[
          { title: t('module') },
          { title: t('mar.title') },
        ]}
      />

      {/* Patient Selector */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap size={12}>
          <Select
            value={selectedPatient}
            onChange={setSelectedPatient}
            style={{ minWidth: 350, minHeight: 48 }}
            options={patientOptions}
            showSearch
            optionFilterProp="label"
            aria-label={t('mar.selectPatient')}
          />
          <DatePicker
            value={selectedDate}
            onChange={(date) => date && setSelectedDate(date)}
            format="DD/MM/YYYY"
            style={{ minHeight: 48 }}
            aria-label={t('mar.selectDate')}
          />
        </Space>
      </Card>

      {/* Patient banner mini */}
      {selectedBed && (
        <Card size="small" style={{ marginBottom: 16 }}>
          <Space size={16} wrap>
            <Text strong>{selectedBed.patientName}</Text>
            <Text type="secondary">{selectedBed.patientMrn}</Text>
            <Text type="secondary">{selectedBed.bedNumber}</Text>
            {selectedBed.allergies && selectedBed.allergies.length > 0 && (
              <Tag color="red" icon={<AlertOutlined />}>
                {t('bedBoard.allergy')}: {selectedBed.allergies.join(', ')}
              </Tag>
            )}
          </Space>
        </Card>
      )}

      {/* Stats */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space size={24}>
          <Text>{t('mar.stats.total')}: <Text strong>{stats.total}</Text></Text>
          <Text>
            <Tag color="green" style={{ fontSize: 12 }}>{t('mar.statuses.given')}: {stats.given}</Tag>
          </Text>
          <Text>
            <Tag color="default" style={{ fontSize: 12 }}>{t('mar.statuses.scheduled')}: {stats.scheduled}</Tag>
          </Text>
          {stats.missed > 0 && (
            <Text>
              <Tag color="red" style={{ fontSize: 12 }}>{t('mar.statuses.missed')}: {stats.missed}</Tag>
            </Text>
          )}
          {stats.refused > 0 && (
            <Text>
              <Tag color="orange" style={{ fontSize: 12 }}>{t('mar.statuses.refused')}: {stats.refused}</Tag>
            </Text>
          )}
        </Space>
      </Card>

      {/* MAR Grid */}
      <MARGrid records={filteredRecords} onCellClick={handleCellClick} />
    </div>
  );
}
