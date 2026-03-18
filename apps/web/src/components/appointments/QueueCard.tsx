'use client';

import React from 'react';
import { Card, Tag, Button, Space, Typography, Divider, Badge, Empty, message } from 'antd';
import { useTranslations } from 'next-intl';
import {
  SoundOutlined,
  ForwardOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import type { QueueRoom, QueueItem } from '@/types/appointment';
import { queueStatusConfig } from '@/types/appointment';

const { Text, Title } = Typography;

interface QueueCardProps {
  queueRoom: QueueRoom;
}

function QueuePatientRow({ item, showActions }: { item: QueueItem; showActions?: boolean }) {
  const t = useTranslations();
  const config = queueStatusConfig[item.status];
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 0',
        borderBottom: '1px solid #f0f0f0',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: item.status === 'called' ? '#fff7e6' : '#f0f5ff',
            border: `2px solid ${item.status === 'called' ? '#faad14' : '#1677ff'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 14,
            color: item.status === 'called' ? '#d48806' : '#1677ff',
          }}
        >
          {item.queueNumber}
        </div>
        <div>
          <div style={{ fontWeight: 500, fontSize: 13 }}>{item.patient.fullName}</div>
          <div style={{ fontSize: 11, color: '#8c8c8c' }}>
            {item.patient.mrn}
            {item.estimatedWaitMinutes > 0 && (
              <span style={{ marginLeft: 8 }}>
                <ClockCircleOutlined /> ~{item.estimatedWaitMinutes} {t('appointments.queue_detail.minuteUnit')}
              </span>
            )}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Tag color={config.color} style={{ margin: 0, fontSize: 11 }}>{t(config.label)}</Tag>
        {showActions && (
          <Space size={4}>
            <Button
              type="text"
              size="small"
              icon={<SoundOutlined />}
              title={t('appointments.queue_detail.callNumber')}
              onClick={() => message.info(t('appointments.queue_detail.callingNumber', { number: item.queueNumber, name: item.patient.fullName }))}
            />
            <Button
              type="text"
              size="small"
              icon={<ForwardOutlined />}
              title={t('appointments.queue_detail.skipNumber')}
              onClick={() => message.warning(t('appointments.queue_detail.skippedNumber', { number: item.queueNumber }))}
            />
          </Space>
        )}
      </div>
    </div>
  );
}

export function QueueCard({ queueRoom }: QueueCardProps) {
  const t = useTranslations();
  const { room, doctor, department, currentPatient, waitingList, completedCount, averageWaitMinutes } = queueRoom;
  const totalWaiting = waitingList.filter((q) => q.status === 'waiting' || q.status === 'called').length;

  return (
    <Card
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Text strong style={{ fontSize: 16 }}>{room.code}</Text>
            <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>{department.name}</Text>
          </div>
          <Badge count={totalWaiting} style={{ backgroundColor: totalWaiting > 3 ? '#ff4d4f' : '#1677ff' }} />
        </div>
      }
      size="small"
      style={{ height: '100%' }}
      styles={{ body: { padding: '12px 16px' } }}
    >
      {/* Doctor info */}
      <div style={{ marginBottom: 12 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>{t('appointments.doctor')}</Text>
        <div style={{ fontWeight: 500 }}>{doctor.fullName}</div>
        <Text type="secondary" style={{ fontSize: 12 }}>{doctor.specialty}</Text>
      </div>

      {/* Current patient */}
      <div
        style={{
          backgroundColor: '#f6ffed',
          border: '1px solid #b7eb8f',
          borderRadius: 8,
          padding: 12,
          marginBottom: 12,
        }}
      >
        <Text type="secondary" style={{ fontSize: 11 }}>{t('appointments.queue_detail.currentlyExamining')}</Text>
        {currentPatient ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
            <Title level={2} style={{ margin: 0, color: '#52c41a' }}>
              {currentPatient.queueNumber}
            </Title>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{currentPatient.patient.fullName}</div>
              <Text type="secondary" style={{ fontSize: 12 }}>{currentPatient.patient.mrn}</Text>
            </div>
          </div>
        ) : (
          <Text type="secondary" style={{ fontSize: 13 }}>{t('appointments.queue_detail.noPatient')}</Text>
        )}
      </div>

      {/* Waiting list */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>{t('appointments.queue_detail.waitingQueue')} ({totalWaiting})</Text>
          <Button
            type="primary"
            size="small"
            icon={<SoundOutlined />}
            onClick={() => {
              const next = waitingList.find((q) => q.status === 'waiting' || q.status === 'called');
              if (next) {
                message.success(t('appointments.queue_detail.calledSuccess', { number: next.queueNumber, name: next.patient.fullName }));
              }
            }}
          >
            {t('appointments.queue_detail.callNextBtn')}
          </Button>
        </div>
        {waitingList.length > 0 ? (
          waitingList.map((item) => (
            <QueuePatientRow key={item.id} item={item} showActions />
          ))
        ) : (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('appointments.queue_detail.emptyQueue')} style={{ margin: '8px 0' }} />
        )}
      </div>

      <Divider style={{ margin: '8px 0' }} />

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#8c8c8c' }}>
        <span>{t('appointments.queue_detail.completedLabel')}: <Text strong>{completedCount}</Text></span>
        <span>{t('appointments.queue_detail.avgWait')}: <Text strong>{averageWaitMinutes} {t('appointments.queue_detail.minuteUnit')}</Text></span>
      </div>
    </Card>
  );
}
