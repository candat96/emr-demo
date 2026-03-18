'use client';

import React, { useState, useMemo } from 'react';
import {
  Table, Input, Select, Tag, Button, Space, Card, Row, Col, Statistic,
  Tabs, DatePicker, Tooltip, Badge, Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  ExperimentOutlined,
  ClockCircleOutlined,
  WarningOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ReloadOutlined,
  EyeOutlined,
  PrinterOutlined,
  EditOutlined,
  InboxOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { LabOrderStatusTag } from '@/components/laboratory/LabStatusTag';
import { TubeColorBadge } from '@/components/laboratory/TubeColorBadge';
import { mockLabOrders } from '@/mocks/labOrders';
import { formatDateTime } from '@/lib/utils';
import type { LabOrder, LabOrderStatus, LabOrderPriority, LabTestCategory } from '@/types/laboratory';

const { Text } = Typography;

const priorityColors: Record<LabOrderPriority, string> = {
  stat: 'red',
  urgent: 'orange',
  routine: 'blue',
};

export default function LaboratoryWorklistPage() {
  const router = useRouter();
  const t = useTranslations('laboratory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<LabOrderStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<LabOrderPriority | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<LabTestCategory | 'all'>('all');

  // Stats
  const stats = useMemo(() => {
    const today = mockLabOrders.filter((o) => o.status !== 'cancelled');
    return {
      total: today.length,
      pendingCollection: today.filter((o) => o.status === 'ordered').length,
      processing: today.filter((o) => ['collected', 'received', 'processing'].includes(o.status)).length,
      resulted: today.filter((o) => ['resulted', 'verified'].includes(o.status)).length,
      approved: today.filter((o) => o.status === 'approved').length,
      critical: today.filter((o) => o.tests.some((te) => te.results?.some((r) => r.isCritical))).length,
    };
  }, []);

  // Filter
  const filteredOrders = useMemo(() => {
    let results = [...mockLabOrders];

    if (statusFilter !== 'all') {
      results = results.filter((o) => o.status === statusFilter);
    }
    if (priorityFilter !== 'all') {
      results = results.filter((o) => o.priority === priorityFilter);
    }
    if (categoryFilter !== 'all') {
      results = results.filter((o) => o.tests.some((te) => te.category === categoryFilter));
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (o) =>
          o.orderCode.toLowerCase().includes(q) ||
          o.patientName.toLowerCase().includes(q) ||
          o.patientMrn.toLowerCase().includes(q) ||
          o.specimens.some((s) => s.barcode.toLowerCase().includes(q)),
      );
    }

    return results.sort((a, b) => {
      const priorityOrder: Record<LabOrderPriority, number> = { stat: 0, urgent: 1, routine: 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime();
    });
  }, [searchText, statusFilter, priorityFilter, categoryFilter]);

  const hasCriticalValues = (order: LabOrder): boolean =>
    order.tests.some((te) => te.results?.some((r) => r.isCritical));

  const columns: ColumnsType<LabOrder> = [
    {
      title: t('worklist.priority'),
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: LabOrderPriority) => (
        <Tag color={priorityColors[priority]} style={{ fontWeight: 600 }}>
          {t(`priority.${priority}`)}
        </Tag>
      ),
    },
    {
      title: t('worklist.orderCode'),
      dataIndex: 'orderCode',
      key: 'orderCode',
      width: 150,
      render: (code: string, record) => (
        <Space>
          {hasCriticalValues(record) && (
            <Tooltip title={t('worklist.criticalValue')}>
              <WarningOutlined style={{ color: '#DC2626', fontSize: 16 }} />
            </Tooltip>
          )}
          <Text strong code>{code}</Text>
        </Space>
      ),
    },
    {
      title: t('worklist.patient'),
      key: 'patient',
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text strong>{record.patientName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.patientMrn} | {record.patientAge}{t('worklist.ageUnit')} | {record.patientGender === 'male' ? t('worklist.male') : t('worklist.female')}
          </Text>
        </Space>
      ),
    },
    {
      title: t('worklist.tests'),
      key: 'tests',
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          {record.tests.map((te) => (
            <Text key={te.testId} style={{ fontSize: 13 }}>{te.testName}</Text>
          ))}
        </Space>
      ),
    },
    {
      title: t('worklist.doctor'),
      dataIndex: 'orderingDoctorName',
      key: 'doctor',
      width: 150,
    },
    {
      title: t('worklist.specimen'),
      key: 'specimen',
      width: 140,
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          {record.specimens.map((sp) => (
            <TubeColorBadge key={sp.id} tubeType={sp.tubeType} count={sp.tubeCount} />
          ))}
        </Space>
      ),
    },
    {
      title: t('worklist.status'),
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (status: LabOrderStatus) => <LabOrderStatusTag status={status} />,
    },
    {
      title: t('worklist.orderedAt'),
      dataIndex: 'orderedAt',
      key: 'orderedAt',
      width: 140,
      render: (date: string) => <Text type="secondary">{formatDateTime(date)}</Text>,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 120,
      fixed: 'right',
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (record.status === 'resulted' || record.status === 'verified') {
          actions.push(
            <Tooltip key="view" title={t('worklist.viewResult')}>
              <Button size="small" icon={<EyeOutlined />} onClick={() => router.push(`/laboratory/${record.id}`)} />
            </Tooltip>,
          );
        }
        if (['ordered', 'collected', 'received', 'processing'].includes(record.status)) {
          actions.push(
            <Tooltip key="enter" title={t('worklist.enterResult')}>
              <Button size="small" type="primary" icon={<EditOutlined />} onClick={() => router.push(`/laboratory/${record.id}`)} />
            </Tooltip>,
          );
        }
        if (record.status === 'approved') {
          actions.push(
            <Tooltip key="print" title={tCommon('print')}>
              <Button size="small" icon={<PrinterOutlined />} />
            </Tooltip>,
          );
          actions.push(
            <Tooltip key="view2" title={t('worklist.viewResult')}>
              <Button size="small" icon={<EyeOutlined />} onClick={() => router.push(`/laboratory/${record.id}`)} />
            </Tooltip>,
          );
        }
        return <Space>{actions}</Space>;
      },
    },
  ];

  const tabCounts = useMemo(() => ({
    all: mockLabOrders.filter((o) => o.status !== 'cancelled').length,
    ordered: mockLabOrders.filter((o) => o.status === 'ordered').length,
    collected: mockLabOrders.filter((o) => o.status === 'collected').length,
    received: mockLabOrders.filter((o) => o.status === 'received').length,
    processing: mockLabOrders.filter((o) => o.status === 'processing').length,
    resulted: mockLabOrders.filter((o) => o.status === 'resulted').length,
    verified: mockLabOrders.filter((o) => o.status === 'verified').length,
    approved: mockLabOrders.filter((o) => o.status === 'approved').length,
  }), []);

  return (
    <div>
      <PageHeader
        title={t('worklist.title')}
        breadcrumbs={[
          { title: tMenu('laboratory') },
          { title: t('worklist.title') },
        ]}
        extra={
          <Button icon={<ReloadOutlined />} onClick={() => window.location.reload()}>
            {tCommon('refresh')}
          </Button>
        }
      />

      {/* Stats Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.totalToday')}
              value={stats.total}
              prefix={<ExperimentOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.pendingCollection')}
              value={stats.pendingCollection}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#2563EB' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.processing')}
              value={stats.processing}
              prefix={<ExperimentOutlined />}
              valueStyle={{ color: '#EA580C' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.resulted')}
              value={stats.resulted}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#CA8A04' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.approved')}
              value={stats.approved}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#16A34A' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" style={{ borderLeft: stats.critical > 0 ? '4px solid #DC2626' : undefined }}>
            <Statistic
              title={t('stats.criticalValues')}
              value={stats.critical}
              prefix={<AlertOutlined />}
              valueStyle={{ color: '#DC2626' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder={t('worklist.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 280 }}
            allowClear
          />
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: tCommon('all') },
              { value: 'stat', label: t('priority.stat') },
              { value: 'urgent', label: t('priority.urgent') },
              { value: 'routine', label: t('priority.routine') },
            ]}
          />
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: t('worklist.allCategories') },
              { value: 'hematology', label: t('category.hematology') },
              { value: 'biochemistry', label: t('category.biochemistry') },
              { value: 'coagulation', label: t('category.coagulation') },
              { value: 'urinalysis', label: t('category.urinalysis') },
              { value: 'immunology', label: t('category.immunology') },
              { value: 'endocrine', label: t('category.endocrine') },
            ]}
          />
        </Space>
      </Card>

      {/* Tabs + Table */}
      <Card>
        <Tabs
          activeKey={statusFilter}
          onChange={(key) => setStatusFilter(key as LabOrderStatus | 'all')}
          items={[
            { key: 'all', label: <Badge count={tabCounts.all} overflowCount={999} offset={[10, 0]}>{t('worklist.tabAll')}</Badge> },
            { key: 'ordered', label: <Badge count={tabCounts.ordered} overflowCount={999} offset={[10, 0]}>{t('worklist.tabOrdered')}</Badge> },
            { key: 'collected', label: <Badge count={tabCounts.collected} overflowCount={999} offset={[10, 0]}>{t('worklist.tabCollected')}</Badge> },
            { key: 'received', label: <Badge count={tabCounts.received} overflowCount={999} offset={[10, 0]}>{t('worklist.tabReceived')}</Badge> },
            { key: 'processing', label: <Badge count={tabCounts.processing} overflowCount={999} offset={[10, 0]}>{t('worklist.tabProcessing')}</Badge> },
            { key: 'resulted', label: <Badge count={tabCounts.resulted} overflowCount={999} offset={[10, 0]}>{t('worklist.tabResulted')}</Badge> },
            { key: 'verified', label: <Badge count={tabCounts.verified} overflowCount={999} offset={[10, 0]}>{t('worklist.tabVerified')}</Badge> },
            { key: 'approved', label: <Badge count={tabCounts.approved} overflowCount={999} offset={[10, 0]}>{t('worklist.tabApproved')}</Badge> },
          ]}
        />

        <Table
          dataSource={filteredOrders}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 20, showSizeChanger: true }}
          scroll={{ x: 1400 }}
          size="middle"
          rowClassName={(record) => {
            if (record.priority === 'stat') return 'lab-row-stat';
            if (record.priority === 'urgent') return 'lab-row-urgent';
            return '';
          }}
        />
      </Card>

      <style jsx global>{`
        .lab-row-stat { background-color: #FEF2F2 !important; border-left: 4px solid #DC2626; }
        .lab-row-stat:hover td { background-color: #FEE2E2 !important; }
        .lab-row-urgent { background-color: #FFF7ED !important; border-left: 4px solid #EA580C; }
        .lab-row-urgent:hover td { background-color: #FFEDD5 !important; }
        .lab-row-critical { background-color: #FEF2F2 !important; }
        .lab-row-abnormal { background-color: #FFF7ED !important; }
      `}</style>
    </div>
  );
}
