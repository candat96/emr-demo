'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  Modal,
  Form,
  Select,
  Input,
  Radio,
  AutoComplete,
  Tag,
  Button,
  Space,
  Typography,
  Divider,
  Alert,
  Table,
  Popconfirm,
  message,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ExperimentOutlined,
  PictureOutlined,
  ToolOutlined,
  MedicineBoxOutlined,
  SendOutlined,
  SaveOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { MedicalOrder, MedicalOrderType, MedicalOrderStatus } from '@/types/emr';
import { searchOrderCatalog, type OrderCatalogItem } from '@/mocks/orderCatalog';

const typeIconMap: Record<MedicalOrderType, React.ReactNode> = {
  medication: <MedicineBoxOutlined style={{ color: '#52c41a' }} />,
  lab_test: <ExperimentOutlined style={{ color: '#1677ff' }} />,
  imaging: <PictureOutlined style={{ color: '#722ed1' }} />,
  procedure: <ToolOutlined style={{ color: '#fa8c16' }} />,
};

const priorityColors = {
  routine: 'default',
  urgent: 'orange',
  stat: 'red',
};

interface OrderDraft {
  key: string;
  type: MedicalOrderType;
  catalogItem?: OrderCatalogItem;
  name: string;
  priority: 'routine' | 'urgent' | 'stat';
  notes: string;
}

interface OrderEntryFormProps {
  encounterId: string;
  patientName: string;
  doctorName: string;
  open: boolean;
  onClose: () => void;
  onSubmit: (orders: MedicalOrder[]) => void;
  existingOrders?: MedicalOrder[];
}

let orderCounter = 100;

