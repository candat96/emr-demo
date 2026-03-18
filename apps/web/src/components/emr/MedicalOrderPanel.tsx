'use client';

import React from 'react';
import { Card, List, Tag, Typography, Space, Empty, Badge } from 'antd';
import {
  MedicineBoxOutlined,
  ExperimentOutlined,
  PictureOutlined,
  ToolOutlined,
  OrderedListOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { MedicalOrder, MedicalOrderType, MedicalOrderStatus } from '@/types/emr';

const typeIconMap: Record<MedicalOrderType, React.ReactNode> = {
  medication: <MedicineBoxOutlined style={{ color: '#52c41a' }} />,
  lab_test: <ExperimentOutlined style={{ color: '#1677ff' }} />,
  imaging: <PictureOutlined style={{ color: '#722ed1' }} />,
  procedure: <ToolOutlined style={{ color: '#fa8c16' }} />,
};

const statusColorMap: Record<MedicalOrderStatus, string> = {
  draft: 'default',
  ordered: 'processing',
  in_progress: 'warning',
  completed: 'success',
  cancelled: 'error',
};

const priorityColorMap = {
  routine: 'default',
  urgent: 'orange',
  stat: 'red',
};

interface MedicalOrderPanelProps {
  orders: MedicalOrder[];
}

export function MedicalOrderPanel({ orders }: MedicalOrderPanelProps) {
  const t = useTranslations('emr.orders');

  if (orders.length === 0) {
    return <Empty description={t('noOrders')} image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  // Group by type
  const grouped = orders.reduce<Record<string, MedicalOrder[]>>((acc, order) => {
    if (!acc[order.type]) acc[order.type] = [];
    acc[order.type]!.push(order);
    return acc;
  }, {});

  const typeLabels: Record<MedicalOrderType, string> = {
    medication: t('medication'),
    lab_test: t('labTest'),
    imaging: t('imaging'),
    procedure: t('procedure'),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {(Object.entries(grouped) as Array<[MedicalOrderType, MedicalOrder[]]>).map(([type, items]) => (
        <Card
          key={type}
          size="small"
          title={
            <Space size={4}>
              {typeIconMap[type]}
              <span style={{ fontSize: 13 }}>{typeLabels[type]}</span>
              <Badge count={items.length} style={{ backgroundColor: '#1677ff' }} />
            </Space>
          }
        >
          <List
            size="small"
            dataSource={items}
            renderItem={(item) => (
              <List.Item style={{ padding: '4px 0' }}>
                <div style={{ flex: 1 }}>
                  <Typography.Text style={{ fontSize: 12 }}>{item.name}</Typography.Text>
                </div>
                <Space size={4}>
                  {item.priority !== 'routine' && (
                    <Tag color={priorityColorMap[item.priority]} style={{ fontSize: 10 }}>
                      {t(`priority.${item.priority}`)}
                    </Tag>
                  )}
                  <Tag color={statusColorMap[item.status]} style={{ fontSize: 10 }}>
                    {t(`orderStatus.${item.status}`)}
                  </Tag>
                </Space>
              </List.Item>
            )}
          />
        </Card>
      ))}
    </div>
  );
}
