'use client';

import React from 'react';
import { Descriptions, Tag, Typography, Drawer, Space, Divider } from 'antd';
import { MedicineBoxOutlined, LockOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';
import type { Drug } from '@/types/pharmacy';

const { Text, Title } = Typography;

interface DrugInfoCardProps {
  drug: Drug | null;
  open: boolean;
  onClose: () => void;
}

export function DrugInfoDrawer({ drug, open, onClose }: DrugInfoCardProps) {
  const t = useTranslations('pharmacy');

  if (!drug) return null;

  const stockColor =
    drug.stockQuantity <= 0 ? 'red'
      : drug.stockQuantity <= drug.minStock ? 'orange'
        : 'green';

  const stockLabel =
    drug.stockQuantity <= 0 ? t('catalog.stockOut')
      : drug.stockQuantity <= drug.minStock ? t('catalog.stockLow')
        : t('catalog.stockAvailable');

  const categoryColor =
    drug.category === 'narcotic' ? 'red'
      : drug.category === 'psychotropic' ? 'purple'
        : drug.category === 'antibiotic' ? 'orange'
          : drug.category === 'controlled' ? 'volcano'
            : 'blue';

  return (
    <Drawer
      title={
        <Space>
          {drug.category === 'narcotic' || drug.category === 'psychotropic' ? (
            <LockOutlined style={{ color: drug.category === 'narcotic' ? '#cf1322' : '#722ed1' }} />
          ) : (
            <MedicineBoxOutlined style={{ color: '#1677ff' }} />
          )}
          <span>{t('catalog.drugDetail')}</span>
        </Space>
      }
      open={open}
      onClose={onClose}
      width={520}
    >
      <Title level={4}>{drug.innName} {drug.strength}</Title>
      <Text type="secondary">{drug.tradeName}</Text>

      <Divider />

      <Descriptions column={1} size="small" bordered>
        <Descriptions.Item label={t('catalog.activeIngredient')}>
          {drug.activeIngredient}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.strength')}>
          <Text code>{drug.strength}</Text>
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.form')}>
          {drug.formLabel}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.unit')}>
          {drug.unitLabel}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.route')}>
          {drug.routeLabel}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.atcCode')}>
          <Text code>{drug.atcCode}</Text> &mdash; {drug.atcName}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.manufacturer')}>
          {drug.manufacturer} ({drug.country})
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.registrationNumber')}>
          {drug.registrationNumber}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.category')}>
          <Tag color={categoryColor}>{t(`catalog.${drug.category}`)}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.price')}>
          <Text strong>{formatCurrency(drug.price)}</Text> / {drug.unitLabel}
        </Descriptions.Item>
        {drug.bhytCovered && drug.bhytPrice && (
          <Descriptions.Item label={t('catalog.bhytPrice')}>
            <Text>{formatCurrency(drug.bhytPrice)}</Text> / {drug.unitLabel}
          </Descriptions.Item>
        )}
        <Descriptions.Item label={t('catalog.bhytCovered')}>
          {drug.bhytCovered ? (
            <Tag color="success" icon={<CheckCircleOutlined />}>BHYT</Tag>
          ) : (
            <Tag icon={<CloseCircleOutlined />}>{t('catalog.normal')}</Tag>
          )}
        </Descriptions.Item>
        <Descriptions.Item label={t('catalog.stock')}>
          <Tag color={stockColor}>{drug.stockQuantity.toLocaleString()} {drug.unitLabel}</Tag>
          <Text type="secondary"> ({stockLabel})</Text>
        </Descriptions.Item>
        {drug.standardDose && (
          <Descriptions.Item label={t('catalog.standardDose')}>
            {drug.standardDose}
          </Descriptions.Item>
        )}
        {drug.maxDailyDose && (
          <Descriptions.Item label={t('catalog.maxDailyDose')}>
            <Text type="danger">{drug.maxDailyDose}</Text>
          </Descriptions.Item>
        )}
        <Descriptions.Item label={t('catalog.prescriptionRequired')}>
          {drug.prescriptionRequired ? (
            <Tag color="warning">{t('catalog.prescriptionRequired')}</Tag>
          ) : (
            <Tag color="default">OTC</Tag>
          )}
        </Descriptions.Item>
      </Descriptions>
    </Drawer>
  );
}
