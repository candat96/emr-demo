'use client';

import React from 'react';
import { Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { IncidentSeverity } from '@/types/compliance';

const severityConfig: Record<IncidentSeverity, { color: string }> = {
  critical: { color: '#991B1B' },
  high: { color: '#C2410C' },
  medium: { color: '#A16207' },
  low: { color: '#1D4ED8' },
};

interface SeverityTagProps {
  severity: IncidentSeverity;
}

export function SeverityTag({ severity }: SeverityTagProps) {
  const t = useTranslations('compliance.severity');
  const config = severityConfig[severity];

  return (
    <Tag color={config.color} style={{ fontWeight: 600 }}>
      {t(severity)}
    </Tag>
  );
}
