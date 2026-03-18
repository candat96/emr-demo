'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Row, Col, Statistic, Select, DatePicker, Input, Button, Space, Table,
  Typography, Tag, Tooltip, Badge,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  PlusOutlined,
  ReloadOutlined,
  MedicineBoxOutlined,
  PlayCircleOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  HomeOutlined,
  AlertOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import dayjs from 'dayjs';
import { PageHeader } from '@/components/common/PageHeader';
import { SurgeryStatusTag } from '@/components/surgery/SurgeryStatusTag';
import { SurgeryPriorityTag } from '@/components/surgery/SurgeryPriorityTag';
import { mockSurgeryCases, mockOperatingRooms } from '@/mocks/surgeryData';
import { formatDateTime } from '@/lib/utils';
import type { SurgeryCase, SurgeryStatus, SurgeryPriority } from '@/types/surgery';

const { Text } = Typography;

export default function SurgeryScheduleBoardPage() {
  const router = useRouter();
  const t = useTranslations('surgery');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [dateFilter, setDateFilter] = useState<dayjs.Dayjs | null>(dayjs('2026-03-18'));
  const [roomFilter, setRoomFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<SurgeryPriority | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<SurgeryStatus | 'all'>('all');

  const todayCases = useMemo(() => {
    const dateStr = dateFilter ? dateFilter.format('YYYY-MM-DD') : '2026-03-18';
    return mockSurgeryCases.filter((c) => c.scheduledDate === dateStr);
  }, [dateFilter]);

  const stats = useMemo(() => {
    const activeCases = todayCases.filter((c) => c.status !== 'cancelled');
    return {
      total: activeCases.length,
      inProgress: activeCases.filter((c) => c.status === 'in_progress').length,
      waiting: activeCases.filter((c) => ['scheduled', 'pre_op'].includes(c.status)).length,
      completed: activeCases.filter((c) => c.status === 'completed').length,
      availableRooms: mockOperatingRooms.filter((r) => r.status === 'available').length,
      cancelled: todayCases.filter((c) => c.status === 'cancelled').length,
    };
  }, [todayCases]);

  const filteredCases = useMemo(() => {
    let results = [...todayCases];

    if (roomFilter !== 'all') {
      results = results.filter((c) => c.operatingRoomId === roomFilter);
    }
    if (priorityFilter !== 'all') {
      results = results.filter((c) => c.priority === priorityFilter);
    }
    if (statusFilter !== 'all') {
      results = results.filter((c) => c.status === statusFilter);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (c) =>
          c.patientName.toLowerCase().includes(q) ||
          c.patientMrn.toLowerCase().includes(q) ||
          c.procedureName.toLowerCase().includes(q) ||
          c.caseNumber.toLowerCase().includes(q),
      );
    }

    return results.sort((a, b) => {
      const priorityOrder: Record<SurgeryPriority, number> = { emergency: 0, urgent: 1, elective: 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return a.scheduledStartTime.localeCompare(b.scheduledStartTime);
    });
  }, [todayCases, roomFilter, priorityFilter, statusFilter, searchText]);

  const surgeonOptions = useMemo(() => {
    const surgeons = new Map<string, string>();
    mockSurgeryCases.forEach((c) => {
      const surgeon = c.team.find((m) => m.role === 'surgeon');
      if (surgeon) surgeons.set(surgeon.id, surgeon.name);
    });
    return Array.from(surgeons.entries()).map(([id, name]) => ({ value: id, label: name }));
  }, []);

  const columns: ColumnsType<SurgeryCase> = [
    {
      title: t('priority.elective').includes('Ch') ? 'Ưu tiên' : 'Priority',
      key: 'priority',
      width: 110,
      render: (_, record) => <SurgeryPriorityTag priority={record.priority} />,
    },
    {
      title: t('case.caseNumber'),
      dataIndex: 'caseNumber',
      key: 'caseNumber',
      width: 140,
      render: (code: string) => <Text strong code>{code}</Text>,
    },
    {
      title: t('case.scheduledTime'),
      key: 'time',
      width: 120,
      render: (_, record) => (
        <Text>
          {record.scheduledStartTime} - {record.scheduledEndTime}
        </Text>
      ),
    },
    {
      title: t('case.patient'),
      key: 'patient',
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text strong>{record.patientName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.patientMrn} | {record.patientAge}t |{' '}
            {record.patientGender === 'male' ? 'Nam' : 'Nu'}
          </Text>
          {record.allergies.length > 0 && (
            <Tag color="red" style={{ fontSize: 11 }}>
              <AlertOutlined /> {record.allergies.join(', ')}
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('case.procedureName'),
      dataIndex: 'procedureName',
      key: 'procedure',
      width: 250,
      render: (name: string, record) => (
        <Space direction="vertical" size={0}>
          <Text strong>{name}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.preOpDiagnosisIcd} — {record.preOpDiagnosis}
          </Text>
        </Space>
      ),
    },
    {
      title: t('case.operatingRoom'),
      dataIndex: 'operatingRoomName',
      key: 'room',
      width: 120,
    },
    {
      title: t('case.surgicalTeam'),
      key: 'team',
      width: 180,
      render: (_, record) => {
        const surgeon = record.team.find((m) => m.role === 'surgeon');
        return (
          <Text style={{ fontSize: 13 }}>
            {surgeon?.name}
          </Text>
        );
      },
    },
    {
      title: tCommon('status'),
      key: 'status',
      width: 130,
      render: (_, record) => <SurgeryStatusTag status={record.status} />,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Tooltip title={t('case.viewDetail')}>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => router.push(`/surgery/${record.id}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('scheduleBoard')}
        breadcrumbs={[
          { title: tMenu('surgery') },
          { title: t('scheduleBoard') },
        ]}
        extra={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={() => window.location.reload()}>
              {tCommon('refresh')}
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => router.push('/surgery/new')}>
              {t('newRequest')}
            </Button>
          </Space>
        }
      />

      {/* Stats Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.totalToday')}
              value={stats.total}
              prefix={<MedicineBoxOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" style={stats.inProgress > 0 ? { borderLeft: '4px solid #16A34A' } : undefined}>
            <Statistic
              title={t('stats.inProgress')}
              value={stats.inProgress}
              prefix={<PlayCircleOutlined />}
              valueStyle={{ color: '#16A34A' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.waiting')}
              value={stats.waiting}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#2563EB' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.completed')}
              value={stats.completed}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#6B7280' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.availableRooms')}
              value={stats.availableRooms}
              prefix={<HomeOutlined />}
              valueStyle={{ color: '#16A34A' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.cancelled')}
              value={stats.cancelled}
              prefix={<AlertOutlined />}
              valueStyle={{ color: '#DC2626' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <DatePicker
            value={dateFilter}
            onChange={setDateFilter}
            format="DD/MM/YYYY"
            allowClear={false}
            style={{ width: 150 }}
          />
          <Input
            placeholder={t('schedule.filterSurgeon') + '/' + t('case.patientName') + '...'}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 260 }}
            allowClear
          />
          <Select
            value={roomFilter}
            onChange={setRoomFilter}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: t('schedule.allRooms') },
              ...mockOperatingRooms.map((r) => ({ value: r.id, label: r.name })),
            ]}
          />
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: t('schedule.allPriorities') },
              { value: 'emergency', label: t('priority.emergency') },
              { value: 'urgent', label: t('priority.urgent') },
              { value: 'elective', label: t('priority.elective') },
            ]}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: t('schedule.allStatuses') },
              { value: 'scheduled', label: t('status.scheduled') },
              { value: 'pre_op', label: t('status.pre_op') },
              { value: 'in_progress', label: t('status.in_progress') },
              { value: 'recovery', label: t('status.recovery') },
              { value: 'completed', label: t('status.completed') },
              { value: 'cancelled', label: t('status.cancelled') },
            ]}
          />
        </Space>
      </Card>

      {/* Table */}
      <Card>
        <Table
          dataSource={filteredCases}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 20, showSizeChanger: true }}
          scroll={{ x: 1400 }}
          size="middle"
          rowClassName={(record) => {
            if (record.priority === 'emergency') return 'surgery-row-emergency';
            if (record.status === 'in_progress') return 'surgery-row-in-progress';
            return '';
          }}
          locale={{ emptyText: t('schedule.noSurgeries') }}
        />
      </Card>

      <style jsx global>{`
        .surgery-row-emergency { background-color: #FEF2F2 !important; border-left: 4px solid #DC2626; }
        .surgery-row-emergency:hover td { background-color: #FEE2E2 !important; }
        .surgery-row-in-progress { background-color: #F0FDF4 !important; border-left: 4px solid #16A34A; }
        .surgery-row-in-progress:hover td { background-color: #DCFCE7 !important; }
      `}</style>
    </div>
  );
}
