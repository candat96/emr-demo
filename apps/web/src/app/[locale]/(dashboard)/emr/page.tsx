'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Tag, Button, Space, Select, Card, Row, Col, Statistic, DatePicker, Tooltip, Typography } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  PlusOutlined,
  SearchOutlined,
  FileTextOutlined,
  SyncOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  EditOutlined,
  EyeOutlined,
  MedicineBoxOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { EncounterStatusTag } from '@/components/emr/EncounterStatusTag';
import { formatDate, formatDateTime, calculateAge } from '@/lib/utils';
import { mockEncounters, getEncounterStats } from '@/mocks/encounters';
import { allRichEncounters } from '@/mocks/encounterRich';
import { mockDoctors, mockDepartments } from '@/mocks/doctors';
import type { Encounter, EncounterStatus, EncounterType } from '@/types/emr';

const encounterTypeColors: Record<EncounterType, string> = {
  outpatient: 'blue',
  inpatient: 'purple',
  emergency: 'red',
};

export default function EMRListPage() {
  const router = useRouter();
  const t = useTranslations('emr');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<EncounterStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<EncounterType | 'all'>('all');
  const [doctorFilter, setDoctorFilter] = useState<string>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 10 });

  const stats = getEncounterStats();

  // Filter encounters
  const filteredEncounters = useMemo(() => {
    // Prepend rich encounters (full demo data, all statuses) to the list
    const richIds = new Set(allRichEncounters.map((e) => e.id));
    let result = [...allRichEncounters, ...mockEncounters.filter((e) => !richIds.has(e.id))];
    if (searchText) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (e) =>
          e.patientName.toLowerCase().includes(q) ||
          e.patientMrn.toLowerCase().includes(q) ||
          e.encounterId.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') result = result.filter((e) => e.status === statusFilter);
    if (typeFilter !== 'all') result = result.filter((e) => e.encounterType === typeFilter);
    if (doctorFilter !== 'all') result = result.filter((e) => e.doctorId === doctorFilter);
    if (deptFilter !== 'all') result = result.filter((e) => e.departmentId === deptFilter);
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchText, statusFilter, typeFilter, doctorFilter, deptFilter]);

  const columns: ColumnsType<Encounter> = [
    {
      title: t('table.encounterId'),
      dataIndex: 'encounterId',
      key: 'encounterId',
      width: 170,
      render: (id: string, record: Encounter) => (
        <div>
          <Typography.Text code style={{ fontSize: 12 }}>{id}</Typography.Text>
          <div>
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>
              {formatDateTime(record.startTime)}
            </Typography.Text>
          </div>
        </div>
      ),
    },
    {
      title: t('table.patient'),
      key: 'patient',
      width: 200,
      render: (_: unknown, record: Encounter) => (
        <div>
          <Typography.Text strong>{record.patientName}</Typography.Text>
          <div>
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>
              {record.patientMrn} | {record.patientGender === 'male' ? tCommon('male') : tCommon('female')}, {calculateAge(record.patientDob)} {t('vitals.unit.bpm').split('/')[0]}
            </Typography.Text>
          </div>
        </div>
      ),
    },
    {
      title: t('table.encounterType'),
      dataIndex: 'encounterType',
      key: 'encounterType',
      width: 100,
      render: (type: EncounterType) => (
        <Tag color={encounterTypeColors[type]}>{t(`encounterType.${type}`)}</Tag>
      ),
    },
    {
      title: t('table.doctor'),
      dataIndex: 'doctorName',
      key: 'doctorName',
      width: 160,
    },
    {
      title: t('table.department'),
      dataIndex: 'departmentName',
      key: 'departmentName',
      width: 130,
    },
    {
      title: t('table.status'),
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status: EncounterStatus) => <EncounterStatusTag status={status} />,
    },
    {
      title: t('table.primaryDiagnosis'),
      key: 'primaryDiagnosis',
      width: 200,
      render: (_: unknown, record: Encounter) =>
        record.primaryDiagnosis ? (
          <div>
            <Tag color="blue" style={{ fontSize: 10 }}>{record.primaryDiagnosis.icdCode}</Tag>
            <Typography.Text style={{ fontSize: 12 }}>{record.primaryDiagnosis.nameVi}</Typography.Text>
          </div>
        ) : (
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>—</Typography.Text>
        ),
    },
    {
      title: t('table.soapStatus'),
      key: 'soapStatus',
      width: 80,
      render: (_: unknown, record: Encounter) => {
        if (!record.soapNote) return <Tag>—</Tag>;
        const colors: Record<string, string> = { draft: 'gold', final: 'green', amended: 'orange', locked: 'default' };
        return <Tag color={colors[record.soapNote.status]}>{t(`soapStatus.${record.soapNote.status}`)}</Tag>;
      },
    },
    {
      title: t('table.actions'),
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_: unknown, record: Encounter) => (
        <Button
          type="primary"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => router.push(`/emr/${record.id}`)}
        >
          {t('openEncounter')}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title={t('encounterList')} breadcrumbs={[{ title: tMenu('dashboard'), href: '/' }, { title: tMenu('emr') }]} />

      {/* Stats Cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.totalToday')}
              value={stats.total}
              prefix={<FileTextOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.inProgress')}
              value={stats.inProgress}
              prefix={<SyncOutlined style={{ color: '#fa8c16' }} />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.waitingSign')}
              value={stats.waitingSign}
              prefix={<EditOutlined style={{ color: '#722ed1' }} />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card size="small">
            <Statistic
              title={t('stats.completedToday')}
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
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 160 }}
              options={[
                { value: 'all', label: t('filters.allStatuses') },
                { value: 'draft', label: t('status.draft') },
                { value: 'in_progress', label: t('status.in_progress') },
                { value: 'completed', label: t('status.completed') },
                { value: 'signed', label: t('status.signed') },
                { value: 'amended', label: t('status.amended') },
              ]}
            />
            <Select
              value={typeFilter}
              onChange={setTypeFilter}
              style={{ width: 140 }}
              options={[
                { value: 'all', label: t('filters.allTypes') },
                { value: 'outpatient', label: t('encounterType.outpatient') },
                { value: 'inpatient', label: t('encounterType.inpatient') },
                { value: 'emergency', label: t('encounterType.emergency') },
              ]}
            />
            <Select
              value={doctorFilter}
              onChange={setDoctorFilter}
              style={{ width: 200 }}
              options={[
                { value: 'all', label: t('filters.allDoctors') },
                ...mockDoctors.map((d) => ({ value: d.id, label: d.fullName })),
              ]}
            />
            <Select
              value={deptFilter}
              onChange={setDeptFilter}
              style={{ width: 180 }}
              options={[
                { value: 'all', label: t('filters.allDepartments') },
                ...mockDepartments.map((d) => ({ value: d.id, label: d.name })),
              ]}
            />
            <Button
              onClick={() => {
                setSearchText('');
                setStatusFilter('all');
                setTypeFilter('all');
                setDoctorFilter('all');
                setDeptFilter('all');
              }}
            >
              {t('filters.clearFilters')}
            </Button>
          </Space>
        </Space>
      </Card>

      {/* Action Button */}
      <div style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => router.push('/emr/new')}
        >
          {t('newEncounter')}
        </Button>
      </div>

      {/* Table */}
      <Table<Encounter>
        columns={columns}
        dataSource={filteredEncounters}
        rowKey="id"
        pagination={{
          ...pagination,
          total: filteredEncounters.length,
          showSizeChanger: true,
          showTotal: (total, range) => t('table.paginationTotal', { start: range[0], end: range[1], total }),
        }}
        onChange={(pag) => setPagination(pag)}
        scroll={{ x: 1400 }}
        size="middle"
        onRow={(record) => ({
          onClick: () => router.push(`/emr/${record.id}`),
          style: {
            cursor: 'pointer',
            borderLeft: record.status === 'in_progress'
              ? '3px solid #1677ff'
              : record.encounterType === 'emergency'
                ? '3px solid #ff4d4f'
                : undefined,
          },
        })}
      />
    </div>
  );
}

