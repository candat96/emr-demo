'use client';

import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SafetyCertificateOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  LaptopOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/common/PageHeader';
import { SeverityTag } from '@/components/compliance/SeverityTag';
import { BreachCountdownTimer } from '@/components/compliance/BreachCountdownTimer';
import { ComplianceChecklist } from '@/components/compliance/ComplianceChecklist';
import { formatDateTime } from '@/lib/utils';
import {
  mockDashboardKPIs,
  mockSecurityIncidents,
  mockDataBreaches,
  mockComplianceChecklist,
} from '@/mocks/complianceData';
import type { SecurityIncident } from '@/types/compliance';

const { Title, Text } = Typography;

export default function ComplianceDashboardPage() {
  const t = useTranslations('compliance');
  const tMenu = useTranslations('menu');
  const router = useRouter();

  const kpis = mockDashboardKPIs;
  const recentIncidents = mockSecurityIncidents.slice(0, 5);
  const activeBreach = mockDataBreaches.find(
    (b) => b.status !== 'reported' && b.status !== 'resolved'
  );

  const incidentColumns: ColumnsType<SecurityIncident> = [
    {
      title: t('incidents.code'),
      dataIndex: 'code',
      key: 'code',
      width: 100,
      render: (val: string) => <Text strong>{val}</Text>,
    },
    {
      title: t('incidents.detectedAt'),
      dataIndex: 'detectedAt',
      key: 'detectedAt',
      width: 150,
      render: (val: string) => formatDateTime(val),
    },
    {
      title: t('incidents.type'),
      dataIndex: 'type',
      key: 'type',
      width: 160,
      render: (val: string) => t(`incidents.types.${val}`),
    },
    {
      title: t('incidents.severity'),
      dataIndex: 'severity',
      key: 'severity',
      width: 120,
      render: (val: SecurityIncident['severity']) => <SeverityTag severity={val} />,
    },
    {
      title: t('incidents.status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (val: string) => {
        const colors: Record<string, string> = {
          open: 'red',
          investigating: 'orange',
          contained: 'blue',
          resolved: 'green',
          closed: 'default',
        };
        return <Tag color={colors[val] ?? 'default'}>{t(`incidents.statuses.${val}`)}</Tag>;
      },
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('dashboard.title')}
        breadcrumbs={[
          { title: tMenu('compliance'), href: '/compliance' },
          { title: t('dashboard.title') },
        ]}
      />

      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.incidentsThisMonth')}
              value={kpis.incidentsThisMonth}
              prefix={<SafetyCertificateOutlined style={{ color: '#1677ff' }} />}
              suffix={
                <Text
                  style={{
                    fontSize: 12,
                    color: kpis.incidentsTrend < 0 ? '#16A34A' : '#DC2626',
                  }}
                >
                  {kpis.incidentsTrend < 0 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
                  {Math.abs(kpis.incidentsTrend)}%
                </Text>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.phiViolations')}
              value={kpis.phiViolations}
              prefix={<WarningOutlined style={{ color: '#DC2626' }} />}
              valueStyle={{ color: kpis.phiViolations > 0 ? '#DC2626' : undefined }}
              suffix={
                <Text
                  style={{
                    fontSize: 12,
                    color: kpis.phiViolationsTrend < 0 ? '#16A34A' : '#DC2626',
                  }}
                >
                  {kpis.phiViolationsTrend < 0 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
                  {Math.abs(kpis.phiViolationsTrend)}%
                </Text>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.complianceRate')}
              value={kpis.complianceRate}
              suffix="%"
              prefix={<CheckCircleOutlined style={{ color: '#16A34A' }} />}
              valueStyle={{ color: kpis.complianceRate >= 85 ? '#16A34A' : '#CA8A04' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={t('dashboard.activeSessions')}
              value={kpis.activeSessions}
              prefix={<LaptopOutlined style={{ color: '#1677ff' }} />}
            />
          </Card>
        </Col>
      </Row>

      {/* Breach Countdown + Recent Incidents */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {/* Breach Countdown */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span style={{ color: activeBreach ? '#DC2626' : undefined }}>
                <WarningOutlined style={{ marginRight: 8 }} />
                {t('dashboard.breachCountdown')}
              </span>
            }
            style={{
              borderLeft: activeBreach ? '4px solid #DC2626' : undefined,
              height: '100%',
            }}
          >
            {activeBreach ? (
              <div>
                <BreachCountdownTimer deadlineAt={activeBreach.deadlineAt} size="large" />
                <div style={{ marginTop: 16 }}>
                  <div>
                    <Text type="secondary">{t('breaches.code')}: </Text>
                    <Text strong>{activeBreach.code}</Text>
                  </div>
                  <div>
                    <Text type="secondary">{t('breaches.breachType')}: </Text>
                    <Text>{activeBreach.breachType}</Text>
                  </div>
                  <div>
                    <Text type="secondary">{t('dashboard.affectedPatients')}: </Text>
                    <Text strong style={{ color: '#DC2626' }}>
                      {activeBreach.affectedPatients}
                    </Text>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <a onClick={() => router.push('/compliance/breaches')}>
                      {t('dashboard.viewDetails')} →
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <CheckCircleOutlined style={{ fontSize: 48, color: '#16A34A' }} />
                <div style={{ marginTop: 8 }}>
                  <Text type="secondary">{t('dashboard.noActiveBreach')}</Text>
                </div>
              </div>
            )}
          </Card>
        </Col>

        {/* Recent Incidents */}
        <Col xs={24} lg={16}>
          <Card
            title={
              <>
                <SafetyCertificateOutlined style={{ marginRight: 8 }} />
                {t('dashboard.recentIncidents')}
              </>
            }
            extra={
              <a onClick={() => router.push('/compliance/incidents')}>
                {t('dashboard.viewDetails')} →
              </a>
            }
          >
            <Table<SecurityIncident>
              columns={incidentColumns}
              dataSource={recentIncidents}
              rowKey="id"
              size="small"
              pagination={false}
              scroll={{ x: 650 }}
            />
          </Card>
        </Col>
      </Row>

      {/* Compliance Checklist */}
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            title={
              <>
                <CheckCircleOutlined style={{ marginRight: 8 }} />
                {t('dashboard.complianceChecklist')}
              </>
            }
          >
            <ComplianceChecklist items={mockComplianceChecklist} showProgress />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
