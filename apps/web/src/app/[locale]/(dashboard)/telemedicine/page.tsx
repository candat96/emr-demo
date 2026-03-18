'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  Tag,
  Button,
  Card,
  Row,
  Col,
  Statistic,
  Space,
  Select,
  Input,
  Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  VideoCameraOutlined,
  PlusOutlined,
  EyeOutlined,
  SearchOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  StopOutlined,
  PhoneOutlined,
  FieldTimeOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ConnectionQualityBar } from '@/components/telemedicine/ConnectionQualityBar';
import {
  mockTeleconsultSessions,
  mockDashboardStats,
} from '@/mocks/telemedicineData';
import type { TeleconsultSession, SessionStatus } from '@/types/telemedicine';

// -------------------------------------------------------
// Status config
// -------------------------------------------------------
function useStatusConfig() {
  const t = useTranslations('telemedicine.status');
  const config: Record<SessionStatus, { color: string; label: string }> = {
    scheduled: { color: 'blue', label: t('scheduled') },
    waiting: { color: 'orange', label: t('waiting') },
    in_progress: { color: 'green', label: t('in_progress') },
    completed: { color: 'default', label: t('completed') },
    cancelled: { color: 'red', label: t('cancelled') },
    no_show: { color: '#8c8c8c', label: t('no_show') },
  };
  return config;
}

// -------------------------------------------------------
// Component
// -------------------------------------------------------
export default function TelemedicineDashboardPage() {
  const router = useRouter();
  const t = useTranslations('telemedicine');
  const tSession = useTranslations('telemedicine.session');
  const tStats = useTranslations('telemedicine.stats');
  const tCommon = useTranslations('common');
  const statusConfig = useStatusConfig();

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<SessionStatus | 'all'>('all');

  const filteredSessions = useMemo(() => {
    let result = [...mockTeleconsultSessions];
    if (statusFilter !== 'all') {
      result = result.filter((s) => s.status === statusFilter);
    }
    if (searchText) {
      const lower = searchText.toLowerCase();
      result = result.filter(
        (s) =>
          s.patient.fullName.toLowerCase().includes(lower) ||
          s.doctor.fullName.toLowerCase().includes(lower) ||
          s.patient.mrn.toLowerCase().includes(lower)
      );
    }
    return result;
  }, [searchText, statusFilter]);

  const columns: ColumnsType<TeleconsultSession> = [
    {
      title: tSession('time'),
      dataIndex: 'scheduledAt',
      key: 'time',
      width: 90,
      render: (val: string) => {
        const date = new Date(val);
        return (
          <span style={{ fontWeight: 500 }}>
            {date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
          </span>
        );
      },
      sorter: (a, b) =>
        new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime(),
      defaultSortOrder: 'ascend',
    },
    {
      title: tSession('patient'),
      key: 'patient',
      width: 200,
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.patient.fullName}</div>
          <div style={{ fontSize: 12, color: '#999' }}>{record.patient.mrn}</div>
        </div>
      ),
    },
    {
      title: tSession('doctor'),
      key: 'doctor',
      width: 180,
      render: (_, record) => (
        <div>
          <div>{record.doctor.fullName}</div>
          <div style={{ fontSize: 12, color: '#999' }}>{record.doctor.specialty}</div>
        </div>
      ),
    },
    {
      title: tSession('department'),
      dataIndex: 'department',
      key: 'department',
      width: 130,
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: SessionStatus) => {
        const cfg = statusConfig[status];
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    {
      title: t('connectionQuality.label'),
      key: 'connectionQuality',
      width: 140,
      render: (_, record) => (
        <ConnectionQualityBar quality={record.connectionQuality} size="small" />
      ),
    },
    {
      title: tSession('reason'),
      dataIndex: 'reason',
      key: 'reason',
      ellipsis: true,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 140,
      fixed: 'right',
      render: (_, record) => (
        <Space size={4}>
          {(record.status === 'waiting' || record.status === 'in_progress') && (
            <Button
              type="primary"
              size="small"
              icon={<PhoneOutlined />}
              onClick={() => router.push(`/telemedicine/${record.id}`)}
            >
              {tSession('joinCall')}
            </Button>
          )}
          {record.status !== 'waiting' && record.status !== 'in_progress' && (
            <Tooltip title={tSession('viewDetail')}>
              <Button
                size="small"
                icon={<EyeOutlined />}
                onClick={() => router.push(`/telemedicine/${record.id}`)}
              />
            </Tooltip>
          )}
        </Space>
      ),
    },
  ];

  const stats = mockDashboardStats;

  return (
    <div>
      <PageHeader
        title={t('dashboard')}
        breadcrumbs={[{ title: t('title') }]}
        onAdd={() => router.push('/telemedicine/new')}
        addLabel={t('newSession')}
      />

      {/* Stats Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={tStats('totalToday')}
              value={stats.totalToday}
              prefix={<VideoCameraOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={tStats('waiting')}
              value={stats.waiting}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={tStats('inProgress')}
              value={stats.inProgress}
              prefix={<PhoneOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={tStats('completed')}
              value={stats.completed}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={tStats('noShow')}
              value={stats.noShow}
              prefix={<StopOutlined />}
              valueStyle={{ color: '#8c8c8c' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={tStats('avgWait')}
              value={stats.avgWaitMinutes}
              suffix={tStats('minutes')}
              prefix={<FieldTimeOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder={tCommon('search')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            style={{ width: 280 }}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: tCommon('all') },
              ...(['scheduled', 'waiting', 'in_progress', 'completed', 'cancelled', 'no_show'] as SessionStatus[]).map(
                (s) => ({
                  value: s,
                  label: statusConfig[s].label,
                })
              ),
            ]}
          />
          <Button
            type="link"
            onClick={() => router.push('/telemedicine/waiting-room')}
            icon={<TeamOutlined />}
          >
            {t('waitingRoom')}
          </Button>
        </Space>
      </Card>

      {/* Sessions Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={filteredSessions}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true }}
          scroll={{ x: 1100 }}
          locale={{ emptyText: tSession('noSessions') }}
          size="middle"
        />
      </Card>
    </div>
  );
}
