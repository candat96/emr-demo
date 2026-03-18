'use client';

import React from 'react';
import { Card, Descriptions, Typography, Space, Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { ImagingOrder } from '@/types/imaging';
import { ModalityBadge } from './ModalityBadge';
import { ImagingStatusTag } from './ImagingStatusTag';
import { formatDateTime } from '@/lib/utils';

const { Text } = Typography;

const priorityColors: Record<string, string> = {
  stat: 'red',
  urgent: 'orange',
  routine: 'blue',
};

interface ImagingOrderPanelProps {
  order: ImagingOrder;
}

export function ImagingOrderPanel({ order }: ImagingOrderPanelProps) {
  const t = useTranslations('imaging');

  return (
    <Card size="small" style={{ marginBottom: 16 }}>
      <Descriptions
        column={{ xs: 1, sm: 2, md: 2 }}
        size="small"
        bordered
        labelStyle={{ fontWeight: 600, width: 160 }}
      >
        <Descriptions.Item label={t('orderPanel.orderCode')}>
          <Text code strong>{order.orderCode}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.status')}>
          <ImagingStatusTag status={order.status} />
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.patient')}>
          <Space direction="vertical" size={0}>
            <Text strong>{order.patientName}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {order.patientMrn} | {order.patientAge}{t('orderPanel.ageUnit')} | {order.patientGender === 'male' ? t('orderPanel.male') : t('orderPanel.female')}
            </Text>
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.priority')}>
          <Tag color={priorityColors[order.priority]} style={{ fontWeight: 600 }}>
            {t(`priority.${order.priority}`)}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.exam')}>
          <Space>
            <ModalityBadge modality={order.modality} />
            <Text>{order.examName}</Text>
          </Space>
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.bodySite')}>
          {order.bodySite.nameVi}
          {order.laterality && (
            <Tag style={{ marginLeft: 8 }}>
              {t(`laterality.${order.laterality}`)}
            </Tag>
          )}
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.orderingDoctor')}>
          {order.orderingDoctorName}
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.department')}>
          {order.department}
        </Descriptions.Item>
        <Descriptions.Item label={t('orderPanel.orderedAt')}>
          {formatDateTime(order.orderedAt)}
        </Descriptions.Item>
        {order.hasContrast && (
          <Descriptions.Item label={t('orderPanel.contrast')}>
            <Tag color="orange">{t('orderPanel.hasContrast')}</Tag>
          </Descriptions.Item>
        )}
        <Descriptions.Item label={t('orderPanel.clinicalIndication')} span={2}>
          {order.clinicalIndication}
        </Descriptions.Item>
        {order.technicianName && (
          <Descriptions.Item label={t('orderPanel.technician')}>
            {order.technicianName}
          </Descriptions.Item>
        )}
        {order.completedAt && (
          <Descriptions.Item label={t('orderPanel.completedAt')}>
            {formatDateTime(order.completedAt)}
          </Descriptions.Item>
        )}
      </Descriptions>
    </Card>
  );
}
