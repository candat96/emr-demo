'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Select, Card, Row, Col, Statistic, Tag, Button, Space, Tooltip, DatePicker, Typography } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  EyeOutlined,
  MedicineBoxOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  SearchOutlined,
  PlusOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PrescriptionStatusTag } from '@/components/pharmacy/PrescriptionStatusTag';
import { formatDateTime, formatCurrency } from '@/lib/utils';
import { mockPrescriptions } from '@/mocks/prescriptions';
import type { Prescription, PrescriptionStatus } from '@/types/pharmacy';

const { Text } = Typography;

export default function PharmacyPage() {
  const router = useRouter();
  const t = useTranslations('pharmacy');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<PrescriptionStatus | 'all'>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 10 });

  // Stats
  const stats = useMemo(() => {
    const today = mockPrescriptions.filter((rx) => rx.createdAt.startsWith('2026-03-18'));
    return {
      totalToday: today.length,
      pending: today.filter((rx) => rx.status === 'active' || rx.status === 'approved').length,
      dispensed: today.filter((rx) => rx.status === 'completed').length,
      rejected: today.filter((rx) => rx.status === 'rejected').length,
    };
  }, []);

  // Filter logic
  const filtered = useMemo(() => {
    let results = [...mockPrescriptions];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (rx) =>
          rx.code.toLowerCase().includes(q) ||
          rx.patientName.toLowerCase().includes(q) ||
          rx.patientMrn.toLowerCase().includes(q) ||
          rx.doctorName.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      results = results.filter((rx) => rx.status === statusFilter);
    }
    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchText, statusFilter]);

  const typeConfig: Record<string, { color: string }> = {
    normal: { color: 'blue' },
    narcotic: { color: 'red' },
    psychotropic: { color: 'purple' },
  };

  const columns: ColumnsType<Prescription> = [
    {
      title: t('table.prescriptionCode'),
      dataIndex: 'code',
      key: 'code',
      width: 190,
      render: (code: string, record: Prescription) => (
        <Space direction="vertical" size={0}>
          <Text copyable style={{ fontFamily: 'monospace', fontWeight: 600 }}>{code}</Text>
          <Tag color={typeConfig[record.prescriptionType]?.color}>
            {t(`type.${record.prescriptionType}`)}
          </Tag>
        </Space>
      ),
    },
    {
      title: t('table.patient'),
      key: 'patient',
      width: 180,
      render: (_: unknown, record: Prescription) => (
        <div>
          <div style={{ fontWeight: 600 }}>{record.patientName}</div>
          <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.patientMrn}</div>
        </div>
      ),
    },
    {
      title: t('table.doctor'),
      dataIndex: 'doctorName',
      key: 'doctorName',
      width: 160,
      render: (name: string, record: Prescription) => (
        <div>
          <div>{name}</div>
          <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.departmentName}</div>
        </div>
      ),
    },
    {
      title: t('table.date'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 140,
      render: (date: string) => formatDateTime(date),
    },
    {
      title: t('table.itemCount'),
      key: 'itemCount',
      width: 90,
      align: 'center',
      render: (_: unknown, record: Prescription) => (
        <Tag>{record.items.length}</Tag>
      ),
    },
    {
      title: t('table.totalAmount'),
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 130,
      align: 'right',
      render: (amount: number) => formatCurrency(amount),
    },
    {
      title: t('table.status'),
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status: PrescriptionStatus) => <PrescriptionStatusTag status={status} />,
    },
    {
      title: t('table.actions'),
      key: 'actions',
      width: 100,
      align: 'center',
      render: (_: unknown, record: Prescription) => (
        <Tooltip title={t('actions.viewDetail')}>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => router.push(`/pharmacy/${record.id}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('prescriptionList')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('pharmacy') },
        ]}
        onAdd={() => router.push('/pharmacy/prescribe')}
        addLabel={t('prescribe')}
      />

      {/* Stats cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.totalToday')}
              value={stats.totalToday}
              prefix={<FileTextOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.pending')}
              value={stats.pending}
              prefix={<ClockCircleOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.dispensed')}
              value={stats.dispensed}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.rejected')}
              value={stats.rejected}
              prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Input
              prefix={<SearchOutlined />}
              placeholder={t('searchPrescription')}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col>
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 180 }}
              options={[
                { value: 'all', label: t('filters.allStatuses') },
                { value: 'draft', label: t('status.draft') },
                { value: 'active', label: t('status.active') },
                { value: 'approved', label: t('status.approved') },
                { value: 'dispensing', label: t('status.dispensing') },
                { value: 'completed', label: t('status.completed') },
                { value: 'cancelled', label: t('status.cancelled') },
                { value: 'rejected', label: t('status.rejected') },
              ]}
            />
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Card size="small">
        <Table<Prescription>
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          pagination={{
            ...pagination,
            total: filtered.length,
            showSizeChanger: true,
            showTotal: (total, range) => t('table.paginationTotal', { start: range[0], end: range[1], total }),
          }}
          onChange={(p) => setPagination(p)}
          size="middle"
          scroll={{ x: 1200 }}
        />
      </Card>
    </div>
  );
}
