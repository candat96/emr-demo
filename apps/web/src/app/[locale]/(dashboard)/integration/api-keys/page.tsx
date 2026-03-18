'use client';

import React, { useState } from 'react';
import {
  Table, Tag, Button, Space, Typography, Modal, Form, Input,
  Select, InputNumber, message, Popconfirm, Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  DeleteOutlined,
  StopOutlined,
  KeyOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { APIKeyDisplay } from '@/components/integration/APIKeyDisplay';
import { formatDateTime } from '@/lib/utils';
import { mockAPIKeys } from '@/mocks/integrationData';
import type { APIKey, APIKeyStatus } from '@/types/integration';

const { Text, Paragraph } = Typography;

const statusColors: Record<APIKeyStatus, string> = {
  active: 'green',
  revoked: 'red',
  expired: 'default',
};

export default function APIKeysPage() {
  const t = useTranslations('integration');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [newKeyVisible, setNewKeyVisible] = useState(false);
  const [generatedKey, setGeneratedKey] = useState('');
  const [form] = Form.useForm();

  const handleCreate = () => {
    form.validateFields().then(() => {
      const fakeKey = `sk_prod_${Math.random().toString(36).substring(2, 42)}`;
      setGeneratedKey(fakeKey);
      setCreateModalVisible(false);
      setNewKeyVisible(true);
      form.resetFields();
    });
  };

  const handleRevoke = (key: APIKey) => {
    message.success(t('apiKeys.revokedSuccess', { name: key.name }));
  };

  const columns: ColumnsType<APIKey> = [
    {
      title: t('apiKeys.name'),
      dataIndex: 'name',
      key: 'name',
      width: 200,
      fixed: 'left',
      render: (val: string, record) => (
        <Space direction="vertical" size={0}>
          <Space>
            <KeyOutlined style={{ color: '#1677ff' }} />
            <Text strong>{val}</Text>
          </Space>
          {record.description && (
            <Text type="secondary" style={{ fontSize: 11 }}>
              {record.description}
            </Text>
          )}
        </Space>
      ),
    },
    {
      title: t('apiKeys.key'),
      key: 'keyDisplay',
      width: 300,
      render: (_: unknown, record: APIKey) => (
        <APIKeyDisplay keyPrefix={record.keyPrefix} />
      ),
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (val: APIKeyStatus) => (
        <Tag color={statusColors[val]}>
          {t(`apiKeys.status.${val}`)}
        </Tag>
      ),
    },
    {
      title: t('apiKeys.permissions'),
      dataIndex: 'permissions',
      key: 'permissions',
      width: 220,
      render: (val: string[]) => (
        <Space size={[0, 4]} wrap>
          {val.slice(0, 3).map((p) => (
            <Tag key={p} style={{ fontSize: 11 }}>{p}</Tag>
          ))}
          {val.length > 3 && (
            <Tooltip title={val.slice(3).join(', ')}>
              <Tag>+{val.length - 3}</Tag>
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: t('apiKeys.rateLimit'),
      dataIndex: 'rateLimit',
      key: 'rateLimit',
      width: 110,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{val} req/min</Text>
      ),
    },
    {
      title: t('apiKeys.usageCount'),
      dataIndex: 'usageCount',
      key: 'usageCount',
      width: 110,
      sorter: (a, b) => a.usageCount - b.usageCount,
      render: (val: number) => val.toLocaleString('vi-VN'),
    },
    {
      title: t('apiKeys.lastUsed'),
      dataIndex: 'lastUsedAt',
      key: 'lastUsedAt',
      width: 150,
      render: (val: string | undefined) =>
        val ? formatDateTime(val) : <Text type="secondary">-</Text>,
    },
    {
      title: t('apiKeys.createdBy'),
      dataIndex: 'createdBy',
      key: 'createdBy',
      width: 140,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_: unknown, record: APIKey) =>
        record.status === 'active' ? (
          <Popconfirm
            title={t('apiKeys.confirmRevoke')}
            description={t('apiKeys.confirmRevokeDesc', { name: record.name })}
            onConfirm={() => handleRevoke(record)}
            okText={tCommon('confirm')}
            cancelText={tCommon('cancel')}
            okButtonProps={{ danger: true }}
          >
            <Button type="link" danger size="small" icon={<StopOutlined />}>
              {t('apiKeys.revoke')}
            </Button>
          </Popconfirm>
        ) : null,
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('apiKeys.title')}
        breadcrumbs={[
          { title: tMenu('integration'), href: '/integration' },
          { title: t('apiKeys.title') },
        ]}
        onAdd={() => setCreateModalVisible(true)}
        addLabel={t('apiKeys.createKey')}
      />

      <Table<APIKey>
        columns={columns}
        dataSource={mockAPIKeys}
        rowKey="id"
        size="middle"
        scroll={{ x: 1400 }}
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showTotal: (total) => `${tCommon('total')}: ${total}`,
        }}
      />

      {/* Create API Key Modal */}
      <Modal
        title={t('apiKeys.createKey')}
        open={createModalVisible}
        onOk={handleCreate}
        onCancel={() => setCreateModalVisible(false)}
        okText={tCommon('create')}
        cancelText={tCommon('cancel')}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label={t('apiKeys.name')}
            rules={[{ required: true, message: t('apiKeys.nameRequired') }]}
          >
            <Input placeholder={t('apiKeys.namePlaceholder')} />
          </Form.Item>
          <Form.Item
            name="permissions"
            label={t('apiKeys.permissions')}
            rules={[{ required: true, message: t('apiKeys.permissionsRequired') }]}
          >
            <Select
              mode="multiple"
              placeholder={t('apiKeys.permissionsPlaceholder')}
              options={[
                { value: 'patient.read', label: 'patient.read' },
                { value: 'patient.write', label: 'patient.write' },
                { value: 'encounter.read', label: 'encounter.read' },
                { value: 'encounter.write', label: 'encounter.write' },
                { value: 'lab.read', label: 'lab.read' },
                { value: 'lab.write', label: 'lab.write' },
                { value: 'imaging.read', label: 'imaging.read' },
                { value: 'imaging.write', label: 'imaging.write' },
                { value: 'billing.read', label: 'billing.read' },
                { value: 'billing.callback', label: 'billing.callback' },
                { value: 'appointment.read', label: 'appointment.read' },
                { value: 'appointment.write', label: 'appointment.write' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="rateLimit"
            label={t('apiKeys.rateLimit')}
            initialValue={100}
          >
            <InputNumber min={1} max={1000} addonAfter="req/min" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="description"
            label={t('apiKeys.description')}
          >
            <Input.TextArea rows={2} placeholder={t('apiKeys.descriptionPlaceholder')} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Show Generated Key Modal (one-time display) */}
      <Modal
        title={t('apiKeys.keyGenerated')}
        open={newKeyVisible}
        onOk={() => setNewKeyVisible(false)}
        onCancel={() => setNewKeyVisible(false)}
        okText={tCommon('done')}
        cancelButtonProps={{ style: { display: 'none' } }}
      >
        <div
          style={{
            padding: 16,
            background: '#FFFBEB',
            borderRadius: 6,
            border: '1px solid #FCD34D',
            marginBottom: 16,
          }}
        >
          <Text type="warning" strong>
            {t('apiKeys.keyWarning')}
          </Text>
        </div>
        <div style={{ background: '#F1F5F9', padding: 12, borderRadius: 6 }}>
          <Text
            code
            copyable
            style={{ fontSize: 13, fontFamily: '"JetBrains Mono", monospace', wordBreak: 'break-all' }}
          >
            {generatedKey}
          </Text>
        </div>
      </Modal>
    </div>
  );
}
