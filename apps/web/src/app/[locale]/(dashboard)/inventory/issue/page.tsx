'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  Tag,
  Input,
  Select,
  Button,
  Space,
  Typography,
  Card,
  Alert,
  Form,
  InputNumber,
  DatePicker,
  Divider,
  message,
} from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  PlusOutlined,
  SearchOutlined,
  EyeOutlined,
  DeleteOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  mockGoodsIssues,
  mockWarehouses,
  mockStockItems,
  mockBatchLots,
} from '@/mocks/inventory';
import type {
  GoodsIssue,
  GoodsIssueStatus,
  GoodsIssueType,
} from '@/types/inventory';
import dayjs from 'dayjs';

const { Text } = Typography;

function IssueStatusTag({
  status,
  t,
}: {
  status: GoodsIssueStatus;
  t: (key: string) => string;
}) {
  const config: Record<GoodsIssueStatus, { color: string; label: string }> = {
    draft: { color: 'default', label: t('statusDraft') },
    pending: { color: 'warning', label: t('statusPending') },
    approved: { color: 'success', label: t('statusApproved') },
    issued: { color: 'blue', label: t('statusIssued') },
    cancelled: { color: 'default', label: t('statusCancelled') },
  };
  const c = config[status];
  return <Tag color={c.color}>{c.label}</Tag>;
}

function IssueTypeTag({
  type,
  t,
}: {
  type: GoodsIssueType;
  t: (key: string) => string;
}) {
  const config: Record<GoodsIssueType, { color: string; label: string }> = {
    patient_dispensing: { color: 'blue', label: t('issueTypePatient') },
    department_internal: { color: 'purple', label: t('issueTypeDepartment') },
    return_supplier: { color: 'orange', label: t('issueTypeReturn') },
    disposal: { color: 'default', label: t('issueTypeDisposal') },
    other: { color: 'default', label: t('issueTypeOther') },
  };
  const c = config[type];
  return <Tag color={c.color}>{c.label}</Tag>;
}

