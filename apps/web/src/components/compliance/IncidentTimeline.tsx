'use client';

import React from 'react';
import { Timeline, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { IncidentAction } from '@/types/compliance';

const { Text } = Typography;

interface IncidentTimelineProps {
  actions: IncidentAction[];
}

export function IncidentTimeline({ actions }: IncidentTimelineProps) {
  const t = useTranslations('compliance.incidents');

  if (actions.length === 0) {
    return <Text type="secondary">{t('timeline')}: --</Text>;
  }

  const sortedActions = [...actions].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  return (
    <Timeline
      items={sortedActions.map((action) => ({
        color: 'blue',
        children: (
          <div>
            <Text strong style={{ fontSize: 13 }}>
              {formatDateTime(action.timestamp)}
            </Text>
            <div>
              <Text style={{ fontSize: 13 }}>{action.action}</Text>
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {action.performedBy}
              {action.notes && <> — {action.notes}</>}
            </Text>
          </div>
        ),
      }))}
    />
  );
}
