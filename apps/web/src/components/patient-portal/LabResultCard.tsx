'use client';

import React from 'react';
import { Card, Tag, Typography, Progress } from 'antd';
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  CalendarOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { PatientLabResult, LabResultItem, LabResultStatus } from '@/types/patientPortal';

const { Text, Title } = Typography;

interface LabResultCardProps {
  result: PatientLabResult;
  onClick?: (id: string) => void;
  compact?: boolean;
}

function useStatusConfig() {
  const t = useTranslations('patientPortal.results');
  const config: Record<LabResultStatus, { color: string; label: string; icon: React.ReactNode }> = {
    normal: {
      color: 'green',
      label: t('normal'),
      icon: <CheckCircleOutlined className="text-green-500" />,
    },
    attention: {
      color: 'orange',
      label: t('attention'),
      icon: <WarningOutlined className="text-yellow-500" />,
    },
    abnormal: {
      color: 'red',
      label: t('abnormal'),
      icon: <ExclamationCircleOutlined className="text-red-500" />,
    },
  };
  return config;
}

export function LabResultCard({ result, onClick, compact = false }: LabResultCardProps) {
  const t = useTranslations('patientPortal.results');
  const statusConfig = useStatusConfig();
  const status = statusConfig[result.status];

  const formattedDate = new Date(result.date).toLocaleDateString('vi-VN');

  return (
    <Card
      className="mb-3 rounded-lg"
      styles={{ body: { padding: compact ? '12px' : '16px' } }}
      hoverable
      onClick={() => onClick?.(result.id)}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{status.icon}</div>
        <div className="flex-1">
          <Text strong className="text-base block">
            {result.testName}
          </Text>
          <div className="flex items-center gap-3 mt-1 text-sm">
            <span className="flex items-center gap-1 text-gray-500">
              <CalendarOutlined /> {formattedDate}
            </span>
            <span className="flex items-center gap-1 text-gray-500">
              <UserOutlined /> {result.doctorName}
            </span>
          </div>
          {result.abnormalCount > 0 ? (
            <Tag color="red" className="mt-2">
              {t('abnormalCount', { count: result.abnormalCount })}
            </Tag>
          ) : (
            <Tag color="green" className="mt-2">
              {t('normal')}
            </Tag>
          )}
        </div>
      </div>
    </Card>
  );
}

// ---- Detail sub-component: single lab result item with visual range bar ----

interface LabResultItemRowProps {
  item: LabResultItem;
}

export function LabResultItemRow({ item }: LabResultItemRowProps) {
  const t = useTranslations('patientPortal.results');

  const rangeWidth = item.referenceMax - item.referenceMin;
  const position = rangeWidth > 0
    ? Math.min(100, Math.max(0, ((item.value - item.referenceMin) / rangeWidth) * 100))
    : 50;

  const statusColor = item.status === 'normal'
    ? '#16a34a'
    : item.status === 'attention'
      ? '#ca8a04'
      : '#dc2626';

  const statusLabel = item.status === 'normal'
    ? t('normal')
    : item.status === 'attention'
      ? t('attention')
      : item.value > item.referenceMax
        ? t('high')
        : t('low');

  return (
    <div className="py-3 border-b border-gray-100 last:border-b-0">
      <div className="flex items-center justify-between mb-1">
        <div>
          <Text strong className="text-base">
            {item.name}
          </Text>
          <Text type="secondary" className="text-sm ml-2">
            ({item.nameEn})
          </Text>
        </div>
        <Tag color={item.status === 'normal' ? 'green' : item.status === 'attention' ? 'orange' : 'red'}>
          {statusLabel}
        </Tag>
      </div>
      <div className="flex items-center gap-3 mb-2">
        <Text className="text-lg" style={{ color: statusColor }} strong>
          {item.value} {item.unit}
        </Text>
      </div>
      {/* Visual range bar */}
      <div className="relative h-2 bg-gray-100 rounded-full overflow-visible">
        <div
          className="absolute h-2 rounded-full"
          style={{
            left: '0%',
            width: '100%',
            background: `linear-gradient(to right, #dc2626 0%, #16a34a 20%, #16a34a 80%, #dc2626 100%)`,
            opacity: 0.2,
          }}
        />
        <div
          className="absolute w-3 h-3 rounded-full border-2 border-white shadow-md -top-0.5"
          style={{
            left: `${Math.min(98, Math.max(2, position))}%`,
            backgroundColor: statusColor,
            transform: 'translateX(-50%)',
          }}
        />
      </div>
      <Text type="secondary" className="text-xs mt-1 block">
        {t('referenceRange', { min: item.referenceMin, max: item.referenceMax })} {item.unit}
      </Text>
    </div>
  );
}
