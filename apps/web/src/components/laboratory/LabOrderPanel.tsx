'use client';

import React from 'react';
import { Card, Descriptions, Tag, Space, Typography, Divider } from 'antd';
import {
  UserOutlined,
  MedicineBoxOutlined,
  CalendarOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { LabOrder } from '@/types/laboratory';
import { LabOrderStatusTag } from './LabStatusTag';
import { SpecimenTracker } from './SpecimenTracker';
import { formatDateTime } from '@/lib/utils';

const { Text } = Typography;

const priorityColors: Record<string, string> = {
  stat: 'red',
  urgent: 'orange',
  routine: 'blue',
};

interface LabOrderPanelProps {
  order: LabOrder;
}

export function LabOrderPanel({ order }: LabOrderPanelProps) {
  const t = useTranslations('laboratory');

  return (
    <Card size="small">
      <Descriptions
        column={{ xs: 1, sm: 2, md: 3 }}
        size="small"
        bordered
      >
        <Descriptions.Item label={<><FileTextOutlined /> {t('orderPanel.orderCode')}</>}>
          <Text strong code>{order.orderCode}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.status')}>
          <LabOrderStatusTag status={order.status} />
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.priority')}>
          <Tag color={priorityColors[order.priority]}>
            {t(`priority.${order.priority}`)}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label={<><UserOutlined /> {t('orderPanel.patient')}</>}>
          <Space direction="vertical" size={0}>
            <Text strong>{order.patientName}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {order.patientMrn} | {order.patientAge}{t('orderPanel.ageUnit')} | {order.patientGender === 'male' ? t('orderPanel.male') : t('orderPanel.female')}
            </Text>
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label={<><MedicineBoxOutlined /> {t('orderPanel.doctor')}</>}>
          {order.orderingDoctorName}
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.department')}>
          {order.department}
        </Descriptions.Item>
        <Descriptions.Item label={<><CalendarOutlined /> {t('orderPanel.orderedAt')}</>}>
          {formatDateTime(order.orderedAt)}
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.diagnosis')}>
          {order.icdCodes.join(', ')}
        </Descriptions.Item>
        {order.clinicalNote && (
          <Descriptions.Item label={t('orderPanel.clinicalNote')} span={3}>
            {order.clinicalNote}
          </Descriptions.Item>
        )}
      </Descriptions>

      {order.specimens.length > 0 && (
        <>
          <Divider style={{ margin: '12px 0' }} />
          <Text strong style={{ display: 'block', marginBottom: 8 }}>
            {t('orderPanel.specimenTracking')}
          </Text>
          {order.specimens.map((sp) => (
            <div key={sp.id} style={{ marginBottom: 12 }}>
              <SpecimenTracker specimen={sp} />
            </div>
          ))}
        </>
      )}
    </Card>
  );
}
