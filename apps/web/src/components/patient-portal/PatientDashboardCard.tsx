'use client';

import React from 'react';
import { Card, Typography, Badge } from 'antd';
import { RightOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface PatientDashboardCardProps {
  title: string;
  icon: React.ReactNode;
  badgeCount?: number;
  children: React.ReactNode;
  onViewAll?: () => void;
  viewAllLabel?: string;
  empty?: boolean;
  emptyText?: string;
}

export function PatientDashboardCard({
  title,
  icon,
  badgeCount,
  children,
  onViewAll,
  viewAllLabel,
  empty,
  emptyText,
}: PatientDashboardCardProps) {
  return (
    <Card
      className="mb-4 rounded-xl shadow-sm"
      styles={{ body: { padding: '16px' } }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <Badge count={badgeCount} size="small" offset={[4, 0]}>
            <Title level={5} className="!mb-0 !text-base">
              {title}
            </Title>
          </Badge>
        </div>
        {onViewAll && (
          <a
            onClick={onViewAll}
            className="text-sm text-blue-500 flex items-center gap-1 cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onViewAll();
            }}
          >
            {viewAllLabel} <RightOutlined className="text-xs" />
          </a>
        )}
      </div>
      {empty ? (
        <div className="py-6 text-center">
          <Text type="secondary" className="text-base">
            {emptyText}
          </Text>
        </div>
      ) : (
        children
      )}
    </Card>
  );
}
