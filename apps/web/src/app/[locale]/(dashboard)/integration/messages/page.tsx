'use client';

import React, { useState } from 'react';
import { Table, Tag, Button, Space, Input, Select, Drawer, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { MessageDirectionTag } from '@/components/integration/MessageDirectionTag';
import { MessageViewer } from '@/components/integration/MessageViewer';
import { formatDateTime } from '@/lib/utils';
import { mockMessages, mockEndpoints } from '@/mocks/integrationData';
import type { IntegrationMessage, MessageStatus, MessageType } from '@/types/integration';

const { Text } = Typography;

const statusColors: Record<MessageStatus, string> = {
  sent: 'green',
  received: 'cyan',
  failed: 'red',
  pending: 'gold',
  processing: 'blue',
  retrying: 'orange',
};

function getMessageViewerType(msgType: MessageType): 'xml' | 'json' | 'hl7' | 'text' {
  switch (msgType) {
    case 'XML4210':
    case 'SOAP':
      return 'xml';
    case 'FHIR':
    case 'JSON':
    case 'REST':
      return 'json';
    case 'HL7':
      return 'hl7';
    default:
      return 'text';
  }
}

export default function MessagesPage() {
  const t = useTranslations('integration');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<MessageStatus | 'all'>('all');
  const [endpointFilter, setEndpointFilter] = useState<string>('all');
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<IntegrationMessage | null>(null);

  const filteredMessages = mockMessages.filter((msg) => {
    const matchSearch =
      !searchText ||
      msg.messageId.toLowerCase().includes(searchText.toLowerCase()) ||
      msg.endpointName.toLowerCase().includes(searchText.toLowerCase()) ||
      (msg.errorMessage ?? '').toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = statusFilter === 'all' || msg.status === statusFilter;
    const matchEndpoint = endpointFilter === 'all' || msg.endpointId === endpointFilter;
    return matchSearch && matchStatus && matchEndpoint;
  });

  const handleViewDetail = (record: IntegrationMessage) => {
    setSelectedMessage(record);
    setDrawerVisible(true);
  };

  const columns: ColumnsType<IntegrationMessage> = [
    {
      title: t('messages.time'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 140,
      sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      defaultSortOrder: 'descend',
      render: (val: string) => (
        <Text style={{ fontSize: 12 }}>{formatDateTime(val)}</Text>
      ),
    },
    {
      title: t('messages.direction'),
      dataIndex: 'direction',
      key: 'direction',
      width: 120,
      render: (val: IntegrationMessage['direction']) => (
        <MessageDirectionTag direction={val} />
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
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (val: MessageStatus) => (
        <Tag color={statusColors[val]}>
          {t(`messageStatus.${val}`)}
        </Tag>
      ),
    },
    {
      title: t('messages.statusCode'),
      dataIndex: 'statusCode',
      key: 'statusCode',
      width: 80,
      render: (val: number | undefined) =>
        val ? (
          <Text
            code
            style={{
              color: val >= 500 ? '#DC2626' : val >= 400 ? '#CA8A04' : '#16A34A',
            }}
          >
            {val}
          </Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: t('dashboard.latency'),
      dataIndex: 'latency',
      key: 'latency',
      width: 90,
      render: (val: number | undefined) =>
        val ? (
          <Text style={{ fontFamily: 'monospace', fontSize: 12 }}>
            {val}ms
          </Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: t('messages.retryCount'),
      dataIndex: 'retryCount',
      key: 'retryCount',
      width: 70,
      render: (val: number) =>
        val > 0 ? (
          <Tag color="orange">{val}</Tag>
        ) : (
          <Text type="secondary">0</Text>
        ),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_: unknown, record: IntegrationMessage) => (
        <Button
          type="link"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetail(record)}
        >
          {tCommon('view')}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('messages.title')}
        breadcrumbs={[
          { title: tMenu('integration'), href: '/integration' },
          { title: t('messages.title') },
        ]}
      />

      {/* Filter Bar */}
      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          placeholder={t('messages.searchPlaceholder')}
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 280 }}
          allowClear
        />
        <Select
          value={endpointFilter}
          onChange={setEndpointFilter}
          style={{ width: 200 }}
          options={[
            { value: 'all', label: tCommon('all') },
            ...mockEndpoints.map((ep) => ({
              value: ep.id,
              label: ep.name,
            })),
          ]}
          placeholder={t('messages.filterByEndpoint')}
        />
        <Select
          value={statusFilter}
          onChange={setStatusFilter}
          style={{ width: 160 }}
          options={[
            { value: 'all', label: tCommon('all') },
            { value: 'sent', label: t('messageStatus.sent') },
            { value: 'received', label: t('messageStatus.received') },
            { value: 'failed', label: t('messageStatus.failed') },
            { value: 'pending', label: t('messageStatus.pending') },
            { value: 'processing', label: t('messageStatus.processing') },
            { value: 'retrying', label: t('messageStatus.retrying') },
          ]}
          placeholder={tCommon('status')}
        />
        <Button icon={<ReloadOutlined />}>
          {tCommon('refresh')}
        </Button>
      </Space>

      <Table<IntegrationMessage>
        columns={columns}
        dataSource={filteredMessages}
        rowKey="id"
        size="middle"
        scroll={{ x: 1100 }}
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showTotal: (total) => `${tCommon('total')}: ${total}`,
        }}
      />

      {/* Message Detail Drawer */}
      <Drawer
        title={t('messages.detail')}
        open={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        width={640}
      >
        {selectedMessage && (
          <div className="flex flex-col gap-4">
            <div>
              <Text type="secondary">{t('messages.messageId')}:</Text>
              <div>
                <Text code style={{ fontSize: 12, fontFamily: 'monospace' }}>
                  {selectedMessage.messageId}
                </Text>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Text type="secondary">{t('messages.endpoint')}:</Text>
                <div><Text strong>{selectedMessage.endpointName}</Text></div>
              </div>
              <div>
                <Text type="secondary">{t('messages.direction')}:</Text>
                <div>
                  <MessageDirectionTag direction={selectedMessage.direction} />
                </div>
              </div>
              <div>
                <Text type="secondary">{t('messages.type')}:</Text>
                <div>
                  <Tag style={{ fontFamily: 'monospace' }}>{selectedMessage.type}</Tag>
                </div>
              </div>
              <div>
                <Text type="secondary">{tCommon('status')}:</Text>
                <div>
                  <Tag color={statusColors[selectedMessage.status]}>
                    {t(`messageStatus.${selectedMessage.status}`)}
                  </Tag>
                </div>
              </div>
              <div>
                <Text type="secondary">{t('messages.statusCode')}:</Text>
                <div>
                  <Text code>{selectedMessage.statusCode ?? '-'}</Text>
                </div>
              </div>
              <div>
                <Text type="secondary">{t('dashboard.latency')}:</Text>
                <div>
                  <Text style={{ fontFamily: 'monospace' }}>
                    {selectedMessage.latency ? `${selectedMessage.latency}ms` : '-'}
                  </Text>
                </div>
              </div>
              <div>
                <Text type="secondary">{t('messages.time')}:</Text>
                <div>{formatDateTime(selectedMessage.createdAt)}</div>
              </div>
              <div>
                <Text type="secondary">{t('messages.retryCount')}:</Text>
                <div>{selectedMessage.retryCount}</div>
              </div>
            </div>

            {selectedMessage.errorMessage && (
              <div
                style={{
                  padding: 12,
                  background: '#FEF2F2',
                  borderRadius: 6,
                  borderLeft: '3px solid #DC2626',
                }}
              >
                <Text type="danger">{selectedMessage.errorMessage}</Text>
              </div>
            )}

            {selectedMessage.payload && (
              <div>
                <Text strong style={{ display: 'block', marginBottom: 8 }}>
                  {t('messages.payload')}:
                </Text>
                <MessageViewer
                  content={selectedMessage.payload}
                  type={getMessageViewerType(selectedMessage.type)}
                />
              </div>
            )}

            {selectedMessage.response && (
              <div>
                <Text strong style={{ display: 'block', marginBottom: 8 }}>
                  {t('messages.response')}:
                </Text>
                <MessageViewer
                  content={selectedMessage.response}
                  type={getMessageViewerType(selectedMessage.type)}
                />
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
