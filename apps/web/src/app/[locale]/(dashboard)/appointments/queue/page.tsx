'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Card, Row, Col, Statistic, Select, Space, Badge, Typography, Alert } from 'antd';
import {
  TeamOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  FieldTimeOutlined,
  DesktopOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/components/common/PageHeader';
import { QueueBoard } from '@/components/appointments/QueueBoard';
import { mockQueueRooms, getQueueStats } from '@/mocks/queues';
import { mockDepartments } from '@/mocks/doctors';

const { Text } = Typography;

export default function QueuePage() {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedDeptId, setSelectedDeptId] = useState<string | undefined>();
  const [lastRefresh, setLastRefresh] = useState(new Date());
  // Auto-refresh simulation every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const stats = getQueueStats();

  const filteredRooms = selectedDeptId
    ? mockQueueRooms.filter((r) => r.department.id === selectedDeptId)
    : mockQueueRooms;

  return (
    <div>
      <PageHeader
        title={t('appointments.queue_detail.queueManagement')}
        breadcrumbs={[
          { title: 'Dashboard', href: '/' },
          { title: t('appointments.title'), href: `/${locale}/appointments` },
          { title: t('appointments.queue') },
        ]}
        extra={
          <Space>
            <Badge status="processing" text={
              <Text type="secondary" style={{ fontSize: 12 }}>
                {t('appointments.queue_detail.autoRefreshLabel', { time: lastRefresh.toLocaleTimeString('vi-VN') })}
              </Text>
            } />
          </Space>
        }
      />

      <Alert
        type="info"
        showIcon
        icon={<DesktopOutlined />}
        message={t('appointments.queue_detail.largeScreenMode')}
        description={t('appointments.queue_detail.largeScreenDesc')}
        closable
        style={{ marginBottom: 16 }}
      />

      {/* Queue Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('appointments.queue_detail.waiting')}
              value={stats.totalWaiting}
              prefix={<TeamOutlined style={{ color: '#1677ff' }} />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('appointments.queue_detail.examining')}
              value={stats.totalInProgress}
              prefix={<ClockCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.completed')}
              value={stats.totalCompleted}
              prefix={<CheckCircleOutlined style={{ color: '#8c8c8c' }} />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('appointments.queue_detail.avgWaitTime')}
              value={stats.averageWaitMinutes}
              suffix={t('appointments.queue_detail.minuteUnit')}
              prefix={<FieldTimeOutlined style={{ color: stats.averageWaitMinutes > 20 ? '#ff4d4f' : '#faad14' }} />}
              valueStyle={{ color: stats.averageWaitMinutes > 20 ? '#ff4d4f' : '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filter */}
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Select
            placeholder={t('appointments.queue_detail.allDepartments')}
            allowClear
            style={{ width: 200 }}
            value={selectedDeptId}
            onChange={setSelectedDeptId}
            options={mockDepartments.map((d) => ({ label: d.name, value: d.id }))}
          />
          <Text type="secondary">
            {t('appointments.queue_detail.roomsActive', { count: filteredRooms.length })}
          </Text>
        </Space>
      </div>

      {/* Queue Board */}
      <QueueBoard queueRooms={filteredRooms} />
    </div>
  );
}
