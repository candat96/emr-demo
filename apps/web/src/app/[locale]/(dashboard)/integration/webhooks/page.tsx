'use client';

import React, { useState } from 'react';
import {
  Table, Tag, Button, Space, Typography, Modal, Form, Input,
  Select, InputNumber, message, Popconfirm, Tooltip, Badge,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  DeleteOutlined,
  ThunderboltOutlined,
  BellOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { formatDateTime } from '@/lib/utils';
import { mockWebhooks } from '@/mocks/integrationData';
import type { WebhookConfig, WebhookStatus, WebhookEvent } from '@/types/integration';

const { Text } = Typography;

const statusConfig: Record<WebhookStatus, { color: string; antStatus: 'success' | 'error' | 'default' }> = {
  active: { color: 'green', antStatus: 'success' },
  inactive: { color: 'default', antStatus: 'default' },
  failing: { color: 'red', antStatus: 'error' },
};

const webhookEventOptions: { value: WebhookEvent; label: string }[] = [
  { value: 'patient.created', label: 'patient.created' },
  { value: 'patient.updated', label: 'patient.updated' },
  { value: 'encounter.created', label: 'encounter.created' },
  { value: 'encounter.completed', label: 'encounter.completed' },
  { value: 'lab_result.ready', label: 'lab_result.ready' },
  { value: 'prescription.created', label: 'prescription.created' },
  { value: 'billing.invoice_created', label: 'billing.invoice_created' },
  { value: 'appointment.created', label: 'appointment.created' },
  { value: 'appointment.cancelled', label: 'appointment.cancelled' },
];

export default function WebhooksPage() {
  const t = useTranslations('integration');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleCreate = () => {
    form.validateFields().then(() => {
      message.success(t('webhooks.createSuccess'));
      setCreateModalVisible(false);
      form.resetFields();
    });
  };

  const handleTestWebhook = (webhook: WebhookConfig) => {
    message.loading(t('webhooks.testing', { name: webhook.name }), 2);
    setTimeout(() => {
      message.success(t('webhooks.testSuccess', { name: webhook.name }));
    }, 2000);
  };

  const handleDelete = (webhook: WebhookConfig) => {
    message.success(t('webhooks.deleteSuccess', { name: webhook.name }));
  };

  const columns: ColumnsType<WebhookConfig> = [
    {
      title: t('webhooks.name'),
      dataIndex: 'name',
      key: 'name',
      width: 200,
      fixed: 'left',
      render: (val: string, record) => (
        <Space>
          <BellOutlined style={{ color: '#1677ff' }} />
          <div>
            <Text strong>{val}</Text>
            <div>
              <Badge
                status={statusConfig[record.status].antStatus}
                text={
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    {t(`webhooks.status.${record.status}`)}
                  </Text>
                }
              />
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: t('webhooks.url'),
      dataIndex: 'url',
      key: 'url',
      width: 300,
      ellipsis: true,
      render: (val: string) => (
        <Tooltip title={val}>
          <Text
            code
            style={{ fontSize: 12, fontFamily: '"JetBrains Mono", monospace' }}
          >
            {val}
          </Text>
        </Tooltip>
      ),
    },
    {
      title: t('webhooks.events'),
      dataIndex: 'events',
      key: 'events',
      width: 260,
      render: (val: string[]) => (
        <Space size={[0, 4]} wrap>
          {val.map((e) => (
            <Tag key={e} style={{ fontSize: 11 }}>{e}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: t('webhooks.deliveryStats'),
      key: 'stats',
      width: 150,
      render: (_: unknown, record: WebhookConfig) => (
        <Space size={12}>
          <Text style={{ fontSize: 12, color: '#16A34A' }}>
            <CheckCircleOutlined /> {record.successCount.toLocaleString('vi-VN')}
          </Text>
          <Text style={{ fontSize: 12, color: record.failureCount > 0 ? '#DC2626' : '#6B7280' }}>
            <CloseCircleOutlined /> {record.failureCount.toLocaleString('vi-VN')}
          </Text>
        </Space>
      ),
    },
    {
      title: t('webhooks.lastDelivery'),
      key: 'lastDelivery',
      width: 180,
      render: (_: unknown, record: WebhookConfig) => (
        <Space direction="vertical" size={0}>
          {record.lastDeliveryAt ? (
            <>
              <Text style={{ fontSize: 12 }}>{formatDateTime(record.lastDeliveryAt)}</Text>
              <Text
                code
                style={{
                  fontSize: 11,
                  color: (record.lastDeliveryStatus ?? 0) >= 400 ? '#DC2626' : '#16A34A',
                }}
              >
                HTTP {record.lastDeliveryStatus}
              </Text>
            </>
          ) : (
            <Text type="secondary">-</Text>
          )}
        </Space>
      ),
    },
    {
      title: t('webhooks.retryPolicy'),
      key: 'retryPolicy',
      width: 150,
      render: (_: unknown, record: WebhookConfig) => (
        <Text style={{ fontSize: 12 }}>
          {t('webhooks.retryConfig', {
            max: record.retryPolicy.maxRetries,
            interval: record.retryPolicy.retryInterval,
          })}
        </Text>
      ),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 140,
      fixed: 'right',
      render: (_: unknown, record: WebhookConfig) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<ThunderboltOutlined />}
            onClick={() => handleTestWebhook(record)}
          >
            {t('webhooks.test')}
          </Button>
          <Popconfirm
            title={t('webhooks.confirmDelete')}
            onConfirm={() => handleDelete(record)}
            okText={tCommon('confirm')}
            cancelText={tCommon('cancel')}
            okButtonProps={{ danger: true }}
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('webhooks.title')}
        breadcrumbs={[
          { title: tMenu('integration'), href: '/integration' },
          { title: t('webhooks.title') },
        ]}
        onAdd={() => setCreateModalVisible(true)}
        addLabel={t('webhooks.createWebhook')}
      />

      <Table<WebhookConfig>
        columns={columns}
        dataSource={mockWebhooks}
        rowKey="id"
        size="middle"
        scroll={{ x: 1400 }}
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showTotal: (total) => `${tCommon('total')}: ${total}`,
        }}
      />

      {/* Create Webhook Modal */}
      <Modal
        title={t('webhooks.createWebhook')}
        open={createModalVisible}
        onOk={handleCreate}
        onCancel={() => setCreateModalVisible(false)}
        okText={tCommon('create')}
        cancelText={tCommon('cancel')}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label={t('webhooks.name')}
            rules={[{ required: true, message: t('webhooks.nameRequired') }]}
          >
            <Input placeholder={t('webhooks.namePlaceholder')} />
          </Form.Item>
          <Form.Item
            name="url"
            label={t('webhooks.url')}
            rules={[
              { required: true, message: t('webhooks.urlRequired') },
              { type: 'url', message: t('webhooks.urlInvalid') },
            ]}
          >
            <Input placeholder="https://example.com/webhook" />
          </Form.Item>
          <Form.Item
            name="events"
            label={t('webhooks.events')}
            rules={[{ required: true, message: t('webhooks.eventsRequired') }]}
          >
            <Select
              mode="multiple"
              placeholder={t('webhooks.eventsPlaceholder')}
              options={webhookEventOptions}
            />
          </Form.Item>
          <Form.Item
            name="secret"
            label={t('webhooks.secret')}
          >
            <Input.Password placeholder={t('webhooks.secretPlaceholder')} />
          </Form.Item>
          <Space>
            <Form.Item
              name={['retryPolicy', 'maxRetries']}
              label={t('webhooks.maxRetries')}
              initialValue={3}
            >
              <InputNumber min={0} max={10} style={{ width: 120 }} />
            </Form.Item>
            <Form.Item
              name={['retryPolicy', 'retryInterval']}
              label={t('webhooks.retryInterval')}
              initialValue={30}
            >
              <InputNumber min={5} max={300} addonAfter="s" style={{ width: 140 }} />
            </Form.Item>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