interface IssueFormItem {
  key: string;
  stockItemId: string;
  stockItemName: string;
  lotNumber: string;
  expiryDate: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export default function GoodsIssuePage() {
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [showForm, setShowForm] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<GoodsIssueStatus | 'all'>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
  });
  const [issueItems, setIssueItems] = useState<IssueFormItem[]>([]);
  const [itemCounter, setItemCounter] = useState(1);

  const filtered = useMemo(() => {
    let results = [...mockGoodsIssues];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (r) =>
          r.code.toLowerCase().includes(q) ||
          r.destinationDepartment.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      results = results.filter((r) => r.status === statusFilter);
    }
    return results;
  }, [searchText, statusFilter]);

  const handleAddIssueItem = () => {
    const newItem: IssueFormItem = {
      key: `issue-${itemCounter}`,
      stockItemId: '',
      stockItemName: '',
      lotNumber: '',
      expiryDate: '',
      quantity: 0,
      unit: '',
      unitPrice: 0,
      totalPrice: 0,
    };
    setIssueItems([...issueItems, newItem]);
    setItemCounter(itemCounter + 1);
  };

  const handleItemSelectForIssue = (key: string, stockItemId: string) => {
    const item = mockStockItems.find((s) => s.id === stockItemId);
    // FEFO: pick lot with nearest expiry
    const lots = mockBatchLots
      .filter((b) => b.stockItemId === stockItemId && b.expiryStatus !== 'expired')
      .sort(
        (a, b) =>
          new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
      );
    const fefoLot = lots[0];
    setIssueItems(
      issueItems.map((i) => {
        if (i.key !== key) return i;
        return {
          ...i,
          stockItemId,
          stockItemName: item?.name ?? '',
          unit: item?.unitLabel ?? '',
          unitPrice: item?.unitPrice ?? 0,
          lotNumber: fefoLot?.lotNumber ?? '',
          expiryDate: fefoLot?.expiryDate ?? '',
        };
      })
    );
  };

  const handleIssueQtyChange = (key: string, qty: number) => {
    setIssueItems(
      issueItems.map((i) => {
        if (i.key !== key) return i;
        return { ...i, quantity: qty, totalPrice: qty * i.unitPrice };
      })
    );
  };

  const issueFormColumns: ColumnsType<IssueFormItem> = [
    { title: '#', width: 50, render: (_, __, idx) => idx + 1 },
    {
      title: t('itemName'),
      key: 'item',
      width: 250,
      render: (_: unknown, record: IssueFormItem) => (
        <Select
          showSearch
          placeholder={t('selectItem')}
          value={record.stockItemId || undefined}
          onChange={(v) => handleItemSelectForIssue(record.key, v)}
          style={{ width: '100%' }}
          filterOption={(input, option) =>
            (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
          }
          options={mockStockItems
            .filter((s) => s.currentStock > 0)
            .map((s) => ({
              value: s.id,
              label: `${s.code} — ${s.name} (${t('currentStock')}: ${s.currentStock})`,
            }))}
        />
      ),
    },
    {
      title: t('lotNumber'),
      dataIndex: 'lotNumber',
      key: 'lotNumber',
      width: 130,
      render: (val: string) => (
        <Text style={{ fontFamily: 'monospace' }}>{val || '—'}</Text>
      ),
    },
    {
      title: t('expiryDate'),
      dataIndex: 'expiryDate',
      key: 'expiryDate',
      width: 120,
      render: (val: string) => (val ? formatDate(val) : '—'),
    },
    {
      title: t('quantity'),
      key: 'quantity',
      width: 100,
      render: (_: unknown, record: IssueFormItem) => (
        <InputNumber
          min={1}
          value={record.quantity || undefined}
          onChange={(v) => handleIssueQtyChange(record.key, v || 0)}
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: t('totalPrice'),
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      width: 120,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(val)}</Text>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: (_: unknown, record: IssueFormItem) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() =>
            setIssueItems(issueItems.filter((i) => i.key !== record.key))
          }
        />
      ),
    },
  ];

  const columns: ColumnsType<GoodsIssue> = [
    {
      title: t('issueCode'),
      dataIndex: 'code',
      key: 'code',
      width: 140,
      render: (code: string) => (
        <Text style={{ fontFamily: 'monospace', fontWeight: 500, color: '#1677ff' }}>
          {code}
        </Text>
      ),
    },
    {
      title: t('issueDate'),
      dataIndex: 'issueDate',
      key: 'issueDate',
      width: 110,
      render: (date: string) => formatDate(date),
    },
    {
      title: t('issueType'),
      dataIndex: 'issueType',
      key: 'issueType',
      width: 160,
      render: (type: GoodsIssueType) => <IssueTypeTag type={type} t={t} />,
    },
    {
      title: t('sourceWarehouse'),
      dataIndex: 'sourceWarehouseName',
      key: 'sourceWarehouseName',
      width: 130,
    },
    {
      title: t('destinationDepartment'),
      dataIndex: 'destinationDepartment',
      key: 'destinationDepartment',
      width: 150,
    },
    {
      title: t('totalItemCount'),
      dataIndex: 'totalItems',
      key: 'totalItems',
      width: 80,
      align: 'center',
    },
    {
      title: t('totalAmount'),
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 140,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(val)}</Text>
      ),
    },
    {
      title: tCommon('status'),
      dataIndex: 'status',
      key: 'status',
      width: 110,
      render: (status: GoodsIssueStatus) => (
        <IssueStatusTag status={status} t={t} />
      ),
    },
    {
      title: t('createdBy'),
      dataIndex: 'createdBy',
      key: 'createdBy',
      width: 130,
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 60,
      fixed: 'right',
      render: () => (
        <Button type="text" size="small" icon={<EyeOutlined />} />
      ),
    },
  ];

  const issueSummary = useMemo(() => {
    return {
      lines: issueItems.length,
      totalQty: issueItems.reduce((s, i) => s + i.quantity, 0),
      totalAmount: issueItems.reduce((s, i) => s + i.totalPrice, 0),
    };
  }, [issueItems]);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={t('issue')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('inventory'), href: '/inventory' },
          { title: t('issue') },
        ]}
      />

      {!showForm ? (
        <div className="flex flex-col gap-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <Space wrap>
              <Input
                placeholder={t('searchPlaceholder')}
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 280 }}
                allowClear
              />
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                style={{ width: 160 }}
                options={[
                  { value: 'all', label: t('allStatuses') },
                  { value: 'draft', label: t('statusDraft') },
                  { value: 'pending', label: t('statusPending') },
                  { value: 'approved', label: t('statusApproved') },
                  { value: 'issued', label: t('statusIssued') },
                  { value: 'cancelled', label: t('statusCancelled') },
                ]}
              />
            </Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setShowForm(true)}
            >
              {t('createIssue')}
            </Button>
          </div>

          <Table<GoodsIssue>
            columns={columns}
            dataSource={filtered}
            rowKey="id"
            pagination={{
              ...pagination,
              showSizeChanger: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} / ${total}`,
            }}
            onChange={(p) => setPagination(p)}
            scroll={{ x: 1300 }}
            size="middle"
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Alert
            message={t('fefoNote')}
            type="info"
            showIcon
            icon={<InfoCircleOutlined />}
          />

          <Card title={t('receiptInfo')} size="small">
            <Form layout="vertical">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Form.Item label={t('issueCode')}>
                  <Input
                    disabled
                    value="PX-2603-XXXX"
                    style={{ fontFamily: 'monospace' }}
                  />
                </Form.Item>
                <Form.Item label={t('issueDate')}>
                  <DatePicker
                    defaultValue={dayjs()}
                    format="DD/MM/YYYY"
                    style={{ width: '100%' }}
                  />
                </Form.Item>
                <Form.Item label={t('issueType')}>
                  <Select
                    placeholder={tCommon('selectPlaceholder')}
                    options={[
                      { value: 'patient_dispensing', label: t('issueTypePatient') },
                      { value: 'department_internal', label: t('issueTypeDepartment') },
                      { value: 'return_supplier', label: t('issueTypeReturn') },
                      { value: 'disposal', label: t('issueTypeDisposal') },
                      { value: 'other', label: t('issueTypeOther') },
                    ]}
                  />
                </Form.Item>
                <Form.Item label={t('sourceWarehouse')}>
                  <Select
                    placeholder={t('selectWarehouse')}
                    options={mockWarehouses.map((w) => ({
                      value: w.id,
                      label: w.name,
                    }))}
                  />
                </Form.Item>
                <Form.Item label={t('destinationDepartment')}>
                  <Input placeholder="Khoa/Phong..." />
                </Form.Item>
              </div>
              <Form.Item label={t('notes')}>
                <Input.TextArea rows={2} />
              </Form.Item>
            </Form>
          </Card>

          <Card
            title={t('receiptDetail')}
            size="small"
            extra={
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                onClick={handleAddIssueItem}
              >
                {t('addItem')}
              </Button>
            }
          >
            <Table<IssueFormItem>
              columns={issueFormColumns}
              dataSource={issueItems}
              rowKey="key"
              pagination={false}
              size="small"
              scroll={{ x: 800 }}
            />
          </Card>

          <Card title={t('summary')} size="small">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <Text type="secondary">{t('totalLines')}</Text>
                <div>
                  <Text strong style={{ fontSize: 18 }}>
                    {issueSummary.lines}
                  </Text>
                </div>
              </div>
              <div>
                <Text type="secondary">{t('totalQuantity')}</Text>
                <div>
                  <Text strong style={{ fontSize: 18 }}>
                    {issueSummary.totalQty.toLocaleString('vi-VN')}
                  </Text>
                </div>
              </div>
              <div>
                <Text type="secondary">{t('totalAmount')}</Text>
                <div>
                  <Text strong style={{ fontSize: 18, color: '#1677ff' }}>
                    {formatCurrency(issueSummary.totalAmount)}
                  </Text>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-end gap-3">
            <Button onClick={() => setShowForm(false)}>{tCommon('cancel')}</Button>
            <Button onClick={() => message.success(tCommon('savedSuccessfully'))}>
              {t('saveDraft')}
            </Button>
            <Button
              type="primary"
              onClick={() => message.success(tCommon('success'))}
            >
              {t('submitForApproval')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
