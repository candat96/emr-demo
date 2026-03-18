'use client';

import React, { useMemo } from 'react';
import { Table, Typography, Tag, Tooltip, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { AlertOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { MARCell } from './MARCell';
import type { MedicationAdministration } from '@/types/nursing';

const { Text } = Typography;

interface MARGridProps {
  records: MedicationAdministration[];
  onCellClick?: (record: MedicationAdministration) => void;
}

interface DrugRow {
  key: string;
  drugName: string;
  drugGenericName: string;
  dosage: string;
  route: string;
  frequency: string;
  isHighAlert: boolean;
  isContinuousInfusion: boolean;
  timeSlots: Record<string, MedicationAdministration>;
}

const TIME_SLOTS = ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '00:00'];

function getTimeSlotKey(isoTime: string): string {
  const date = new Date(isoTime);
  const h = date.getHours().toString().padStart(2, '0');
  // Find nearest slot
  const minutes = date.getHours() * 60 + date.getMinutes();
  let nearest: string = TIME_SLOTS[0] ?? '08:00';
  let minDiff = Infinity;
  for (const slot of TIME_SLOTS) {
    const parts = slot.split(':').map(Number);
    const slotHour = parts[0] ?? 0;
    const slotMinute = parts[1] ?? 0;
    const slotMin = slotHour * 60 + slotMinute;
    const diff = Math.abs(minutes - slotMin);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = slot;
    }
  }
  return nearest;
}

export function MARGrid({ records, onCellClick }: MARGridProps) {
  const t = useTranslations('nursing');

  // Group records by drug (per patient)
  const drugRows = useMemo(() => {
    const groups: Record<string, DrugRow> = {};
    for (const rec of records) {
      const key = `${rec.patientId}-${rec.drugName}-${rec.route}-${rec.dosage}`;
      if (!groups[key]) {
        groups[key] = {
          key,
          drugName: rec.drugName,
          drugGenericName: rec.drugGenericName,
          dosage: rec.dosage,
          route: rec.route,
          frequency: rec.frequency,
          isHighAlert: rec.isHighAlert ?? false,
          isContinuousInfusion: rec.isContinuousInfusion ?? false,
          timeSlots: {},
        };
      }
      const slotKey = getTimeSlotKey(rec.scheduledTime);
      groups[key].timeSlots[slotKey] = rec;
    }
    return Object.values(groups);
  }, [records]);

  const columns: ColumnsType<DrugRow> = [
    {
      title: t('mar.medication'),
      dataIndex: 'drugName',
      key: 'drug',
      fixed: 'left',
      width: 220,
      render: (_: unknown, row: DrugRow) => (
        <div>
          <Space size={4}>
            <Text strong style={{ fontSize: 14 }}>{row.drugName}</Text>
            {row.isHighAlert && (
              <Tooltip title={t('mar.highAlert')}>
                <Tag color="red" icon={<AlertOutlined />} style={{ fontSize: 10, padding: '0 4px' }}>
                  {t('mar.highAlertShort')}
                </Tag>
              </Tooltip>
            )}
          </Space>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {row.dosage} {row.route} {row.frequency}
            </Text>
          </div>
          {row.isContinuousInfusion && (
            <Tag color="blue" style={{ fontSize: 10, marginTop: 2 }}>
              {t('mar.continuousInfusion')}
            </Tag>
          )}
        </div>
      ),
    },
    ...TIME_SLOTS.map((slot) => ({
      title: slot,
      key: slot,
      width: 90,
      align: 'center' as const,
      render: (_: unknown, row: DrugRow) => {
        const rec = row.timeSlots[slot];
        if (!rec) return null;

        if (row.isContinuousInfusion && rec.status === 'given') {
          return (
            <div
              style={{
                backgroundColor: '#DBEAFE',
                borderRadius: 4,
                padding: '4px 8px',
                minHeight: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 11, color: '#2563EB' }}>{t('mar.infusing')}</Text>
            </div>
          );
        }

        return (
          <MARCell
            status={rec.status}
            scheduledTime={rec.scheduledTime}
            actualTime={rec.actualTime}
            administeredByName={rec.administeredByName}
            holdReason={rec.holdReason}
            refuseReason={rec.refuseReason}
            notes={rec.notes}
            onClick={onCellClick ? () => onCellClick(rec) : undefined}
          />
        );
      },
    })),
  ];

  return (
    <Table<DrugRow>
      columns={columns}
      dataSource={drugRows}
      pagination={false}
      scroll={{ x: 1200 }}
      bordered
      size="small"
      rowKey="key"
    />
  );
}
