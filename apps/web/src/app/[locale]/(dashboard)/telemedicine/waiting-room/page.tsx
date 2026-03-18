'use client';

import React, { useState, useEffect } from 'react';
import { Card, Statistic, Row, Col, Empty, Switch, Space, Typography, Badge } from 'antd';
import {
  ClockCircleOutlined,
  TeamOutlined,
  PhoneOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { WaitingRoomCard } from '@/components/telemedicine/WaitingRoomCard';
import { mockWaitingRoomEntries, mockDashboardStats } from '@/mocks/telemedicineData';
import type { WaitingRoomEntry } from '@/types/telemedicine';

const { Text } = Typography;

export default function WaitingRoomPage() {
  const router = useRouter();
  const t = useTranslations('telemedicine');
  const tWr = useTranslations('telemedicine.waitingRoomPage');
  const tStats = useTranslations('telemedicine.stats');

  const [autoRefresh, setAutoRefresh] = useState(true);
  const [entries, setEntries] = useState<WaitingRoomEntry[]>(mockWaitingRoomEntries);
  const [, setTick] = useState(0);

  // Simulate auto-refresh by re-rendering every 30 seconds
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleCallPatient = (entryId: string) => {
    const entry = entries.find((e) => e.id === entryId);
    if (entry) {
      router.push(`/telemedicine/${entry.session.id}`);
    }
  };

  const handleSkipPatient = (entryId: string) => {
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.id === entryId);
      if (idx < 0 || idx >= prev.length - 1) return prev;
      const newEntries = [...prev];
      const removed = newEntries.splice(idx, 1)[0];
      if (!removed) return prev;
      newEntries.splice(idx + 1, 0, removed);
      return newEntries.map((e, i) => ({ ...e, position: i + 1 }));
    });
  };

  const stats = mockDashboardStats;

  return (
    <div>
      <PageHeader
        title={tWr('title')}
        breadcrumbs={[
          { title: t('title'), href: '/telemedicine' },
          { title: tWr('title') },
        ]}
        extra={
          <Space>
            <Text type="secondary">{tWr('autoRefresh')}</Text>
            <Switch checked={autoRefresh} onChange={setAutoRefresh} size="small" />
          </Space>
        }
      />

      {/* Quick Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={tStats('waiting')}
              value={entries.length}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={tStats('inProgress')}
              value={stats.inProgress}
              prefix={<PhoneOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={tStats('completed')}
              value={stats.completed}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={tStats('avgWait')}
              value={stats.avgWaitMinutes}
              suffix={tStats('minutes')}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Waiting Room Cards */}
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {entries.length === 0 ? (
          <Card>
            <Empty description={tWr('noWaiting')} />
          </Card>
        ) : (
          entries.map((entry) => (
            <WaitingRoomCard
              key={entry.id}
              entry={entry}
              onCallPatient={handleCallPatient}
              onSkipPatient={handleSkipPatient}
            />
          ))
        )}
      </Space>
    </div>
  );
}
