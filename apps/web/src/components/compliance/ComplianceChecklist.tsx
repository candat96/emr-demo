'use client';

import React from 'react';
import { List, Progress, Tag, Typography } from 'antd';
import { CheckCircleOutlined, ExclamationCircleOutlined, CloseCircleOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ComplianceChecklistItem, ComplianceStatus } from '@/types/compliance';

const { Text } = Typography;

const statusIcon: Record<ComplianceStatus, React.ReactNode> = {
  compliant: <CheckCircleOutlined style={{ color: '#16A34A' }} />,
  warning: <ExclamationCircleOutlined style={{ color: '#CA8A04' }} />,
  non_compliant: <CloseCircleOutlined style={{ color: '#DC2626' }} />,
  not_assessed: <MinusCircleOutlined style={{ color: '#9CA3AF' }} />,
};

const statusColor: Record<ComplianceStatus, string> = {
  compliant: 'green',
  warning: 'gold',
  non_compliant: 'red',
  not_assessed: 'default',
};

interface ComplianceChecklistProps {
  items: ComplianceChecklistItem[];
  showProgress?: boolean;
}

export function ComplianceChecklist({ items, showProgress = true }: ComplianceChecklistProps) {
  const t = useTranslations('compliance.complianceStatus');

  const compliantCount = items.filter(i => i.status === 'compliant').length;
  const warningCount = items.filter(i => i.status === 'warning').length;
  const percent = items.length > 0 ? Math.round((compliantCount / items.length) * 100) : 0;

  return (
    <div>
      {showProgress && (
        <div style={{ marginBottom: 16, textAlign: 'center' }}>
          <Progress
            type="circle"
            percent={percent}
            size={80}
            strokeColor={percent >= 90 ? '#16A34A' : percent >= 70 ? '#CA8A04' : '#DC2626'}
            format={(p) => `${p}%`}
          />
          <div style={{ marginTop: 8 }}>
            <Text type="secondary">
              {compliantCount}/{items.length}
              {warningCount > 0 && (
                <Text type="warning"> ({warningCount} warning)</Text>
              )}
            </Text>
          </div>
        </div>
      )}
      <List
        size="small"
        dataSource={items}
        renderItem={(item) => (
          <List.Item
            style={{ padding: '8px 0' }}
            extra={
              <Tag color={statusColor[item.status]}>
                {t(item.status)}
              </Tag>
            }
          >
            <List.Item.Meta
              avatar={statusIcon[item.status]}
              title={<Text style={{ fontSize: 13 }}>{item.requirement}</Text>}
              description={
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {item.regulation}
                  {item.notes && <> — {item.notes}</>}
                </Text>
              }
            />
          </List.Item>
        )}
      />
    </div>
  );
}
