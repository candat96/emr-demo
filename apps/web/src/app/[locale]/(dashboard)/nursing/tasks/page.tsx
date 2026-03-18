'use client';

import React, { useState, useMemo } from 'react';
import { Card, Select, Space, Typography, Tabs, Input, Empty } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { NursingTaskCard } from '@/components/nursing/NursingTaskCard';
import { mockNursingTasks } from '@/mocks/nursingData';
import type { TaskPriority, TaskStatus, ShiftType } from '@/types/nursing';

const { Text } = Typography;

export default function NursingTaskListPage() {
  const t = useTranslations('nursing');
  const tCommon = useTranslations('common');

  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [searchText, setSearchText] = useState('');
  const [activeShift, setActiveShift] = useState<ShiftType>('morning');

  const filteredTasks = useMemo(() => {
    let result = mockNursingTasks.filter((task) => task.shiftType === activeShift);

    if (priorityFilter !== 'all') {
      result = result.filter((task) => task.priority === priorityFilter);
    }
    if (statusFilter !== 'all') {
      result = result.filter((task) => task.status === statusFilter);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (task) =>
          task.taskDescription.toLowerCase().includes(q) ||
          task.patientName.toLowerCase().includes(q) ||
          task.bedNumber.toLowerCase().includes(q),
      );
    }

    // Sort: overdue first, then by priority, then by due time
    const priorityOrder: Record<TaskPriority, number> = { urgent: 0, high: 1, normal: 2, low: 3 };
    const statusOrder: Record<TaskStatus, number> = { overdue: 0, in_progress: 1, pending: 2, completed: 3, cancelled: 4 };

    result.sort((a, b) => {
      const statusDiff = statusOrder[a.status] - statusOrder[b.status];
      if (statusDiff !== 0) return statusDiff;
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(a.dueTime).getTime() - new Date(b.dueTime).getTime();
    });

    return result;
  }, [activeShift, priorityFilter, statusFilter, searchText]);

  const handleComplete = (taskId: string) => {
    // In real app: mutation to API
    console.log('Complete task:', taskId);
  };

  const stats = useMemo(() => {
    const shiftTasks = mockNursingTasks.filter((t) => t.shiftType === activeShift);
    return {
      total: shiftTasks.length,
      pending: shiftTasks.filter((t) => t.status === 'pending').length,
      overdue: shiftTasks.filter((t) => t.status === 'overdue').length,
      completed: shiftTasks.filter((t) => t.status === 'completed').length,
      inProgress: shiftTasks.filter((t) => t.status === 'in_progress').length,
    };
  }, [activeShift]);

  return (
    <div>
      <PageHeader
        title={t('tasks.title')}
        breadcrumbs={[
          { title: t('module') },
          { title: t('tasks.title') },
        ]}
      />

      {/* Shift Tabs */}
      <Tabs
        activeKey={activeShift}
        onChange={(key) => setActiveShift(key as ShiftType)}
        style={{ marginBottom: 16 }}
        items={[
          {
            key: 'morning',
            label: (
              <span style={{ color: '#F59E0B' }}>
                {t('tasks.shifts.morning')} (7:00-15:00)
              </span>
            ),
          },
          {
            key: 'afternoon',
            label: (
              <span style={{ color: '#3B82F6' }}>
                {t('tasks.shifts.afternoon')} (15:00-23:00)
              </span>
            ),
          },
          {
            key: 'night',
            label: (
              <span style={{ color: '#6366F1' }}>
                {t('tasks.shifts.night')} (23:00-7:00)
              </span>
            ),
          },
        ]}
      />

      {/* Stats */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space size={24}>
          <Text>{t('tasks.stats.total')}: <Text strong>{stats.total}</Text></Text>
          <Text>{t('tasks.stats.pending')}: <Text strong style={{ color: '#2563EB' }}>{stats.pending}</Text></Text>
          {stats.overdue > 0 && (
            <Text>{t('tasks.stats.overdue')}: <Text strong type="danger">{stats.overdue}</Text></Text>
          )}
          <Text>{t('tasks.stats.inProgress')}: <Text strong style={{ color: '#CA8A04' }}>{stats.inProgress}</Text></Text>
          <Text>{t('tasks.stats.completed')}: <Text strong style={{ color: '#16A34A' }}>{stats.completed}</Text></Text>
        </Space>
      </Card>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap size={12}>
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{ minWidth: 150, minHeight: 48 }}
            options={[
              { label: `${tCommon('all')} ${t('tasks.priority')}`, value: 'all' },
              { label: t('tasks.priorities.urgent'), value: 'urgent' },
              { label: t('tasks.priorities.high'), value: 'high' },
              { label: t('tasks.priorities.normal'), value: 'normal' },
              { label: t('tasks.priorities.low'), value: 'low' },
            ]}
            aria-label={t('tasks.filterByPriority')}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ minWidth: 150, minHeight: 48 }}
            options={[
              { label: `${tCommon('all')} ${tCommon('status')}`, value: 'all' },
              { label: t('tasks.statuses.pending'), value: 'pending' },
              { label: t('tasks.statuses.in_progress'), value: 'in_progress' },
              { label: t('tasks.statuses.overdue'), value: 'overdue' },
              { label: t('tasks.statuses.completed'), value: 'completed' },
            ]}
            aria-label={t('tasks.filterByStatus')}
          />
          <Input
            placeholder={t('tasks.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ minWidth: 250, minHeight: 48 }}
            allowClear
          />
        </Space>
      </Card>

      {/* Task List */}
      <Space direction="vertical" style={{ width: '100%' }} size={8}>
        {filteredTasks.length === 0 && (
          <Empty description={tCommon('noData')} />
        )}
        {filteredTasks.map((task) => (
          <NursingTaskCard key={task.id} task={task} onComplete={handleComplete} />
        ))}
      </Space>
    </div>
  );
}
