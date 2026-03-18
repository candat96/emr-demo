'use client';

import React from 'react';
import { Card, Typography, Space, Tooltip } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined,
  ToolOutlined,
  ClockCircleOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { IntegrationEndpoint } from '@/types/integration';
import { formatDateTime } from '@/lib/utils';

const { Text } = Typography;

const statusIcons: Record<string, React.ReactNode> = {
  connected: <CheckCircleOutlined style={{ color: '#16A34A', fontSize: 20 }} />,
  disconnected: <CloseCircleOutlined style={{ color: '#DC2626', fontSize: 20 }} />,
  error: <WarningOutlined style={{ color: '#DC2626', fontSize: 20 }} />,
  maintenance: <ToolOutlined style={{ color: '#6B7280', fontSize: 20 }} />,
};

const statusBorderColors: Record<string, string> = {
  connected: '#BBF7D0',
  disconnected: '#FECACA',
  error: '#FECACA',
  maintenance: '#E5E7EB',
};

interface EndpointStatusCardProps {
  endpoint: IntegrationEndpoint;
  onClick?: () => void;
}

export function EndpointStatusCard({ endpoint, onClick }: EndpointStatusCardProps) {
  const t = useTranslations('integration');

  return (
    <Card
      hoverable
      onClick={onClick}
      style={{
        borderLeft: `4px solid ${statusBorderColors[endpoint.status] ?? '#E5E7EB'}`,
        cursor: onClick ? 'pointer' : 'default',
      }}
      bodyStyle={{ padding: 16 }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          {statusIcons[endpoint.status]}
          <Text strong style={{ fontSize: 14 }}>{endpoint.name}</Text>
        </div>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {t(`endpointStatus.${endpoint.status}`)}
        </Text>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <Space size={4}>
            <ThunderboltOutlined style={{ fontSize: 12, color: '#6B7280' }} />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {t('dashboard.latency')}:
            </Text>
          </Space>
          <Text
            style={{
              fontSize: 12,
              fontFamily: 'monospace',
              color: endpoint.latency > 2000 ? '#DC2626' : endpoint.latency > 500 ? '#CA8A04' : '#16A34A',
            }}
          >
            {endpoint.latency > 0 ? `${endpoint.latency}ms` : '-'}
          </Text>
        </div>

        <div className="flex items-center justify-between">
          <Space size={4}>
            <ClockCircleOutlined style={{ fontSize: 12, color: '#6B7280' }} />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {t('dashboard.lastSync')}:
            </Text>
          </Space>
          <Tooltip title={formatDateTime(endpoint.lastSync)}>
            <Text style={{ fontSize: 12 }}>
              {formatDateTime(endpoint.lastSync)}
            </Text>
          </Tooltip>
        </div>

        <div className="flex items-center justify-between">
          <Text type="secondary" style={{ fontSize: 12 }}>
            {t('dashboard.todayLabel')}:
          </Text>
          <Space size={8}>
            <Text style={{ fontSize: 12 }}>
              {endpoint.todayMessages} msg
            </Text>
            {endpoint.todayErrors > 0 && (
              <Text style={{ fontSize: 12, color: '#DC2626' }}>
                {endpoint.todayErrors} {t('dashboard.errors')}
              </Text>
            )}
          </Space>
        </div>
      </div>
    </Card>
  );
}
