'use client';

import React from 'react';
import { Card, Tag, Typography, Space, Progress } from 'antd';
import {
  FileTextOutlined,
  SendOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  DollarOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { BHXHClaim, BHXHClaimStatus } from '@/types/billing';

const { Text, Title } = Typography;

interface BHXHClaimCardProps {
  claim: BHXHClaim;
  onClick?: () => void;
}

const statusConfig: Record<BHXHClaimStatus, { color: string; icon: React.ReactNode }> = {
  draft: { color: 'default', icon: <FileTextOutlined /> },
  submitted: { color: 'processing', icon: <SendOutlined /> },
  accepted: { color: 'success', icon: <CheckCircleOutlined /> },
  rejected: { color: 'error', icon: <CloseCircleOutlined /> },
  paid: { color: 'green', icon: <DollarOutlined /> },
};

export function BHXHClaimCard({ claim, onClick }: BHXHClaimCardProps) {
  const t = useTranslations('billing');
  const config = statusConfig[claim.status];

  const approvalRate = claim.approvedAmount && claim.totalAmount
    ? Math.round((claim.approvedAmount / claim.totalAmount) * 100)
    : undefined;

  return (
    <Card
      hoverable
      size="small"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : undefined }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div>
          <Text strong style={{ fontSize: 16, fontFamily: 'monospace' }}>{claim.claimCode}</Text>
          <div>
            <Text type="secondary">{t('bhxh.period')}: {claim.period}</Text>
          </div>
        </div>
        <Tag color={config.color} icon={config.icon}>
          {t(`bhxhStatus.${claim.status}`)}
        </Tag>
      </div>

      <Space direction="vertical" size={4} style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Text type="secondary">{t('bhxh.totalInvoices')}:</Text>
          <Text>{claim.totalInvoices.toLocaleString('vi-VN')}</Text>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Text type="secondary">{t('bhxh.totalAmount')}:</Text>
          <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(claim.totalAmount)}</Text>
        </div>
        {claim.approvedAmount !== undefined && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text type="secondary">{t('bhxh.approvedAmount')}:</Text>
            <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(claim.approvedAmount)}</Text>
          </div>
        )}
        {claim.rejectedAmount !== undefined && claim.rejectedAmount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text type="secondary">{t('bhxh.rejectedAmount')}:</Text>
            <Text style={{ fontFamily: 'monospace', color: '#DC2626' }}>{formatCurrency(claim.rejectedAmount)}</Text>
          </div>
        )}
      </Space>

      {approvalRate !== undefined && (
        <div style={{ marginTop: 8 }}>
          <Progress
            percent={approvalRate}
            size="small"
            status={approvalRate >= 95 ? 'success' : approvalRate >= 80 ? 'normal' : 'exception'}
          />
        </div>
      )}

      {claim.errorCount > 0 && (
        <div style={{ marginTop: 8 }}>
          <Tag color="error">{t('bhxh.errors', { count: claim.errorCount })}</Tag>
        </div>
      )}

      {claim.submittedAt && (
        <div style={{ marginTop: 8 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {t('bhxh.submittedAt')}: {formatDate(claim.submittedAt)}
          </Text>
        </div>
      )}
    </Card>
  );
}
