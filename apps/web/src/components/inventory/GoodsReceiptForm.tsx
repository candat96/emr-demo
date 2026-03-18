'use client';

import React, { useState, useMemo } from 'react';
import {
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Button,
  Table,
  Card,
  Space,
  Typography,
  Divider,
  message,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  DeleteOutlined,
  BarcodeOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';
import { mockSuppliers, mockWarehouses, mockStockItems } from '@/mocks/inventory';
import type { GoodsReceiptItem } from '@/types/inventory';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

interface ReceiptFormItem extends GoodsReceiptItem {
  key: string;
}

export function GoodsReceiptForm() {
  const t = useTranslations('inventory');
  const tCommon = useTranslations('common');
  const [form] = Form.useForm();
  const [items, setItems] = useState<ReceiptFormItem[]>([]);
  const [counter, setCounter] = useState(1);

  const handleAddItem = () => {
    const newItem: ReceiptFormItem = {
      key: `item-${counter}`,
      id: `new-${counter}`,
      stockItemId: '',
      stockItemName: '',
      stockItemCode: '',
      unit: '',
      lotNumber: '',
      manufacturingDate: '',
      expiryDate: '',
      quantity: 0,
      unitPrice: 0,
      totalPrice: 0,
      expiryStatus: 'normal',
    };
    setItems([...items, newItem]);
    setCounter(counter + 1);
  };

  const handleRemoveItem = (key: string) => {
    setItems(items.filter((item) => item.key !== key));
  };

  const handleItemChange = (
    key: string,
    field: keyof ReceiptFormItem,
    value: string | number
  ) => {
    setItems(
      items.map((item) => {
        if (item.key !== key) return item;
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.totalPrice = (updated.quantity || 0) * (updated.unitPrice || 0);
        }
        if (field === 'stockItemId') {
          const found = mockStockItems.find((s) => s.id === value);
          if (found) {
            updated.stockItemName = found.name;
            updated.stockItemCode = found.code;
            updated.unit = found.unitLabel;
          }
        }
        return updated;
      })
    );
  };

  const summary = useMemo(() => {
    const totalLines = items.length;
    const totalQty = items.reduce((sum, i) => sum + (i.quantity || 0), 0);
    const totalAmount = items.reduce((sum, i) => sum + (i.totalPrice || 0), 0);
    return { totalLines, totalQty, totalAmount };
  }, [items]);

  const handleSaveDraft = () => {
    message.success(tCommon('savedSuccessfully'));
  };

  const handleSubmit = () => {
    message.success(t('submitForApproval') + ' - ' + tCommon('success'));
  };

  const itemColumns: ColumnsType<ReceiptFormItem> = [
    {
      title: '#',
      width: 50,
      render: (_, __, index) => index + 1,
    },
    {
      title: t('itemName'),
      dataIndex: 'stockItemId',
      key: 'stockItemId',
      width: 250,
      render: (val: string, record: ReceiptFormItem) => (
        <Select
          showSearch
          placeholder={t('selectItem')}
          value={val || undefined}
          onChange={(v) => handleItemChange(record.key, 'stockItemId', v)}
          style={{ width: '100%' }}
          filterOption={(input, option) =>
            (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
          }
          options={mockStockItems.map((s) => ({
            value: s.id,
            label: `${s.code} — ${s.name}`,
          }))}
        />
      ),
    },
    {
      title: t('lotNumber'),
      dataIndex: 'lotNumber',
      key: 'lotNumber',
      width: 130,
      render: (val: string, record: ReceiptFormItem) => (
        <Input
          value={val}
          onChange={(e) =>
            handleItemChange(record.key, 'lotNumber', e.target.value)
          }
          placeholder="LOT-XXX"
          style={{ fontFamily: 'monospace' }}
        />
      ),
    },
    {
      title: t('expiryDate'),
      dataIndex: 'expiryDate',
      key: 'expiryDate',
      width: 150,
      render: (val: string, record: ReceiptFormItem) => (
        <DatePicker
          value={val ? dayjs(val) : null}
          onChange={(d) =>
            handleItemChange(
              record.key,
              'expiryDate',
              d ? d.format('YYYY-MM-DD') : ''
            )
          }
          format="DD/MM/YYYY"
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: t('quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (val: number, record: ReceiptFormItem) => (
        <InputNumber
          min={1}
          value={val || undefined}
          onChange={(v) => handleItemChange(record.key, 'quantity', v || 0)}
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: t('unitPrice'),
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      width: 130,
      render: (val: number, record: ReceiptFormItem) => (
        <InputNumber
          min={0}
          value={val || undefined}
          onChange={(v) => handleItemChange(record.key, 'unitPrice', v || 0)}
          formatter={(v) =>
            `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
          }
          parser={(v) => Number((v ?? '').replace(/,/g, ''))}
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: t('totalPrice'),
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      width: 130,
      render: (val: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(val)}</Text>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: (_: unknown, record: ReceiptFormItem) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleRemoveItem(record.key)}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header Info */}
      <Card title={t('receiptInfo')} size="small">
        <Form form={form} layout="vertical">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Form.Item label={t('receiptCode')}>
              <Input disabled value="PN-2603-XXXX" style={{ fontFamily: 'monospace' }} />
            </Form.Item>
            <Form.Item label={t('receiptDate')}>
              <DatePicker
                defaultValue={dayjs()}
                format="DD/MM/YYYY"
                style={{ width: '100%' }}
              />
            </Form.Item>
            <Form.Item label={t('warehouse')}>
              <Select
                placeholder={t('selectWarehouse')}
                options={mockWarehouses.map((w) => ({
                  value: w.id,
                  label: w.name,
                }))}
              />
            </Form.Item>
            <Form.Item label={t('supplier')}>
              <Select
                showSearch
                placeholder={t('selectSupplier')}
                filterOption={(input, option) =>
                  (option?.label ?? '')
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                options={mockSuppliers.map((s) => ({
                  value: s.id,
                  label: s.name,
                }))}
              />
            </Form.Item>
            <Form.Item label={t('invoiceNumber')}>
              <Input placeholder="HD-XXX-XXXX" />
            </Form.Item>
            <Form.Item label={t('purchaseOrderCode')}>
              <Input placeholder="PO-XXXX-XXXX" />
            </Form.Item>
          </div>
          <Form.Item label={t('notes')}>
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>
      </Card>

      {/* Detail Items */}
      <Card
        title={t('receiptDetail')}
        size="small"
        extra={
          <Space>
            <Button icon={<BarcodeOutlined />}>{t('scanBarcode')}</Button>
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={handleAddItem}
            >
              {t('addItem')}
            </Button>
          </Space>
        }
      >
        <Table<ReceiptFormItem>
          columns={itemColumns}
          dataSource={items}
          rowKey="key"
          pagination={false}
          size="small"
          scroll={{ x: 900 }}
          locale={{ emptyText: t('addItem') }}
        />
      </Card>

      {/* Summary */}
      <Card title={t('summary')} size="small">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <Text type="secondary">{t('totalLines')}</Text>
            <div>
              <Text strong style={{ fontSize: 18 }}>
                {summary.totalLines}
              </Text>
            </div>
          </div>
          <div>
            <Text type="secondary">{t('totalQuantity')}</Text>
            <div>
              <Text strong style={{ fontSize: 18 }}>
                {summary.totalQty.toLocaleString('vi-VN')}
              </Text>
            </div>
          </div>
          <div>
            <Text type="secondary">{t('totalAmount')}</Text>
            <div>
              <Text strong style={{ fontSize: 18, color: '#1677ff' }}>
                {formatCurrency(summary.totalAmount)}
              </Text>
            </div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button>{tCommon('cancel')}</Button>
        <Button onClick={handleSaveDraft}>{t('saveDraft')}</Button>
        <Button type="primary" onClick={handleSubmit}>
          {t('submitForApproval')}
        </Button>
      </div>
    </div>
  );
}
