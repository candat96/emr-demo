'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Tag, Button, Space, Select, Card, Row, Col, Statistic, Typography } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  SearchOutlined,
  ExperimentOutlined,
  PictureOutlined,
  ToolOutlined,
  MedicineBoxOutlined,
  FilterOutlined,
  ReloadOutlined,
  EyeOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { formatDateTime } from '@/lib/utils';
import { mockEncounters } from '@/mocks/encounters';
import { allRichEncounters } from '@/mocks/encounterRich';
import type { MedicalOrder, MedicalOrderType, MedicalOrderStatus } from '@/types/emr';

interface OrderWithPatient extends MedicalOrder {
  patientName: string;
  patientMrn: string;
}

const typeIconMap: Record<MedicalOrderType, { icon: React.ReactNode; color: string }> = {
  medication: { icon: <MedicineBoxOutlined />, color: 'green' },
  lab_test: { icon: <ExperimentOutlined />, color: 'blue' },
  imaging: { icon: <PictureOutlined />, color: 'purple' },
  procedure: { icon: <ToolOutlined />, color: 'orange' },
};

const statusColors: Record<MedicalOrderStatus, string> = {
  draft: 'default',
  ordered: 'processing',
  in_progress: 'warning',
  completed: 'success',
  cancelled: 'error',
};

const priorityColors: Record<string, string> = {
  routine: 'default',
  urgent: 'orange',
  stat: 'red',
};

