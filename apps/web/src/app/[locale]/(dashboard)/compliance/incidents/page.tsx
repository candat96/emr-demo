'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Table, Tag, Button, Input, Select, Space, Drawer, Descriptions, Typography, Modal, Form, Radio,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined, SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { SeverityTag } from '@/components/compliance/SeverityTag';
import { IncidentTimeline } from '@/components/compliance/IncidentTimeline';
import { formatDateTime } from '@/lib/utils';
import { mockSecurityIncidents } from '@/mocks/complianceData';
import type { SecurityIncident, IncidentSeverity, IncidentStatus } from '@/types/compliance';

const { Text } = Typography;
const { TextArea } = Input;

export default function IncidentsPage() {
  const t = useTranslations('compliance');
  const tMenu = useTranslations('menu');
  const tCommon = useTranslations('common');

  const [searchText, setSearchText] = useState('');
  const [severityFilter, setSeverityFilter] = useState<IncidentSeverity | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<IncidentStatus | 'all'>('all');
  const [selectedIncident, setSelectedIncident] = useState<SecurityIncident | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredData = useMemo(() => {
    let data = [...mockSecurityIncidents];

    if (searchText) {
      const lower = searchText.toLowerCase();
      data = data.filter(
        (inc) =>
          inc.code.toLowerCase().includes(lower) ||
          inc.title.toLowerCase().includes(lower) ||
          inc.description.toLowerCase().includes(lower) ||
          (inc.ipAddress ?? '').includes(lower)
      );
    }

    if (severityFilter !== 'all') {
      data = data.filter((inc) => inc.severity === severityFilter);
    }

    if (statusFilter !== 'all') {
      data = data.filter((inc) => inc.status === statusFilter);
    }

    return data;
  }, [searchText, severityFilter, statusFilter]);

  const statusColors: Record<IncidentStatus, string> = {
    open: 'red',
    investigating: 'orange',
    contained: 'blue',
    resolved: 'green',
    closed: 'default',
  };

  const columns: ColumnsType<SecurityIncident> = [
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
      render: (val: string) => (
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
          {formatDateTime(val)}
        </span>
      ),
      sorter: (a, b) => new Date(a.detectedAt).getTime() - new Date(b.detectedAt).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: t('incidents.type'),
      dataIndex: 'type',
      key: 'type',
      width: 170,
      render: (val: string) => t(`incidents.types.${val}`),
    },
    {
      title: t('incidents.severity'),
      dataIndex: 'severity',
      key: 'severity',
      width: 120,
      render: (val: IncidentSeverity) => <SeverityTag severity={val} />,
      filters: [
        { text: t('severity.critical'), value: 'critical' },
        { text: t('severity.high'), value: 'high' },
        { text: t('severity.medium'), value: 'medium' },
        { text: t('severity.low'), value: 'low' },
      ],
      onFilter: (value, record) => record.severity === value,
    },
    {
      title: t('incidents.status'),
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (val: IncidentStatus) => (
        <Tag color={statusColors[val]}>{t(`incidents.statuses.${val}`)}</Tag>
      ),
    },
    {
      title: t('incidents.description'),
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 80,
      render: (_: unknown, record) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => {
            setSelectedIncident(record);
            setDrawerOpen(true);
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('incidents.title')}
        breadcrumbs={[
          { title: tMenu('compliance'), href: '/compliance' },
          { title: t('incidents.title') },
        ]}
        onAdd={() => setModalOpen(true)}
        addLabel={t('incidents.createIncident')}
      />

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap size="middle">
          <Input
            placeholder={t('incidents.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            allowClear
          />
          <Select
            value={severityFilter}
            onChange={setSeverityFilter}
            style={{ width: 160 }}
            options={[
              { label: t('incidents.severity'), value: 'all' },
              { label: t('severity.critical'), value: 'critical' },
              { label: t('severity.high'), value: 'high' },
              { label: t('severity.medium'), value: 'medium' },
              { label: t('severity.low'), value: 'low' },
            ]}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 160 }}
            options={[
              { label: t('incidents.status'), value: 'all' },
              { label: t('incidents.statuses.open'), value: 'open' },
              { label: t('incidents.statuses.investigating'), value: 'investigating' },
              { label: t('incidents.statuses.contained'), value: 'contained' },
              { label: t('incidents.statuses.resolved'), value: 'resolved' },
              { label: t('incidents.statuses.closed'), value: 'closed' },
            ]}
          />
        </Space>
      </Card>

      {/* Table */}
      <Card>
        <Table<SecurityIncident>
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          size="middle"
          scroll={{ x: 1000 }}
          pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `${total}` }}
        />
      </Card>

      {/* Incident Detail Drawer */}
      <Drawer
        title={
          selectedIncident
            ? `${t('incidents.incidentDetail')} — ${selectedIncident.code}`
            : t('incidents.incidentDetail')
        }
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={560}
      >
        {selectedIncident && (
          <div>
            <Descriptions column={1} bordered size="small" style={{ marginBottom: 24 }}>
              <Descriptions.Item label={t('incidents.code')}>
                {selectedIncident.code}
              </Descriptions.Item>
              <Descriptions.Item label={t('incidents.type')}>
                {t(`incidents.types.${selectedIncident.type}`)}
              </Descriptions.Item>
              <Descriptions.Item label={t('incidents.severity')}>
                <SeverityTag severity={selectedIncident.severity} />
              </Descriptions.Item>
              <Descriptions.Item label={t('incidents.status')}>
                <Tag color={statusColors[selectedIncident.status]}>
                  {t(`incidents.statuses.${selectedIncident.status}`)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label={t('incidents.detectedAt')}>
                {formatDateTime(selectedIncident.detectedAt)}
              </Descriptions.Item>
              {selectedIncident.resolvedAt && (
                <Descriptions.Item label={t('incidents.resolvedAt')}>
                  {formatDateTime(selectedIncident.resolvedAt)}
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t('incidents.reportedBy')}>
                {selectedIncident.reportedBy}
              </Descriptions.Item>
              {selectedIncident.assignedTo && (
                <Descriptions.Item label={t('incidents.assignedTo')}>
                  {selectedIncident.assignedTo}
                </Descriptions.Item>
              )}
              {selectedIncident.ipAddress && (
                <Descriptions.Item label={t('incidents.ipAddress')}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {selectedIncident.ipAddress}
                  </span>
                </Descriptions.Item>
              )}
              {selectedIncident.userName && (
                <Descriptions.Item label={t('phiAccess.user')}>
                  {selectedIncident.userName}
                </Descriptions.Item>
              )}
              <Descriptions.Item label={t('incidents.affectedSystems')}>
                {selectedIncident.affectedSystems.map((sys) => (
                  <Tag key={sys}>{sys}</Tag>
                ))}
              </Descriptions.Item>
              <Descriptions.Item label={t('incidents.description')}>
                {selectedIncident.description}
              </Descriptions.Item>
            </Descriptions>

            <Typography.Title level={5}>{t('incidents.timeline')}</Typography.Title>
            <IncidentTimeline actions={selectedIncident.actions} />
          </div>
        )}
      </Drawer>

      {/* Create Incident Modal */}
      <Modal
        title={t('incidents.createIncident')}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => setModalOpen(false)}
        okText={tCommon('save')}
        cancelText={tCommon('cancel')}
        width={600}
      >
        <Form layout="vertical">
          <Form.Item label={t('incidents.type')} required>
            <Select
              placeholder={tCommon('selectPlaceholder')}
              options={[
                { label: t('incidents.types.unauthorized_access'), value: 'unauthorized_access' },
                { label: t('incidents.types.brute_force'), value: 'brute_force' },
                { label: t('incidents.types.data_leak'), value: 'data_leak' },
                { label: t('incidents.types.malware'), value: 'malware' },
                { label: t('incidents.types.phishing'), value: 'phishing' },
                { label: t('incidents.types.port_scan'), value: 'port_scan' },
                { label: t('incidents.types.policy_violation'), value: 'policy_violation' },
                { label: t('incidents.types.phi_violation'), value: 'phi_violation' },
                { label: t('incidents.types.mfa_failure'), value: 'mfa_failure' },
                { label: t('incidents.types.other'), value: 'other' },
              ]}
            />
          </Form.Item>
          <Form.Item label={t('incidents.severity')} required>
            <Radio.Group>
              <Radio.Button value="critical">{t('severity.critical')}</Radio.Button>
              <Radio.Button value="high">{t('severity.high')}</Radio.Button>
              <Radio.Button value="medium">{t('severity.medium')}</Radio.Button>
              <Radio.Button value="low">{t('severity.low')}</Radio.Button>
            </Radio.Group>
          </Form.Item>
          <Form.Item label={t('incidents.description')} required>
            <TextArea rows={4} placeholder={t('incidents.description')} />
          </Form.Item>
          <Form.Item label={t('incidents.ipAddress')}>
            <Input placeholder="192.168.x.x" />
          </Form.Item>
          <Form.Item label={t('incidents.assignedTo')}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
