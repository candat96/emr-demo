'use client';

import React from 'react';
import { Row, Col, Card, Statistic, Table, Typography, Tag } from 'antd';
import {
  TeamOutlined,
  CalendarOutlined,
  ExperimentOutlined,
  DollarOutlined,
  ArrowUpOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '@/components/common/PageHeader';

const { Text } = Typography;

interface RecentPatient {
  key: string;
  mrn: string;
  fullName: string;
  department: string;
  status: string;
  time: string;
}

const recentPatientsData: RecentPatient[] = [
  {
    key: '1',
    mrn: 'BN-2026-0001',
    fullName: 'Nguyen Van A',
    department: 'Noi tong hop',
    status: 'Dang kham',
    time: '08:30',
  },
  {
    key: '2',
    mrn: 'BN-2026-0002',
    fullName: 'Tran Thi B',
    department: 'San phu khoa',
    status: 'Cho kham',
    time: '09:00',
  },
  {
    key: '3',
    mrn: 'BN-2026-0003',
    fullName: 'Le Van C',
    department: 'Ngoai khoa',
    status: 'Hoan thanh',
    time: '09:15',
  },
  {
    key: '4',
    mrn: 'BN-2026-0004',
    fullName: 'Pham Thi D',
    department: 'Nhi khoa',
    status: 'Dang kham',
    time: '09:30',
  },
  {
    key: '5',
    mrn: 'BN-2026-0005',
    fullName: 'Hoang Van E',
    department: 'Tim mach',
    status: 'Cho kham',
    time: '09:45',
  },
];

const statusColorMap: Record<string, string> = {
  'Dang kham': 'processing',
  'Cho kham': 'warning',
  'Hoan thanh': 'success',
};

export default function DashboardPage() {
  const t = useTranslations('dashboard');

  const columns: ColumnsType<RecentPatient> = [
    {
      title: 'Ma BN',
      dataIndex: 'mrn',
      key: 'mrn',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Ho ten',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Khoa',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: 'Trang thai',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={statusColorMap[status] ?? 'default'}>{status}</Tag>
      ),
    },
    {
      title: 'Gio',
      dataIndex: 'time',
      key: 'time',
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[{ title: t('title') }]}
      />

      {/* Statistics cards */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('totalPatients')}
              value={1284}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('todayAppointments')}
              value={42}
              prefix={<CalendarOutlined />}
              valueStyle={{ color: '#52c41a' }}
              suffix={
                <span className="text-sm text-green-500">
                  <ArrowUpOutlined /> 12%
                </span>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('pendingLabResults')}
              value={18}
              prefix={<ExperimentOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('revenue')}
              value={156800000}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#52c41a' }}
              formatter={(value) =>
                new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND',
                  maximumFractionDigits: 0,
                }).format(value as number)
              }
            />
          </Card>
        </Col>
      </Row>

      {/* Recent patients table */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title={t('recentPatients')} className="h-full">
            <Table
              columns={columns}
              dataSource={recentPatientsData}
              pagination={false}
              size="middle"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title={t('upcomingAppointments')} className="h-full">
            <div className="space-y-3">
              {[
                { time: '10:00', patient: 'Nguyen Van F', type: 'Tai kham' },
                { time: '10:30', patient: 'Tran Thi G', type: 'Kham moi' },
                { time: '11:00', patient: 'Le Van H', type: 'Xet nghiem' },
                { time: '14:00', patient: 'Pham Thi I', type: 'Tai kham' },
                { time: '14:30', patient: 'Hoang Van K', type: 'Kham moi' },
              ].map((apt, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-md border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <Text strong>{apt.patient}</Text>
                    <br />
                    <Text type="secondary" className="text-xs">
                      {apt.type}
                    </Text>
                  </div>
                  <Tag color="blue">{apt.time}</Tag>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
