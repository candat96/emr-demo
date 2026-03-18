'use client';

import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Typography, Space, Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  ApiOutlined,
  MessageOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ReloadOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/common/PageHeader';
import { EndpointStatusCard } from '@/components/integration/EndpointStatusCard';
import { MessageDirectionTag } from '@/components/integration/MessageDirectionTag';
import { formatDateTime, formatCurrency } from '@/lib/utils';
import {
  mockIntegrationKPIs,
  mockEndpoints,
  mockMessages,
  mockBHXHBatches,
} from '@/mocks/integrationData';
import type { IntegrationMessage } from '@/types/integration';

const { Text } = Typography;

export default function IntegrationDashboardPage() {
  const t = useTranslations('integration');
  const tMenu = useTranslations('menu');
  const router = useRouter();

  const kpis = mockIntegrationKPIs;
  const recentErrors = mockMessages
    .filter((m) => m.status === 'failed')
    .slice(0, 5);

  const errorColumns: ColumnsType<IntegrationMessage> = [
    {
      title: t('messages.time'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 140,
      render: (val: string) => (
        <Text style={{ fontSize: 12 }}>{formatDateTime(val)}</Text>
      ),
    },
    {
      title: t('messages.endpoint'),
      dataIndex: 'endpointName',
      key: 'endpointName',
      width: 160,
    },
    {
      title: t('messages.type'),
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (val: string) => (
        <Tag style={{ fontFamily: 'monospace', fontSize: 11 }}>{val}</Tag>
      ),
    },
    {
      title: t('messages.errorDetail'),
      dataIndex: 'errorMessage',
      key: 'errorMessage',
      ellipsis: true,
      render: (val: string) => (
        <Text type="danger" style={{ fontSize: 12 }}>
          {val ?? '-'}
        </Text>
      ),
    },
    {
      title: t('messages.statusCode'),
      dataIndex: 'statusCode',
      key: 'statusCode',
      width: 80,
      render: (val: number | undefined) =>
        val ? (
          <Text code style={{ color: val >= 400 ? '#DC2626' : undefined }}>
            {val}
          </Text>
        ) : (
          '-'
        ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('dashboard.title')}
        breadcrumbs={[
          { title: tMenu('integration'), href: '/integration' },
          { title: t('dashboard.title') },
        ]}
        extra={
          <Button icon={<ReloadOutlined />}>
            {t('dashboard.refresh')}
          </Button>
        }
      />

      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.activeEndpoints')}
              value={kpis.activeEndpoints}
              prefix={<ApiOutlined style={{ color: '#16A34A' }} />}
              suffix={
                <Text style={{ fontSize: 12, color: '#CA8A04' }}>
                  {kpis.degradedEndpoints > 0 && `${kpis.degradedEndpoints} ${t('dashboard.degraded')}`}
                  {kpis.downEndpoints > 0 && ` / ${kpis.downEndpoints} ${t('dashboard.down')}`}
                </Text>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.todayMessages')}
              value={kpis.todayMessages}
              prefix={<MessageOutlined style={{ color: '#1677ff' }} />}
              suffix={
                <Text
                  style={{
                    fontSize: 12,
                    color: kpis.messageTrend > 0 ? '#16A34A' : '#DC2626',
                  }}
                >
                  {kpis.messageTrend > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                  {Math.abs(kpis.messageTrend)}%
                </Text>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.successRate')}
              value={kpis.successRate}
              suffix="%"
              prefix={<CheckCircleOutlined style={{ color: '#16A34A' }} />}
              valueStyle={{ color: kpis.successRate >= 95 ? '#16A34A' : '#CA8A04' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.dlqCount')}
              value={kpis.dlqCount}
              prefix={<WarningOutlined style={{ color: kpis.dlqCount > 0 ? '#DC2626' : '#6B7280' }} />}
              valueStyle={{ color: kpis.dlqCount > 0 ? '#DC2626' : undefined }}
            />
          </Card>
        </Col>
      </Row>

      {/* Connection Status Grid */}
      <Card
        title={t('dashboard.connectionStatus')}
        style={{ marginBottom: 24 }}
        extra={
          <Button
            type="link"
            onClick={() => router.push('/integration/endpoints')}
          >
            {t('dashboard.viewAll')} <ArrowRightOutlined />
          </Button>
        }
      >
        <Row gutter={[16, 16]}>
          {mockEndpoints.map((ep) => (
            <Col xs={24} sm={12} lg={8} key={ep.id}>
              <EndpointStatusCard
                endpoint={ep}
                onClick={() => router.push('/integration/endpoints')}
              />
            </Col>
          ))}
        </Row>
      </Card>

      {/* Bottom Row: Recent Errors + BHXH Summary */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card
            title={
              <Space>
                <WarningOutlined style={{ color: '#DC2626' }} />
                {t('dashboard.recentErrors')}
              </Space>
            }
            extra={
              <Button
                type="link"
                onClick={() => router.push('/integration/messages')}
              >
                {t('dashboard.viewAll')} <ArrowRightOutlined />
              </Button>
            }
          >
            <Table<IntegrationMessage>
              columns={errorColumns}
              dataSource={recentErrors}
              rowKey="id"
              size="small"
              pagination={false}
              scroll={{ x: 600 }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card
            title={t('dashboard.bhxhSummary')}
            extra={
              <Button
                type="link"
                onClick={() => router.push('/integration/bhxh')}
              >
                {t('dashboard.viewDetails')} <ArrowRightOutlined />
              </Button>
            }
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Text type="secondary">{t('bhxh.claimStatus.draft')}:</Text>
                <Text strong>{kpis.bhxhPending}</Text>
              </div>
              <div className="flex items-center justify-between">
                <Text type="secondary">{t('bhxh.claimStatus.submitted')}:</Text>
                <Text strong style={{ color: '#1677ff' }}>{kpis.bhxhSubmitted}</Text>
              </div>
              <div className="flex items-center justify-between">
                <Text type="secondary">{t('bhxh.claimStatus.accepted')}:</Text>
                <Text strong style={{ color: '#16A34A' }}>{kpis.bhxhAccepted}</Text>
              </div>
              <div className="flex items-center justify-between">
                <Text type="secondary">{t('bhxh.claimStatus.rejected')}:</Text>
                <Text strong style={{ color: '#DC2626' }}>
                  {kpis.bhxhRejected}
                </Text>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
