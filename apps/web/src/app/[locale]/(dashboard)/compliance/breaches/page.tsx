'use client';

import React, { useState } from 'react';
import {
  Card, Table, Tag, Button, Drawer, Descriptions, Steps, Typography, Alert, Space,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { WarningOutlined, EyeOutlined, FileTextOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { BreachCountdownTimer } from '@/components/compliance/BreachCountdownTimer';
import { formatDateTime } from '@/lib/utils';
import { mockDataBreaches } from '@/mocks/complianceData';
import type { DataBreach, BreachStatus, BreachWorkflowStep } from '@/types/compliance';

const { Text, Paragraph } = Typography;

const WORKFLOW_ORDER: BreachWorkflowStep[] = [
  'detection', 'assessment', 'containment', 'internal_notification',
  'authority_notification', 'patient_notification', 'remediation', 'closure',
];

function getStepStatus(step: DataBreach['workflowSteps'][number], currentStep: BreachWorkflowStep) {
  const currentIdx = WORKFLOW_ORDER.indexOf(currentStep);
  const stepIdx = WORKFLOW_ORDER.indexOf(step.step);

  if (step.completedAt) return 'finish' as const;
  if (stepIdx === currentIdx) return 'process' as const;
  return 'wait' as const;
}

export default function BreachesPage() {
  const t = useTranslations('compliance');
  const tMenu = useTranslations('menu');

  const [selectedBreach, setSelectedBreach] = useState<DataBreach | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'processing' | 'completed' | 'all'>('all');

  const filteredData = mockDataBreaches.filter((b) => {
    if (activeTab === 'processing') return b.status !== 'reported';
    if (activeTab === 'completed') return b.status === 'reported';
    return true;
  });

  const activeBreach = mockDataBreaches.find(
    (b) => b.status !== 'reported' && b.status !== 'resolved'
  );

  const statusColors: Record<BreachStatus, string> = {
    detected: 'red',
    investigating: 'orange',
    contained: 'blue',
    resolved: 'green',
    reported: 'default',
  };

  const columns: ColumnsType<DataBreach> = [
    {
      title: t('breaches.code'),
      dataIndex: 'code',
      key: 'code',
      width: 100,
      render: (val: string) => <Text strong>{val}</Text>,
    },
    {
      title: t('breaches.detectedAt'),
      dataIndex: 'detectedAt',
      key: 'detectedAt',
      width: 150,
      render: (val: string) => formatDateTime(val),
      sorter: (a, b) => new Date(a.detectedAt).getTime() - new Date(b.detectedAt).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: t('breaches.breachType'),
      dataIndex: 'breachType',
      key: 'breachType',
      width: 250,
    },
    {
      title: t('breaches.affectedPatients'),
      dataIndex: 'affectedPatients',
      key: 'affectedPatients',
      width: 120,
      render: (val: number) => (
        <Text strong style={{ color: val > 100 ? '#DC2626' : undefined }}>
          {val}
        </Text>
      ),
    },
    {
      title: t('breaches.deadline'),
      key: 'countdown',
      width: 150,
      render: (_: unknown, record) => {
        if (record.status === 'reported') {
          return <Tag color="green">{t('breaches.statuses.reported')}</Tag>;
        }
        return <BreachCountdownTimer deadlineAt={record.deadlineAt} size="small" />;
      },
    },
    {
      title: t('incidents.status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (val: BreachStatus) => (
        <Tag color={statusColors[val]}>{t(`breaches.statuses.${val}`)}</Tag>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 80,
      render: (_: unknown, record) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => {
            setSelectedBreach(record);
            setDrawerOpen(true);
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('breaches.title')}
        breadcrumbs={[
          { title: tMenu('compliance'), href: '/compliance' },
          { title: t('breaches.title') },
        ]}
        extra={
          <Button type="primary" icon={<WarningOutlined />}>
            {t('breaches.createBreach')}
          </Button>
        }
      />

      {/* Active breach alert */}
      {activeBreach && (
        <Alert
          type="error"
          showIcon
          icon={<WarningOutlined />}
          message={
            <Space>
              <Text strong>
                {activeBreach.code}: {activeBreach.breachType}
              </Text>
              <BreachCountdownTimer deadlineAt={activeBreach.deadlineAt} size="small" />
            </Space>
          }
          style={{ marginBottom: 16, borderLeft: '4px solid #DC2626' }}
        />
      )}

      {/* Tabs */}
      <Card
        tabList={[
          {
            key: 'all',
            tab: `${t('breaches.allBreaches')} (${mockDataBreaches.length})`,
          },
          {
            key: 'processing',
            tab: `${t('breaches.processing')} (${mockDataBreaches.filter((b) => b.status !== 'reported').length})`,
          },
          {
            key: 'completed',
            tab: `${t('breaches.completed')} (${mockDataBreaches.filter((b) => b.status === 'reported').length})`,
          },
        ]}
        activeTabKey={activeTab}
        onTabChange={(key) => setActiveTab(key as typeof activeTab)}
      >
        <Table<DataBreach>
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          size="middle"
          scroll={{ x: 900 }}
          pagination={false}
        />
      </Card>

      {/* Breach Detail Drawer */}
      <Drawer
        title={
          selectedBreach
            ? `${selectedBreach.code} — ${selectedBreach.breachType}`
            : t('breaches.title')
        }
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={640}
      >
        {selectedBreach && (
          <div>
            {/* Countdown */}
            {selectedBreach.status !== 'reported' && (
              <Card
                style={{ marginBottom: 24, borderLeft: '4px solid #DC2626' }}
                size="small"
              >
                <BreachCountdownTimer deadlineAt={selectedBreach.deadlineAt} size="large" />
                <div style={{ textAlign: 'center', marginTop: 8 }}>
                  <Text type="secondary">
                    {t('dashboard.breachDeadline')}: {formatDateTime(selectedBreach.deadlineAt)}
                  </Text>
                </div>
              </Card>
            )}

            {/* Workflow Steps */}
            <Typography.Title level={5}>{t('breaches.workflow')}</Typography.Title>
            <Steps
              direction="vertical"
              size="small"
              current={WORKFLOW_ORDER.indexOf(selectedBreach.currentStep)}
              style={{ marginBottom: 24 }}
              items={selectedBreach.workflowSteps.map((ws) => ({
                title: t(`breaches.steps.${ws.step}`),
                status: getStepStatus(ws, selectedBreach.currentStep),
                description: ws.completedAt ? (
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {formatDateTime(ws.completedAt)}
                      {ws.completedBy && ` — ${ws.completedBy}`}
                    </Text>
                    {ws.notes && <Paragraph style={{ fontSize: 12, margin: '4px 0 0' }}>{ws.notes}</Paragraph>}
                  </div>
                ) : ws.notes ? (
                  <Text type="secondary" style={{ fontSize: 12 }}>{ws.notes}</Text>
                ) : undefined,
              }))}
            />

            {/* Breach Info */}
            <Typography.Title level={5}>{t('incidents.description')}</Typography.Title>
            <Descriptions column={1} bordered size="small" style={{ marginBottom: 24 }}>
              <Descriptions.Item label={t('breaches.breachType')}>
                {selectedBreach.breachType}
              </Descriptions.Item>
              <Descriptions.Item label={t('incidents.description')}>
                {selectedBreach.description}
              </Descriptions.Item>
              <Descriptions.Item label={t('breaches.affectedPatients')}>
                <Text strong style={{ color: '#DC2626' }}>
                  {selectedBreach.affectedPatients}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('breaches.affectedDataTypes')}>
                {selectedBreach.affectedDataTypes.map((dt) => (
                  <Tag key={dt}>{dt}</Tag>
                ))}
              </Descriptions.Item>
              {selectedBreach.rootCause && (
                <Descriptions.Item label={t('breaches.rootCause')}>
                  {selectedBreach.rootCause}
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t('breaches.responsiblePerson')}>
                {selectedBreach.responsiblePerson} ({selectedBreach.responsibleTitle})
              </Descriptions.Item>
            </Descriptions>

            {/* Attachments */}
            {selectedBreach.attachments.length > 0 && (
              <>
                <Typography.Title level={5}>{t('breaches.attachments')}</Typography.Title>
                {selectedBreach.attachments.map((att) => (
                  <Card key={att.id} size="small" style={{ marginBottom: 8 }}>
                    <Space>
                      <FileTextOutlined />
                      <Text>{att.fileName}</Text>
                      <Text type="secondary">({att.fileSize})</Text>
                      <Text type="secondary">{formatDateTime(att.uploadedAt)}</Text>
                    </Space>
                  </Card>
                ))}
              </>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
