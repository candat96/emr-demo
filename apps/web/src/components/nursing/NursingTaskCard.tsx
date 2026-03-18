'use client';

import React from 'react';
import { Card, Tag, Typography, Space, Checkbox, Tooltip } from 'antd';
import {
  ClockCircleOutlined,
  UserOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { NursingTask, TaskPriority, TaskStatus } from '@/types/nursing';

const { Text } = Typography;

interface NursingTaskCardProps {
  task: NursingTask;
  onComplete?: (taskId: string) => void;
}

const PRIORITY_CONFIG: Record<TaskPriority, { color: string; antdColor: string }> = {
  urgent: { color: '#DC2626', antdColor: 'red' },
  high: { color: '#EA580C', antdColor: 'orange' },
  normal: { color: '#2563EB', antdColor: 'blue' },
  low: { color: '#6B7280', antdColor: 'default' },
};

const STATUS_CONFIG: Record<TaskStatus, { antdColor: string }> = {
  pending: { antdColor: 'default' },
  in_progress: { antdColor: 'processing' },
  completed: { antdColor: 'success' },
  overdue: { antdColor: 'error' },
  cancelled: { antdColor: 'default' },
};

export function NursingTaskCard({ task, onComplete }: NursingTaskCardProps) {
  const t = useTranslations('nursing');

  const priorityConfig = PRIORITY_CONFIG[task.priority];
  const isCompleted = task.status === 'completed';
  const isOverdue = task.status === 'overdue';

  const timeDisplay = new Date(task.dueTime).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Card
      size="small"
      style={{
        borderLeft: `4px solid ${priorityConfig.color}`,
        opacity: isCompleted ? 0.7 : 1,
        minHeight: 48,
      }}
      styles={{ body: { padding: 12 } }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {/* Checkbox for completion */}
        <Checkbox
          checked={isCompleted}
          disabled={isCompleted || task.status === 'cancelled'}
          onChange={() => onComplete?.(task.id)}
          style={{ marginTop: 2 }}
          aria-label={`${t('tasks.markComplete')}: ${task.taskDescription}`}
        />

        {/* Task content */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Text
              strong
              delete={isCompleted}
              style={{ fontSize: 14 }}
            >
              {task.taskDescription}
            </Text>
            <Space size={4}>
              <Tag color={priorityConfig.antdColor} style={{ fontSize: 11 }}>
                {t(`tasks.priorities.${task.priority}`)}
              </Tag>
              <Tag color={STATUS_CONFIG[task.status].antdColor} style={{ fontSize: 11 }}>
                {t(`tasks.statuses.${task.status}`)}
              </Tag>
            </Space>
          </div>

          <Space size={16} style={{ marginTop: 4 }}>
            <Text type="secondary" style={{ fontSize: 13 }}>
              <UserOutlined style={{ marginRight: 4 }} />
              {task.patientName} ({task.bedNumber})
            </Text>
            <Text
              type={isOverdue ? 'danger' : 'secondary'}
              style={{ fontSize: 13, fontWeight: isOverdue ? 600 : 400 }}
            >
              <ClockCircleOutlined style={{ marginRight: 4 }} />
              {timeDisplay}
              {isOverdue && (
                <Tooltip title={t('tasks.overdueMessage')}>
                  <ExclamationCircleOutlined style={{ marginLeft: 4, color: '#DC2626' }} />
                </Tooltip>
              )}
            </Text>
          </Space>

          {task.notes && (
            <div style={{ marginTop: 4 }}>
              <Text type="secondary" style={{ fontSize: 12, fontStyle: 'italic' }}>
                {task.notes}
              </Text>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
