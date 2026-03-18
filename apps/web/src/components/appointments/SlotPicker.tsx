'use client';

import React from 'react';
import { Typography, Divider, Tooltip } from 'antd';
import { useTranslations } from 'next-intl';
import type { TimeSlot } from '@/types/appointment';

const { Text } = Typography;

const slotStatusStyles: Record<string, React.CSSProperties> = {
  available: {
    backgroundColor: '#f6ffed',
    borderColor: '#b7eb8f',
    color: '#389e0d',
    cursor: 'pointer',
  },
  booked: {
    backgroundColor: '#fff2f0',
    borderColor: '#ffccc7',
    color: '#cf1322',
    cursor: 'not-allowed',
  },
  blocked: {
    backgroundColor: '#f5f5f5',
    borderColor: '#d9d9d9',
    color: '#8c8c8c',
    cursor: 'not-allowed',
  },
  break: {
    backgroundColor: '#f5f5f5',
    borderColor: '#d9d9d9',
    color: '#8c8c8c',
    cursor: 'not-allowed',
  },
};

interface SlotPickerProps {
  slots: TimeSlot[];
  selectedSlotId?: string;
  onSelect: (slot: TimeSlot) => void;
}

export function SlotPicker({ slots, selectedSlotId, onSelect }: SlotPickerProps) {
  const t = useTranslations();

  const morningSlots = slots.filter((s) => {
    const hour = parseInt(s.startTime.split(':')[0] ?? '0', 10);
    return hour < 12;
  });
  const afternoonSlots = slots.filter((s) => {
    const hour = parseInt(s.startTime.split(':')[0] ?? '0', 10);
    return hour >= 12;
  });

  const renderSlotGrid = (slotList: TimeSlot[]) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {slotList.map((slot) => {
        const isSelected = slot.id === selectedSlotId;
        const isAvailable = slot.status === 'available';
        const style: React.CSSProperties = slotStatusStyles[slot.status] ?? {
      backgroundColor: '#f5f5f5',
      borderColor: '#d9d9d9',
      color: '#8c8c8c',
      cursor: 'not-allowed',
    };

        return (
          <Tooltip
            key={slot.id}
            title={
              slot.status === 'booked'
                ? t('appointments.slot.bookedTooltip')
                : slot.status === 'blocked'
                  ? t('appointments.slot.blockedTooltip')
                  : t('appointments.slot.availableTooltip')
            }
          >
            <div
              onClick={() => {
                if (isAvailable) onSelect(slot);
              }}
              style={{
                ...style,
                border: isSelected ? '2px solid #1677ff' : `1px solid ${style?.borderColor ?? '#d9d9d9'}`,
                backgroundColor: isSelected ? '#e6f4ff' : style?.backgroundColor,
                borderRadius: 6,
                padding: '6px 12px',
                textAlign: 'center',
                minWidth: 72,
                fontWeight: isSelected ? 600 : 400,
                fontSize: 13,
                transition: 'all 0.2s',
                userSelect: 'none',
              }}
              role="button"
              tabIndex={isAvailable ? 0 : -1}
              aria-label={`Slot ${slot.startTime} - ${slot.status === 'available' ? t('appointments.slot.ariaAvailable') : t('appointments.slot.ariaBooked')}`}
              aria-pressed={isSelected}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && isAvailable) {
                  e.preventDefault();
                  onSelect(slot);
                }
              }}
            >
              {slot.startTime}
            </div>
          </Tooltip>
        );
      })}
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#8c8c8c', marginBottom: 12 }}>
          <span><span style={{ display: 'inline-block', width: 12, height: 12, backgroundColor: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: 2, marginRight: 4 }} /> {t('appointments.slot.availableLabel')}</span>
          <span><span style={{ display: 'inline-block', width: 12, height: 12, backgroundColor: '#fff2f0', border: '1px solid #ffccc7', borderRadius: 2, marginRight: 4 }} /> {t('appointments.slot.bookedLabel')}</span>
          <span><span style={{ display: 'inline-block', width: 12, height: 12, backgroundColor: '#e6f4ff', border: '2px solid #1677ff', borderRadius: 2, marginRight: 4 }} /> {t('appointments.slot.selectedLabel')}</span>
          <span><span style={{ display: 'inline-block', width: 12, height: 12, backgroundColor: '#f5f5f5', border: '1px solid #d9d9d9', borderRadius: 2, marginRight: 4 }} /> {t('appointments.slot.breakLabel')}</span>
        </div>
      </div>

      <Text strong>{t('appointments.slot.morningSlots')}</Text>
      <div style={{ marginTop: 8, marginBottom: 16 }}>
        {morningSlots.length > 0 ? renderSlotGrid(morningSlots) : (
          <Text type="secondary">{t('appointments.slot.noMorningSlots')}</Text>
        )}
      </div>

      <Divider style={{ margin: '12px 0' }} />

      <Text strong>{t('appointments.slot.afternoonSlots')}</Text>
      <div style={{ marginTop: 8 }}>
        {afternoonSlots.length > 0 ? renderSlotGrid(afternoonSlots) : (
          <Text type="secondary">{t('appointments.slot.noAfternoonSlots')}</Text>
        )}
      </div>
    </div>
  );
}
