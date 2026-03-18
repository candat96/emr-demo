'use client';

import React from 'react';
import {
  Card, Table, Tag, Progress, Space, Typography, Row, Col, Statistic, Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  HomeOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ToolOutlined,
  LoadingOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ORStatusBadge } from '@/components/surgery/ORStatusBadge';
import { mockOperatingRooms, mockSurgeryCases } from '@/mocks/surgeryData';
import type { OperatingRoom, ORStatus } from '@/types/surgery';

const { Text } = Typography;

const orStatusIcons: Record<ORStatus, React.ReactNode> = {
  available: <CheckCircleOutlined style={{ color: '#16A34A' }} />,
  in_use: <LoadingOutlined style={{ color: '#DC2626' }} />,
  cleaning: <LoadingOutlined style={{ color: '#CA8A04' }} />,
  maintenance: <ToolOutlined style={{ color: '#EA580C' }} />,
};

export default function OperatingRoomManagementPage() {
  const t = useTranslations('surgery');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const getCaseName = (caseId: string | null): string => {
    if (!caseId) return '—';
    const c = mockSurgeryCases.find((sc) => sc.id === caseId);
    return c ? `${c.procedureName} (${c.patientName})` : '—';
  };

  const statusCounts = {
    available: mockOperatingRooms.filter((r) => r.status === 'available').length,
    in_use: mockOperatingRooms.filter((r) => r.status === 'in_use').length,
    cleaning: mockOperatingRooms.filter((r) => r.status === 'cleaning').length,
    maintenance: mockOperatingRooms.filter((r) => r.status === 'maintenance').length,
  };

  const columns: ColumnsType<OperatingRoom> = [
    {
      title: t('rooms.name'),
      dataIndex: 'name',
      key: 'name',
      width: 140,
      render: (name: string, record) => (
        <Space>
          {orStatusIcons[record.status]}
          <Text strong>{name}</Text>
        </Space>
      ),
    },
    {
      title: t('rooms.type'),
      dataIndex: 'type',
      key: 'type',
      width: 150,
    },
    {
      title: t('rooms.status'),
      dataIndex: 'status',
      key: 'status',
      width: 160,
      render: (status: ORStatus) => <ORStatusBadge status={status} />,
    },
    {
      title: t('rooms.currentCase'),
      key: 'currentCase',
      width: 280,
      render: (_, record) => {
        if (!record.currentCaseId) {
          return <Text type="secondary">{t('rooms.noCurrentCase')}</Text>;
        }
        return <Text>{getCaseName(record.currentCaseId)}</Text>;
      },
    },
    {
      title: t('rooms.nextCase'),
      key: 'nextCase',
      width: 280,
      render: (_, record) => {
        if (!record.nextCaseId) {
          return <Text type="secondary">{t('rooms.noNextCase')}</Text>;
        }
        return <Text>{getCaseName(record.nextCaseId)}</Text>;
      },
    },
    {
      title: t('rooms.equipment'),
      dataIndex: 'equipment',
      key: 'equipment',
      width: 300,
      render: (equipment: string[]) => (
        <Space wrap size={4}>
          {equipment.map((eq) => (
            <Tag key={eq} style={{ fontSize: 11 }}>{eq}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: t('rooms.utilization'),
      dataIndex: 'utilizationPercent',
      key: 'utilization',
      width: 160,
      render: (percent: number) => (
        <Tooltip title={`${percent}%`}>
          <Progress
            percent={percent}
            size="small"
            strokeColor={percent > 80 ? '#DC2626' : percent > 60 ? '#CA8A04' : '#16A34A'}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('rooms.title')}
        breadcrumbs={[
          { title: tMenu('surgery'), href: '/surgery' },
          { title: t('rooms.title') },
        ]}
      />

      {/* Status summary */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('orStatus.available')}
              value={statusCounts.available}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#16A34A' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small" style={statusCounts.in_use > 0 ? { borderLeft: '4px solid #DC2626' } : undefined}>
            <Statistic
              title={t('orStatus.in_use')}
              value={statusCounts.in_use}
              prefix={<CloseCircleOutlined />}
              valueStyle={{ color: '#DC2626' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('orStatus.cleaning')}
              value={statusCounts.cleaning}
              prefix={<LoadingOutlined />}
              valueStyle={{ color: '#CA8A04' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title={t('orStatus.maintenance')}
              value={statusCounts.maintenance}
              prefix={<ToolOutlined />}
              valueStyle={{ color: '#EA580C' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Room Table */}
      <Card>
        <Table
          dataSource={mockOperatingRooms}
          columns={columns}
          rowKey="id"
          pagination={false}
          scroll={{ x: 1200 }}
          size="middle"
          rowClassName={(record) => {
            if (record.status === 'in_use') return 'or-row-in-use';
            if (record.status === 'maintenance') return 'or-row-maintenance';
            return '';
          }}
        />
      </Card>

      <style jsx global>{`
        .or-row-in-use { background-color: #FEF2F2 !important; }
        .or-row-in-use:hover td { background-color: #FEE2E2 !important; }
        .or-row-maintenance { background-color: #FFF7ED !important; }
        .or-row-maintenance:hover td { background-color: #FFEDD5 !important; }
      `}</style>
    </div>
  );
}
