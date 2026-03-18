'use client';

import React from 'react';
import { Row, Col, Card, Progress, Statistic, Table, Tag, Button, Typography, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  DownloadOutlined,
  FilePdfOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { formatDateTime } from '@/lib/utils';
import { mockComplianceCategories, mockComplianceChecklist } from '@/mocks/complianceData';
import type { ComplianceChecklistItem, ComplianceStatus } from '@/types/compliance';

const { Title, Text } = Typography;

const statusColors: Record<ComplianceStatus, string> = {
  compliant: 'green',
  warning: 'gold',
  non_compliant: 'red',
  not_assessed: 'default',
};

const statusIcons: Record<ComplianceStatus, React.ReactNode> = {
  compliant: <CheckCircleOutlined style={{ color: '#16A34A' }} />,
  warning: <ExclamationCircleOutlined style={{ color: '#CA8A04' }} />,
  non_compliant: <CloseCircleOutlined style={{ color: '#DC2626' }} />,
  not_assessed: null,
};

export default function ComplianceReportsPage() {
  const t = useTranslations('compliance');
  const tMenu = useTranslations('menu');
  const tCommon = useTranslations('common');

  const totalItems = mockComplianceChecklist.length;
  const compliantItems = mockComplianceChecklist.filter((i) => i.status === 'compliant').length;
  const warningItems = mockComplianceChecklist.filter((i) => i.status === 'warning').length;
  const nonCompliantItems = mockComplianceChecklist.filter((i) => i.status === 'non_compliant').length;
  const notAssessedItems = mockComplianceChecklist.filter((i) => i.status === 'not_assessed').length;
  const overallScore = totalItems > 0 ? Math.round((compliantItems / totalItems) * 100) : 0;

  const columns: ColumnsType<ComplianceChecklistItem> = [
    {
      title: t('reports.regulation'),
      dataIndex: 'regulation',
      key: 'regulation',
      width: 180,
      filters: [
        { text: 'ND 13/2023/ND-CP', value: 'ND 13/2023/ND-CP' },
        { text: 'TT 46/2018/TT-BYT', value: 'TT 46/2018/TT-BYT' },
      ],
      onFilter: (value, record) => record.regulation === value,
      render: (val: string) => <Tag>{val}</Tag>,
    },
    {
      title: t('reports.requirement'),
      dataIndex: 'requirement',
      key: 'requirement',
    },
    {
      title: t('incidents.status'),
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (val: ComplianceStatus) => (
        <Tag color={statusColors[val]} icon={statusIcons[val]}>
          {t(`complianceStatus.${val}`)}
        </Tag>
      ),
      filters: [
        { text: t('complianceStatus.compliant'), value: 'compliant' },
        { text: t('complianceStatus.warning'), value: 'warning' },
        { text: t('complianceStatus.non_compliant'), value: 'non_compliant' },
        { text: t('complianceStatus.not_assessed'), value: 'not_assessed' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: t('reports.weight'),
      dataIndex: 'weight',
      key: 'weight',
      width: 80,
      render: (val: number) => <Text>{val}/10</Text>,
      sorter: (a, b) => a.weight - b.weight,
    },
    {
      title: t('reports.lastChecked'),
      dataIndex: 'lastChecked',
      key: 'lastChecked',
      width: 160,
      render: (val: string | undefined) => (val ? formatDateTime(val) : '—'),
    },
    {
      title: t('reports.notes'),
      dataIndex: 'notes',
      key: 'notes',
      ellipsis: true,
      render: (val: string | undefined) => val ?? '—',
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('reports.title')}
        breadcrumbs={[
          { title: tMenu('compliance'), href: '/compliance' },
          { title: t('reports.title') },
        ]}
        extra={
          <Space>
            <Button icon={<FilePdfOutlined />}>PDF</Button>
            <Button icon={<DownloadOutlined />} type="primary">
              {t('reports.exportReport')}
            </Button>
          </Space>
        }
      />

      {/* Overall Score */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8} md={6}>
          <Card style={{ textAlign: 'center' }}>
            <Progress
              type="dashboard"
              percent={overallScore}
              size={120}
              strokeColor={overallScore >= 90 ? '#16A34A' : overallScore >= 70 ? '#CA8A04' : '#DC2626'}
              format={(p) => (
                <div>
                  <div style={{ fontSize: 28, fontWeight: 700 }}>{p}%</div>
                  <div style={{ fontSize: 12, color: '#666' }}>{t('reports.overallScore')}</div>
                </div>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} sm={16} md={18}>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title={t('reports.totalItems')}
                  value={totalItems}
                  valueStyle={{ color: '#1677ff' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title={t('reports.compliantItems')}
                  value={compliantItems}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: '#16A34A' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title={t('reports.warningItems')}
                  value={warningItems}
                  prefix={<ExclamationCircleOutlined />}
                  valueStyle={{ color: '#CA8A04' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title={t('reports.nonCompliantItems')}
                  value={nonCompliantItems}
                  prefix={<CloseCircleOutlined />}
                  valueStyle={{ color: '#DC2626' }}
                />
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Category Progress */}
      <Card title={t('reports.byCategory')} style={{ marginBottom: 24 }}>
        <Row gutter={[24, 16]}>
          {mockComplianceCategories.map((cat) => (
            <Col xs={24} md={8} key={cat.id}>
              <div style={{ marginBottom: 8 }}>
                <Text strong>{cat.name}</Text>
                <Text type="secondary" style={{ float: 'right' }}>
                  {cat.compliantItems}/{cat.totalItems}
                </Text>
              </div>
              <Progress
                percent={cat.score}
                strokeColor={cat.score >= 90 ? '#16A34A' : cat.score >= 70 ? '#CA8A04' : '#DC2626'}
                size="small"
              />
              <Text type="secondary" style={{ fontSize: 12 }}>{cat.regulation}</Text>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Full Checklist Table */}
      <Card title={t('dashboard.complianceChecklist')}>
        <Table<ComplianceChecklistItem>
          columns={columns}
          dataSource={mockComplianceChecklist}
          rowKey="id"
          size="middle"
          pagination={false}
        />
      </Card>
    </div>
  );
}
