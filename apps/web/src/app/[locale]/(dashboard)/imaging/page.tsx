'use client';

import React, { useState, useMemo } from 'react';
import {
  Table, Input, Select, Tag, Button, Space, Card, Row, Col, Statistic,
  Tabs, Tooltip, Badge, Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  PictureOutlined,
  ClockCircleOutlined,
  CameraOutlined,
  FileSearchOutlined,
  CheckCircleOutlined,
  AlertOutlined,
  ReloadOutlined,
  EyeOutlined,
  EditOutlined,
  PlusOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ModalityBadge } from '@/components/imaging/ModalityBadge';
import { ImagingStatusTag } from '@/components/imaging/ImagingStatusTag';
import { mockImagingOrders } from '@/mocks/imagingOrders';
import { formatDateTime } from '@/lib/utils';
import type { ImagingOrder, ImagingOrderStatus, ImagingPriority, Modality } from '@/types/imaging';

const { Text } = Typography;

const priorityColors: Record<ImagingPriority, string> = {
  stat: 'red',
  urgent: 'orange',
  routine: 'blue',
};

export default function ImagingWorklistPage() {
  const router = useRouter();
  const t = useTranslations('imaging');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<ImagingOrderStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<ImagingPriority | 'all'>('all');
  const [modalityFilter, setModalityFilter] = useState<Modality | 'all'>('all');

  // Stats
  const stats = useMemo(() => {
    const active = mockImagingOrders.filter((o) => o.status !== 'cancelled');
    return {
      total: active.length,
      ordered: active.filter((o) => ['ordered', 'scheduled'].includes(o.status)).length,
      inProgress: active.filter((o) => o.status === 'in_progress').length,
      awaitingReport: active.filter((o) => o.status === 'completed').length,
      reported: active.filter((o) => ['reported', 'verified'].includes(o.status)).length,
      critical: active.filter((o) => o.criticalFindings && o.criticalFindings.length > 0).length,
    };
  }, []);

  // Filter
  const filteredOrders = useMemo(() => {
    let results = [...mockImagingOrders];

    if (statusFilter !== 'all') {
      results = results.filter((o) => o.status === statusFilter);
    }
    if (priorityFilter !== 'all') {
      results = results.filter((o) => o.priority === priorityFilter);
    }
    if (modalityFilter !== 'all') {
      results = results.filter((o) => o.modality === modalityFilter);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (o) =>
          o.orderCode.toLowerCase().includes(q) ||
          o.patientName.toLowerCase().includes(q) ||
          o.patientMrn.toLowerCase().includes(q) ||
          o.examName.toLowerCase().includes(q),
      );
    }

    return results.sort((a, b) => {
      const priorityOrder: Record<ImagingPriority, number> = { stat: 0, urgent: 1, routine: 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime();
    });
  }, [searchText, statusFilter, priorityFilter, modalityFilter]);

  const hasCritical = (order: ImagingOrder): boolean =>
    (order.criticalFindings?.length ?? 0) > 0;

  const columns: ColumnsType<ImagingOrder> = [
    {
      title: t('worklist.priority'),
      dataIndex: 'priority',
      key: 'priority',
      width: 90,
      render: (priority: ImagingPriority) => (
        <Tag color={priorityColors[priority]} style={{ fontWeight: 600 }}>
          {t(`priority.${priority}`)}
        </Tag>
      ),
    },
    {
      title: t('worklist.orderCode'),
      dataIndex: 'orderCode',
      key: 'orderCode',
      width: 160,
      render: (code: string, record) => (
        <Space>
          {hasCritical(record) && (
            <Tooltip title={t('worklist.hasCriticalFinding')}>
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
      title: t('worklist.exam'),
      key: 'exam',
      width: 240,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Space>
            <ModalityBadge modality={record.modality} />
            {record.hasContrast && (
              <Tag color="orange" style={{ fontSize: 11 }}>{t('worklist.contrast')}</Tag>
            )}
          </Space>
          <Text style={{ fontSize: 13 }}>{record.examName}</Text>
        </Space>
      ),
    },
    {
      title: t('worklist.orderingDoctor'),
      dataIndex: 'orderingDoctorName',
      key: 'doctor',
      width: 160,
    },
    {
      title: t('worklist.orderedAt'),
      dataIndex: 'orderedAt',
      key: 'orderedAt',
      width: 140,
      render: (date: string) => <Text type="secondary">{formatDateTime(date)}</Text>,
    },
    {
      title: t('worklist.status'),
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (status: ImagingOrderStatus) => <ImagingStatusTag status={status} />,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (['reported', 'verified'].includes(record.status)) {
          actions.push(
            <Tooltip key="view" title={t('worklist.viewResult')}>
              <Button size="small" icon={<EyeOutlined />} onClick={() => router.push(`/imaging/${record.id}`)} />
            </Tooltip>,
          );
        }
        if (['ordered', 'scheduled', 'in_progress', 'completed'].includes(record.status)) {
          actions.push(
            <Tooltip key="detail" title={t('worklist.viewDetail')}>
              <Button size="small" type="primary" icon={<EditOutlined />} onClick={() => router.push(`/imaging/${record.id}`)} />
            </Tooltip>,
          );
        }
        return <Space>{actions}</Space>;
      },
    },
  ];

  const tabCounts = useMemo(() => ({
    all: mockImagingOrders.filter((o) => o.status !== 'cancelled').length,
    ordered: mockImagingOrders.filter((o) => o.status === 'ordered').length,
    scheduled: mockImagingOrders.filter((o) => o.status === 'scheduled').length,
    in_progress: mockImagingOrders.filter((o) => o.status === 'in_progress').length,
    completed: mockImagingOrders.filter((o) => o.status === 'completed').length,
    reported: mockImagingOrders.filter((o) => o.status === 'reported').length,
    verified: mockImagingOrders.filter((o) => o.status === 'verified').length,
  }), []);

  return (
    <div>
      <PageHeader
        title={t('worklist.title')}
        breadcrumbs={[
          { title: tMenu('imaging') },
          { title: t('worklist.title') },
        ]}
        extra={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={() => window.location.reload()}>
              {tCommon('refresh')}
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => router.push('/imaging/new')}>
              {t('worklist.newOrder')}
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
              prefix={<PictureOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.awaitingExam')}
              value={stats.ordered}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#2563EB' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.inProgress')}
              value={stats.inProgress}
              prefix={<CameraOutlined />}
              valueStyle={{ color: '#CA8A04' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.awaitingReport')}
              value={stats.awaitingReport}
              prefix={<FileSearchOutlined />}
              valueStyle={{ color: '#0891B2' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('stats.reported')}
              value={stats.reported}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#16A34A' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" style={{ borderLeft: stats.critical > 0 ? '4px solid #DC2626' : undefined }}>
            <Statistic
              title={t('stats.criticalFindings')}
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
            value={modalityFilter}
            onChange={setModalityFilter}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: tCommon('all') },
              { value: 'xray', label: 'X-quang' },
              { value: 'ct', label: 'CT' },
              { value: 'mri', label: 'MRI' },
              { value: 'ultrasound', label: t('modality.ultrasound') },
              { value: 'mammography', label: t('modality.mammography') },
              { value: 'pet_ct', label: 'PET-CT' },
              { value: 'fluoroscopy', label: t('modality.fluoroscopy') },
              { value: 'angiography', label: t('modality.angiography') },
            ]}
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
        </Space>
      </Card>

      {/* Tabs + Table */}
      <Card>
        <Tabs
          activeKey={statusFilter}
          onChange={(key) => setStatusFilter(key as ImagingOrderStatus | 'all')}
          items={[
            { key: 'all', label: <Badge count={tabCounts.all} overflowCount={999} offset={[10, 0]}>{t('worklist.tabAll')}</Badge> },
            { key: 'ordered', label: <Badge count={tabCounts.ordered} overflowCount={999} offset={[10, 0]}>{t('worklist.tabOrdered')}</Badge> },
            { key: 'scheduled', label: <Badge count={tabCounts.scheduled} overflowCount={999} offset={[10, 0]}>{t('worklist.tabScheduled')}</Badge> },
            { key: 'in_progress', label: <Badge count={tabCounts.in_progress} overflowCount={999} offset={[10, 0]}>{t('worklist.tabInProgress')}</Badge> },
            { key: 'completed', label: <Badge count={tabCounts.completed} overflowCount={999} offset={[10, 0]}>{t('worklist.tabCompleted')}</Badge> },
            { key: 'reported', label: <Badge count={tabCounts.reported} overflowCount={999} offset={[10, 0]}>{t('worklist.tabReported')}</Badge> },
            { key: 'verified', label: <Badge count={tabCounts.verified} overflowCount={999} offset={[10, 0]}>{t('worklist.tabVerified')}</Badge> },
          ]}
        />

        <Table
          dataSource={filteredOrders}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 20, showSizeChanger: true }}
          scroll={{ x: 1400 }}
          size="middle"
          onRow={(record) => ({
            onClick: () => router.push(`/imaging/${record.id}`),
            style: { cursor: 'pointer' },
          })}
          rowClassName={(record) => {
            if (record.priority === 'stat') return 'imaging-row-stat';
            if (record.priority === 'urgent') return 'imaging-row-urgent';
            if (hasCritical(record)) return 'imaging-row-critical';
            return '';
          }}
        />
      </Card>

      <style jsx global>{`
        .imaging-row-stat { background-color: #FEF2F2 !important; border-left: 4px solid #DC2626; }
        .imaging-row-stat:hover td { background-color: #FEE2E2 !important; }
        .imaging-row-urgent { background-color: #FFF7ED !important; border-left: 4px solid #EA580C; }
        .imaging-row-urgent:hover td { background-color: #FFEDD5 !important; }
        .imaging-row-critical { background-color: #FEF2F2 !important; }
      `}</style>
    </div>
  );
}
