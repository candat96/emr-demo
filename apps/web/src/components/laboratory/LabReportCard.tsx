'use client';

import React from 'react';
import { Card, Typography, Tag, Space, Divider } from 'antd';
import {
  CalendarOutlined,
  UserOutlined,
  CheckCircleOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { LabOrder } from '@/types/laboratory';
import { LabOrderStatusTag } from './LabStatusTag';
import { ResultEntryGrid } from './ResultEntryGrid';
import { formatDateTime } from '@/lib/utils';

const { Text, Title } = Typography;

const priorityColors: Record<string, string> = {
  stat: 'red',
  urgent: 'orange',
  routine: 'blue',
};

interface LabReportCardProps {
  order: LabOrder;
}

export function LabReportCard({ order }: LabReportCardProps) {
  const t = useTranslations('laboratory');

  const allResults = order.tests.flatMap((test) => test.results ?? []);
  const hasCritical = allResults.some((r) => r.isCritical);

  return (
    <Card
      style={{
        borderLeft: hasCritical ? '4px solid #DC2626' : undefined,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Space direction="vertical" size={2}>
          <Space>
            <Text strong style={{ fontSize: 16 }}>{order.orderCode}</Text>
            <Tag color={priorityColors[order.priority]}>
              {t(`priority.${order.priority}`)}
            </Tag>
            <LabOrderStatusTag status={order.status} />
            {hasCritical && (
              <Tag color="red" icon={<WarningOutlined />}>
                {t('report.hasCritical')}
              </Tag>
            )}
          </Space>
          <Space split={<Divider type="vertical" />}>
            <Text type="secondary">
              <UserOutlined /> {order.orderingDoctorName}
            </Text>
            <Text type="secondary">{order.department}</Text>
            <Text type="secondary">
              <CalendarOutlined /> {formatDateTime(order.orderedAt)}
            </Text>
          </Space>
        </Space>
      </div>

      <Divider style={{ margin: '12px 0' }} />

      {order.tests.map((test) => (
        <div key={test.testId} style={{ marginBottom: 16 }}>
          <Title level={5} style={{ margin: '0 0 8px 0' }}>
            {test.testName}
          </Title>
          {test.results && test.results.length > 0 ? (
            <ResultEntryGrid results={test.results} />
          ) : (
            <Text type="secondary">{t('report.noResults')}</Text>
          )}
        </div>
      ))}

      {order.approvedAt && (
        <div style={{ marginTop: 8, textAlign: 'right' }}>
          <Space>
            <CheckCircleOutlined style={{ color: '#16A34A' }} />
            <Text type="secondary">
              {t('report.approvedAt')}: {formatDateTime(order.approvedAt)}
            </Text>
          </Space>
        </div>
      )}
    </Card>
  );
}
