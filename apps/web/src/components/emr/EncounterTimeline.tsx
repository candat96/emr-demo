'use client';

import React from 'react';
import { Timeline, Typography, Tag, Card, Empty, Space } from 'antd';
import {
  FileTextOutlined,
  HeartOutlined,
  MedicineBoxOutlined,
  ExperimentOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  EditOutlined,
  PlusCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { EncounterTimelineEvent, TimelineEventType } from '@/types/emr';

const eventIconMap: Record<TimelineEventType, { icon: React.ReactNode; color: string }> = {
  encounter_created: { icon: <PlusCircleOutlined />, color: '#1677ff' },
  soap_updated: { icon: <FileTextOutlined />, color: '#1677ff' },
  vitals_recorded: { icon: <HeartOutlined />, color: '#cf1322' },
  diagnosis_added: { icon: <EditOutlined />, color: '#722ed1' },
  order_placed: { icon: <ExperimentOutlined />, color: '#fa8c16' },
  prescription_created: { icon: <MedicineBoxOutlined />, color: '#52c41a' },
  lab_result_received: { icon: <ExperimentOutlined />, color: '#13c2c2' },
  encounter_completed: { icon: <CheckCircleOutlined />, color: '#52c41a' },
  encounter_signed: { icon: <SafetyCertificateOutlined />, color: '#389e0d' },
  note_amended: { icon: <EditOutlined />, color: '#d46b08' },
};

interface EncounterTimelineProps {
  events: EncounterTimelineEvent[];
}

export function EncounterTimelineView({ events }: EncounterTimelineProps) {
  const t = useTranslations('emr.timeline');

  if (events.length === 0) {
    return <Empty description={t('noEvents')} image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  const items = events.map((event) => {
    const config = eventIconMap[event.eventType] || { icon: <ClockCircleOutlined />, color: '#999' };
    return {
      dot: <span style={{ color: config.color }}>{config.icon}</span>,
      children: (
        <div style={{ marginBottom: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Typography.Text strong style={{ fontSize: 13 }}>{event.title}</Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>
              {formatDateTime(event.performedAt)}
            </Typography.Text>
          </div>
          {event.description && (
            <Typography.Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
              {event.description}
            </Typography.Text>
          )}
          <Typography.Text type="secondary" style={{ fontSize: 11 }}>
            {event.performedBy}
          </Typography.Text>
        </div>
      ),
    };
  });

  return (
    <Card
      title={
        <Space>
          <ClockCircleOutlined />
          <span>{t('title')}</span>
        </Space>
      }
      size="small"
    >
      <Timeline items={items} style={{ marginTop: 12, paddingLeft: 4 }} />
    </Card>
  );
}