export default function MedicalOrdersPage() {
  const router = useRouter();
  const t = useTranslations('emr');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<MedicalOrderType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<MedicalOrderStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 10 });

  // Extract all medical orders from encounters with patient info
  const allOrders: OrderWithPatient[] = useMemo(() => {
    const richIds = new Set(allRichEncounters.map((e) => e.id));
    const combinedEncounters = [
      ...allRichEncounters,
      ...mockEncounters.filter((e) => !richIds.has(e.id)),
    ];

    const orders: OrderWithPatient[] = [];
    for (const encounter of combinedEncounters) {
      if (encounter.medicalOrders && encounter.medicalOrders.length > 0) {
        for (const order of encounter.medicalOrders) {
          orders.push({
            ...order,
            patientName: encounter.patientName,
            patientMrn: encounter.patientMrn,
          });
        }
      }
    }
    return orders.sort((a, b) => new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime());
  }, []);

  // Stats
  const stats = useMemo(() => {
    return {
      total: allOrders.length,
      pending: allOrders.filter((o) => o.status === 'ordered').length,
      inProgress: allOrders.filter((o) => o.status === 'in_progress').length,
      completed: allOrders.filter((o) => o.status === 'completed').length,
    };
  }, [allOrders]);

  // Filtered orders
  const filteredOrders = useMemo(() => {
    let result = [...allOrders];

    if (searchText) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.patientName.toLowerCase().includes(q) ||
          o.patientMrn.toLowerCase().includes(q) ||
          o.id.toLowerCase().includes(q) ||
          o.orderedBy.toLowerCase().includes(q)
      );
    }

    if (typeFilter !== 'all') {
      result = result.filter((o) => o.type === typeFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter((o) => o.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      result = result.filter((o) => o.priority === priorityFilter);
    }

    return result;
  }, [allOrders, searchText, typeFilter, statusFilter, priorityFilter]);

  const getTypeLabel = (type: MedicalOrderType): string => {
    const labels: Record<MedicalOrderType, string> = {
      medication: t('orders.medication'),
      lab_test: t('orders.labTest'),
      imaging: t('orders.imaging'),
      procedure: t('orders.procedure'),
    };
    return labels[type];
  };

  const getStatusLabel = (status: MedicalOrderStatus): string => {
    const labels: Record<MedicalOrderStatus, string> = {
      draft: t('orders.orderStatus.draft'),
      ordered: t('orders.orderStatus.ordered'),
      in_progress: t('orders.orderStatus.in_progress'),
      completed: t('orders.orderStatus.completed'),
      cancelled: t('orders.orderStatus.cancelled'),
    };
    return labels[status];
  };

  const getPriorityLabel = (priority: string): string => {
    const labels: Record<string, string> = {
      routine: t('orders.priority.routine'),
      urgent: t('orders.priority.urgent'),
      stat: t('orders.priority.stat'),
    };
    return labels[priority] || priority;
  };

  const columns: ColumnsType<OrderWithPatient> = [
    {
      title: 'Order ID',
      dataIndex: 'id',
      key: 'id',
      width: 130,
      render: (id: string) => (
        <Typography.Text code style={{ fontSize: 12 }}>
          {id.length > 12 ? `${id.substring(0, 12)}...` : id}
        </Typography.Text>
      ),
    },
    {
      title: t('table.patient'),
      key: 'patient',
      width: 180,
      render: (_: unknown, record: OrderWithPatient) => (
        <div>
          <Typography.Text strong>{record.patientName}</Typography.Text>
          <div>
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>
              {record.patientMrn}
            </Typography.Text>
          </div>
        </div>
      ),
    },
    {
      title: t('orders.title'),
      dataIndex: 'name',
      key: 'name',
      width: 250,
      render: (name: string, record: OrderWithPatient) => {
        const typeConfig = typeIconMap[record.type];
        return (
          <Space>
            <span style={{ color: typeConfig.color }}>{typeConfig.icon}</span>
            <Typography.Text>{name}</Typography.Text>
          </Space>
        );
      },
    },
    {
      title: t('table.encounterType'),
      dataIndex: 'type',
      key: 'type',
      width: 130,
      render: (type: MedicalOrderType) => {
        const typeConfig = typeIconMap[type];
        return <Tag color={typeConfig.color}>{getTypeLabel(type)}</Tag>;
      },
    },
    {
      title: t('orders.priority.routine').split(' ')[0] === t('orders.priority.routine') ? 'Priority' : 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: string) => (
        <Tag color={priorityColors[priority]}>{getPriorityLabel(priority)}</Tag>
      ),
    },
    {
      title: t('table.status'),
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status: MedicalOrderStatus) => (
        <Tag color={statusColors[status]}>{getStatusLabel(status)}</Tag>
      ),
    },
    {
      title: t('table.doctor'),
      dataIndex: 'orderedBy',
      key: 'orderedBy',
      width: 160,
    },
    {
      title: 'Ordered At',
      dataIndex: 'orderedAt',
      key: 'orderedAt',
      width: 150,
      render: (date: string) => (
        <Typography.Text style={{ fontSize: 12 }}>{formatDateTime(date)}</Typography.Text>
      ),
    },
    {
      title: t('table.actions'),
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_: unknown, record: OrderWithPatient) => (
        <Button
          type="primary"
          size="small"
          icon={<EyeOutlined />}
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/emr/${record.encounterId}`);
          }}
        >
          {t('openEncounter')}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('orders.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('emr'), href: '/emr' },
          { title: t('orders.title') },
        ]}
      />

      {/* Stats Cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('orders.title')}
              value={stats.total}
              prefix={<FilterOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('orders.orderStatus.ordered')}
              value={stats.pending}
              prefix={<ClockCircleOutlined style={{ color: '#1677ff' }} />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('orders.orderStatus.in_progress')}
              value={stats.inProgress}
              prefix={<SyncOutlined style={{ color: '#fa8c16' }} />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('orders.orderStatus.completed')}
              value={stats.completed}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Search & Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }} size={12}>
          <Input
            prefix={<SearchOutlined />}
            placeholder={t('searchPlaceholder')}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            style={{ maxWidth: 500 }}
          />
          <Space wrap>
            <Select
              value={typeFilter}
              onChange={setTypeFilter}
              style={{ width: 160 }}
              options={[
                { value: 'all', label: t('filters.allTypes') },
                { value: 'medication', label: t('orders.medication') },
                { value: 'lab_test', label: t('orders.labTest') },
                { value: 'imaging', label: t('orders.imaging') },
                { value: 'procedure', label: t('orders.procedure') },
              ]}
            />
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 160 }}
              options={[
                { value: 'all', label: t('filters.allStatuses') },
                { value: 'draft', label: t('orders.orderStatus.draft') },
                { value: 'ordered', label: t('orders.orderStatus.ordered') },
                { value: 'in_progress', label: t('orders.orderStatus.in_progress') },
                { value: 'completed', label: t('orders.orderStatus.completed') },
                { value: 'cancelled', label: t('orders.orderStatus.cancelled') },
              ]}
            />
            <Select
              value={priorityFilter}
              onChange={setPriorityFilter}
              style={{ width: 140 }}
              options={[
                { value: 'all', label: tCommon('all') },
                { value: 'routine', label: t('orders.priority.routine') },
                { value: 'urgent', label: t('orders.priority.urgent') },
                { value: 'stat', label: t('orders.priority.stat') },
              ]}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setSearchText('');
                setTypeFilter('all');
                setStatusFilter('all');
                setPriorityFilter('all');
              }}
            >
              {t('filters.clearFilters')}
            </Button>
          </Space>
        </Space>
      </Card>

      {/* Table */}
      <Table<OrderWithPatient>
        columns={columns}
        dataSource={filteredOrders}
        rowKey="id"
        pagination={{
          ...pagination,
          total: filteredOrders.length,
          showSizeChanger: true,
          showTotal: (total, range) => t('table.paginationTotal', { start: range[0], end: range[1], total }),
        }}
        onChange={(pag) => setPagination(pag)}
        scroll={{ x: 1400 }}
        size="middle"
        onRow={(record) => ({
          onClick: () => router.push(`/emr/${record.encounterId}`),
          style: {
            cursor: 'pointer',
            borderLeft:
              record.priority === 'stat'
                ? '3px solid #ff4d4f'
                : record.priority === 'urgent'
                  ? '3px solid #fa8c16'
                  : undefined,
          },
        })}
      />
    </div>
  );
}
