'use client';

import React from 'react';
import { Card, Typography, Tag, Rate, Descriptions, Space } from 'antd';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  BankOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/lib/utils';
import type { Supplier, SupplierStatus } from '@/types/inventory';

const { Title, Text } = Typography;

interface SupplierCardProps {
  supplier: Supplier;
}

function SupplierStatusTag({ status }: { status: SupplierStatus }) {
  const t = useTranslations('inventory');
  const config: Record<SupplierStatus, { color: string; label: string }> = {
    active: { color: 'success', label: t('supplierStatusActive') },
    suspended: { color: 'warning', label: t('supplierStatusSuspended') },
    terminated: { color: 'default', label: t('supplierStatusTerminated') },
  };
  const c = config[status];
  return <Tag color={c.color}>{c.label}</Tag>;
}

export function SupplierCard({ supplier }: SupplierCardProps) {
  const t = useTranslations('inventory');

  return (
    <Card
      title={
        <div className="flex items-center justify-between">
          <Text strong>{supplier.name}</Text>
          <SupplierStatusTag status={supplier.status} />
        </div>
      }
      size="small"
    >
      <Descriptions column={1} size="small">
        <Descriptions.Item label={t('taxCode')}>
          <Text style={{ fontFamily: 'monospace' }}>{supplier.taxCode}</Text>
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <Space>
              <EnvironmentOutlined />
              {t('address')}
            </Space>
          }
        >
          {supplier.address}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <Space>
              <PhoneOutlined />
              {t('phone')}
            </Space>
          }
        >
          {supplier.phone}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <Space>
              <MailOutlined />
              {t('email')}
            </Space>
          }
        >
          {supplier.email}
        </Descriptions.Item>
        <Descriptions.Item label={t('contactPerson')}>
          {supplier.contactPerson}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <Space>
              <BankOutlined />
              {t('bankAccount')}
            </Space>
          }
        >
          {supplier.bankAccount} — {supplier.bankName}
        </Descriptions.Item>
        <Descriptions.Item
          label={
            <Space>
              <FileTextOutlined />
              {t('contractNumber')}
            </Space>
          }
        >
          {supplier.contractNumber} ({t('contractExpiry')}:{' '}
          {formatDate(supplier.contractExpiry)})
        </Descriptions.Item>
        <Descriptions.Item label={t('totalOrders')}>
          {supplier.totalOrders}
        </Descriptions.Item>
        <Descriptions.Item label={t('rating')}>
          <Rate disabled allowHalf value={supplier.rating} />
          <Text className="ml-2">{supplier.rating}</Text>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
