'use client';

import React, { useState } from 'react';
import { Table, Tag, Button, Space, Input, Select, Typography, message, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  ApiOutlined,
  SearchOutlined,
  ReloadOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ConnectionStatusBadge } from '@/components/integration/ConnectionStatusBadge';
import { formatDateTime } from '@/lib/utils';
import { mockEndpoints } from '@/mocks/integrationData';
import type { IntegrationEndpoint, EndpointStatus } from '@/types/integration';

const { Text } = Typography;

export default function EndpointsPage() {
  const t = useTranslations('integration');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<EndpointStatus | 'all'>('all');

  const filteredEndpoints = mockEndpoints.filter((ep) => {
    const matchSearch =
      !searchText ||
      ep.name.toLowerCase().includes(searchText.toLowerCase()) ||
      ep.url.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = statusFilter === 'all' || ep.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleTestConnection = (endpoint: IntegrationEndpoint) => {
    message.loading(t('endpoints.testingConnection', { name: endpoint.name }), 2);
    setTimeout(() => {
      if (endpoint.status === 'connected') {
        message.success(t('endpoints.connectionSuccess', { name: endpoint.name, latency: endpoint.latency }));
      } else {
        message.error(t('endpoints.connectionFailed', { name: endpoint.name }));
      }
    }, 2000);
  };

  const columns: ColumnsType<IntegrationEndpoint> = [
    {
      title: t('endpoints.name'),
      dataIndex: 'name',
      key: 'name',
      width: 180,
      fixed: 'left',
      render: (val: string, record) => (
        <Space>
          <ApiOutlined style={{ color: '#1677ff' }} />
          <div>
            <Text strong>{val}</Text>
            <div>
              <Tag style={{ fontSize: 11 }}>{record.protocol}</Tag>
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: t('endpoints.url'),
      dataIndex: 'url',
      key: 'url',
      width: 280,
      ellipsis: true,
      render: (val: string) => (
        <Tooltip title={val}>
          <Text
            code
            style={{
              fontSize: 12,
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            {val}
          </Text>
        </Tooltip>
      ),
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (val: EndpointStatus) => <ConnectionStatusBadge status={val} />,
    },
    {
      title: t('endpoints.uptime'),
      dataIndex: 'uptime',
      key: 'uptime',
      width: 100,
      sorter: (a, b) => a.uptime - b.uptime,
      render: (val: number) => (
        <Text
          style={{
            fontFamily: 'monospace',
            color: val >= 99 ? '#16A34A' : val >= 95 ? '#CA8A04' : '#DC2626',
          }}
        >
          {val}%
        </Text>
      ),
    },
    {
      title: t('dashboard.latency'),
      dataIndex: 'latency',
      key: 'latency',
      width: 100,
      sorter: (a, b) => a.latency - b.latency,
      render: (val: number) => (
        <Text
          style={{
            fontFamily: 'monospace',
            color: val > 2000 ? '#DC2626' : val > 500 ? '#CA8A04' : '#16A34A',
          }}
        >
          {val > 0 ? `${val}ms` : '-'}
        </Text>
      ),
    },
    {
      title: t('dashboard.lastSync'),
      dataIndex: 'lastSync',
      key: 'lastSync',
      width: 150,
      render: (val: string) => (
        <Text style={{ fontSize: 12 }}>{formatDateTime(val)}</Text>
      ),
    },
    {
      title: t('endpoints.todayMessages'),
      dataIndex: 'todayMessages',
      key: 'todayMessages',
      width: 100,
      sorter: (a, b) => a.todayMessages - b.todayMessages,
      render: (val: number, record) => (
        <Space direction="vertical" size={0}>
          <Text>{val} msg</Text>
          {record.todayErrors > 0 && (
            <Text style={{ fontSize: 11, color: '#DC2626' }}>
              {record.todayErrors} {t('dashboard.errors')}
            </Text>
          )}
        </Space>
      ),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 120,
      fixed: 'right',
      render: (_: unknown, record: IntegrationEndpoint) => (
        <Button
          type="link"
          size="small"
          icon={<ThunderboltOutlined />}
          onClick={() => handleTestConnection(record)}
        >
          {t('endpoints.testConnection')}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('endpoints.title')}
        breadcrumbs={[
          { title: tMenu('integration'), href: '/integration' },
          { title: t('endpoints.title') },
        ]}
      />

      {/* Filter Bar */}
      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          placeholder={t('endpoints.searchPlaceholder')}
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 280 }}
          allowClear
        />
        <Select
          value={statusFilter}
          onChange={setStatusFilter}
          style={{ width: 180 }}
          options={[
            { value: 'all', label: tCommon('all') },
            { value: 'connected', label: t('endpointStatus.connected') },
            { value: 'disconnected', label: t('endpointStatus.disconnected') },
            { value: 'error', label: t('endpointStatus.error') },
            { value: 'maintenance', label: t('endpointStatus.maintenance') },
          ]}
        />
        <Button icon={<ReloadOutlined />}>
          {tCommon('refresh')}
        </Button>
      </Space>

      <Table<IntegrationEndpoint>
        columns={columns}
        dataSource={filteredEndpoints}
        rowKey="id"
        size="middle"
        scroll={{ x: 1200 }}
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showTotal: (total) => `${tCommon('total')}: ${total}`,
        }}
      />
    </div>
  );
}