export function OrderEntryForm({
  encounterId,
  patientName,
  doctorName,
  open,
  onClose,
  onSubmit,
  existingOrders = [],
}: OrderEntryFormProps) {
  const t = useTranslations('emr.orders');
  const tCommon = useTranslations('common');

  const [orderType, setOrderType] = useState<MedicalOrderType>('lab_test');
  const [searchText, setSearchText] = useState('');
  const [priority, setPriority] = useState<'routine' | 'urgent' | 'stat'>('routine');
  const [notes, setNotes] = useState('');
  const [draftOrders, setDraftOrders] = useState<OrderDraft[]>([]);

  // Autocomplete options
  const searchResults = useMemo(() => {
    return searchOrderCatalog(searchText, orderType);
  }, [searchText, orderType]);

  const autocompleteOptions = useMemo(() => {
    // Group by category
    const grouped: Record<string, OrderCatalogItem[]> = {};
    for (const item of searchResults) {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category]!.push(item);
    }
    return Object.entries(grouped).map(([category, items]) => ({
      label: <Typography.Text type="secondary" style={{ fontSize: 11 }}>{category}</Typography.Text>,
      options: items.map((item) => ({
        value: item.code,
        label: (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{item.nameVi}</span>
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>{item.code}</Typography.Text>
          </div>
        ),
        item,
      })),
    }));
  }, [searchResults]);

  const handleAddOrder = useCallback((code: string) => {
    const catalogItem = searchResults.find((i) => i.code === code);
    if (!catalogItem) return;

    // Check duplicate
    const isDuplicate = draftOrders.some((d) => d.catalogItem?.code === code);
    if (isDuplicate) {
      message.warning(t('duplicateOrder'));
      return;
    }

    const draft: OrderDraft = {
      key: `draft-${++orderCounter}`,
      type: catalogItem.type,
      catalogItem,
      name: catalogItem.nameVi,
      priority,
      notes,
    };
    setDraftOrders((prev) => [...prev, draft]);
    setSearchText('');
    setNotes('');
  }, [searchResults, priority, notes, draftOrders, t]);

  const handleRemoveDraft = useCallback((key: string) => {
    setDraftOrders((prev) => prev.filter((d) => d.key !== key));
  }, []);

  const handleUpdatePriority = useCallback((key: string, newPriority: 'routine' | 'urgent' | 'stat') => {
    setDraftOrders((prev) =>
      prev.map((d) => (d.key === key ? { ...d, priority: newPriority } : d)),
    );
  }, []);

  const handleSubmitOrders = useCallback((status: MedicalOrderStatus) => {
    if (draftOrders.length === 0) return;
    const now = new Date().toISOString();
    const newOrders: MedicalOrder[] = draftOrders.map((d) => ({
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      encounterId,
      type: d.type,
      name: d.name,
      description: d.catalogItem ? `${d.catalogItem.code} - ${d.catalogItem.nameEn}` : undefined,
      status,
      priority: d.priority,
      orderedBy: doctorName,
      orderedAt: now,
      notes: d.notes || undefined,
    }));
    onSubmit(newOrders);
    setDraftOrders([]);
    message.success(t('orderSubmitted', { count: newOrders.length }));
    onClose();
  }, [draftOrders, encounterId, doctorName, onSubmit, onClose, t]);

  const draftColumns = [
    {
      title: t('orderType'),
      dataIndex: 'type',
      key: 'type',
      width: 40,
      render: (type: MedicalOrderType) => typeIconMap[type],
    },
    {
      title: t('orderName'),
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: OrderDraft) => (
        <div>
          <Typography.Text>{name}</Typography.Text>
          {record.catalogItem && (
            <div>
              <Typography.Text type="secondary" style={{ fontSize: 11 }}>
                {record.catalogItem.code} - {record.catalogItem.category}
              </Typography.Text>
            </div>
          )}
          {record.notes && (
            <div>
              <Typography.Text type="secondary" italic style={{ fontSize: 11 }}>
                {record.notes}
              </Typography.Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('priorityLabel'),
      dataIndex: 'priority',
      key: 'priority',
      width: 130,
      render: (p: string, record: OrderDraft) => (
        <Select
          size="small"
          value={p}
          onChange={(val) => handleUpdatePriority(record.key, val as 'routine' | 'urgent' | 'stat')}
          style={{ width: 120 }}
          options={[
            { value: 'routine', label: t('priority.routine') },
            { value: 'urgent', label: t('priority.urgent') },
            { value: 'stat', label: t('priority.stat') },
          ]}
        />
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 40,
      render: (_: unknown, record: OrderDraft) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          size="small"
          onClick={() => handleRemoveDraft(record.key)}
        />
      ),
    },
  ];

  // Count orders by type
  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of draftOrders) {
      counts[d.type] = (counts[d.type] || 0) + 1;
    }
    return counts;
  }, [draftOrders]);

  return (
    <Modal
      title={
        <Space>
          <MedicineBoxOutlined />
          <span>{t('createOrder')}</span>
          <Tag color="blue">{patientName}</Tag>
        </Space>
      }
      open={open}
      onCancel={onClose}
      width={800}
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button onClick={onClose}>{tCommon('cancel')}</Button>
          <Space>
            <Button
              icon={<SaveOutlined />}
              onClick={() => handleSubmitOrders('draft')}
              disabled={draftOrders.length === 0}
            >
              {t('saveAsDraft')}
            </Button>
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={() => handleSubmitOrders('ordered')}
              disabled={draftOrders.length === 0}
            >
              {t('submitOrders')} ({draftOrders.length})
            </Button>
          </Space>
        </div>
      }
    >
      {/* Existing orders warning */}
      {existingOrders.length > 0 && (
        <Alert
          type="info"
          showIcon
          message={t('existingOrdersInfo', { count: existingOrders.length })}
          style={{ marginBottom: 16 }}
        />
      )}

      {/* Order Type Selector */}
      <div style={{ marginBottom: 16 }}>
        <Typography.Text strong style={{ display: 'block', marginBottom: 8 }}>
          {t('selectType')}
        </Typography.Text>
        <Radio.Group
          value={orderType}
          onChange={(e) => {
            setOrderType(e.target.value);
            setSearchText('');
          }}
          optionType="button"
          buttonStyle="solid"
        >
          <Radio.Button value="lab_test">
            <ExperimentOutlined /> {t('labTest')}
          </Radio.Button>
          <Radio.Button value="imaging">
            <PictureOutlined /> {t('imaging')}
          </Radio.Button>
          <Radio.Button value="procedure">
            <ToolOutlined /> {t('procedure')}
          </Radio.Button>
        </Radio.Group>
      </div>

      {/* Search & Add */}
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <AutoComplete
          style={{ flex: 1 }}
          value={searchText}
          options={autocompleteOptions}
          onSearch={setSearchText}
          onSelect={(value) => handleAddOrder(value)}
          placeholder={t('searchPlaceholder')}
          allowClear
        />
        <Select
          value={priority}
          onChange={setPriority}
          style={{ width: 140 }}
          options={[
            { value: 'routine', label: t('priority.routine') },
            { value: 'urgent', label: <span style={{ color: '#fa8c16' }}><ThunderboltOutlined /> {t('priority.urgent')}</span> },
            { value: 'stat', label: <span style={{ color: '#ff4d4f' }}><ThunderboltOutlined /> {t('priority.stat')}</span> },
          ]}
        />
      </div>

      {/* Clinical notes */}
      <Input.TextArea
        placeholder={t('clinicalNotes')}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={2}
        style={{ marginBottom: 16 }}
      />

      <Divider style={{ margin: '12px 0' }} />

      {/* Draft orders list */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Typography.Text strong>
          {t('draftOrders')} ({draftOrders.length})
        </Typography.Text>
        <Space>
          {Object.entries(typeCounts).map(([type, count]) => (
            <Tag key={type} icon={typeIconMap[type as MedicalOrderType]}>
              {count}
            </Tag>
          ))}
        </Space>
      </div>

      {draftOrders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '24px 0', color: '#999' }}>
          <ExperimentOutlined style={{ fontSize: 32, marginBottom: 8 }} />
          <div>{t('noDraftOrders')}</div>
        </div>
      ) : (
        <Table
          dataSource={draftOrders}
          columns={draftColumns}
          rowKey="key"
          size="small"
          pagination={false}
          scroll={{ y: 240 }}
        />
      )}
    </Modal>
  );
}
