'use client';

import React from 'react';
import { Tag } from 'antd';
import { ThunderboltOutlined, WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { SurgeryPriority } from '@/types/surgery';

const priorityConfig: Record<SurgeryPriority, { color: string; icon: React.ReactNode | null }> = {
  elective: { color: 'blue', icon: null },
  urgent: { color: 'orange', icon: <WarningOutlined /> },
  emergency: { color: 'red', icon: <ThunderboltOutlined /> },
};

interface SurgeryPriorityTagProps {
  priority: SurgeryPriority;
}

export function SurgeryPriorityTag({ priority }: SurgeryPriorityTagProps) {
  const t = useTranslations('surgery');
  const config = priorityConfig[priority];

  return (
    <Tag color={config.color} icon={config.icon} style={priority === 'emergency' ? { fontWeight: 700 } : undefined}>
      {t(`priority.${priority}`)}
    </Tag>
  );
}
