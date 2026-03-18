'use client';

import React from 'react';
import { Card, Tag, Typography, Progress, Space, Tooltip } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  SendOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { BHXHClaimBatch, BHXHClaimStatus } from '@/types/integration';
import { formatDateTime, formatCurrency } from '@/lib/utils';

const { Text } = Typography;

const statusConfig: Record<BHXHClaimStatus, { color: string; icon: React.ReactNode }> = {
  draft: { color: 'default', icon: <EditOutlined /> },
  submitted: { color: 'blue', icon: <SendOutlined /> },
  accepted: { color: 'green', icon: <CheckCircleOutlined /> },
  rejected: { color: 'red', icon: <CloseCircleOutlined /> },
  processing: { color: 'processing', icon: <ClockCircleOutlined /> },
  needs_update: { color: 'orange', icon: <ExclamationCircleOutlined /> },
};

interface BHXHBatchCardProps {
  batch: BHXHClaimBatch;
  onClick?: () => void;
}

export function BHXHBatchCard({ batch, onClick }: BHXHBatchCardProps) {
  const t = useTranslations('integration');
  const config = statusConfig[batch.status];

  const acceptRate = batch.totalClaims > 0
    ? Math.round((batch.acceptedClaims / batch.totalClaims) * 100)
    : 0;

  return (
    <Card
      hoverable={!!onClick}
      onClick={onClick}
      bodyStyle={{ padding: 16 }}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <Text strong style={{ fontSize: 14 }}>{batch.batchCode}</Text>
          {batch.department && (
            <Text type="secondary" style={{ fontSize: 12, marginLeft: 8 }}>
              {batch.department}
            </Text>
          )}
        </div>
        <Tag icon={config.icon} color={config.color}>
          {t(`bhxh.claimStatus.${batch.status}`)}
        </Tag>
      </div>

      <div className="flex items-center justify-between mb-2">
        <Text type="secondary" style={{ fontSize: 12 }}>
          {t('bhxh.totalClaims')}: {batch.totalClaims}
        </Text>
        {batch.submittedAt && (
          <Tooltip title={formatDateTime(batch.submittedAt)}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {formatDateTime(batch.submittedAt)}
            </Text>
          </Tooltip>
        )}
      </div>

      {batch.status !== 'draft' && (
        <div className="mb-2">
          <Progress
            percent={acceptRate}
            size="small"
            status={batch.rejectedClaims > 0 ? 'exception' : 'success'}
            format={() => `${batch.acceptedClaims}/${batch.totalClaims}`}
          />
        </div>
      )}

      <div className="flex items-center justify-between">
        <Space size={12}>
          <Text style={{ fontSize: 12, color: '#16A34A' }}>
            <CheckCircleOutlined /> {batch.acceptedClaims}
          </Text>
          {batch.rejectedClaims > 0 && (
            <Text style={{ fontSize: 12, color: '#DC2626' }}>
              <CloseCircleOutlined /> {batch.rejectedClaims}
            </Text>
          )}
          {batch.pendingClaims > 0 && (
            <Text style={{ fontSize: 12, color: '#CA8A04' }}>
              <ClockCircleOutlined /> {batch.pendingClaims}
            </Text>
          )}
        </Space>
        <Text strong style={{ fontSize: 12 }}>
          {formatCurrency(batch.bhxhAmount)}
        </Text>
      </div>

      {batch.errorDetails && batch.errorDetails.length > 0 && (
        <div
          style={{
            marginTop: 8,
            padding: 8,
            background: '#FEF2F2',
            borderRadius: 4,
            borderLeft: '3px solid #DC2626',
          }}
        >
          <Text style={{ fontSize: 11, color: '#991B1B' }}>
            {batch.errorDetails[0]}
            {batch.errorDetails.length > 1 && (
              <span> (+{batch.errorDetails.length - 1})</span>
            )}
          </Text>
        </div>
      )}
    </Card>
  );
}
