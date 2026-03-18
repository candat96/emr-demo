'use client';

import React from 'react';
import { Table, Tag, Button, Space, Tooltip, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';
import type { PrescriptionItem } from '@/types/pharmacy';

const { Text } = Typography;

interface PrescriptionTableProps {
  items: PrescriptionItem[];
  onRemove?: (itemId: string) => void;
  editable?: boolean;
}

export function PrescriptionTable({ items, onRemove, editable = false }: PrescriptionTableProps) {
  const t = useTranslations('pharmacy');

  const columns: ColumnsType<PrescriptionItem> = [
    {
      title: '#',
      key: 'index',
      width: 50,
      render: (_: unknown, __: PrescriptionItem, index: number) => index + 1,
    },
    {
      title: t('prescribeForm.drugName'),
      key: 'drugName',
      width: 220,
      render: (_: unknown, record: PrescriptionItem) => (
        <div>
          <Text strong>{record.drug.innName} {record.drug.strength}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.drug.tradeName} | {record.drug.formLabel}
          </Text>
          {record.drug.category === 'narcotic' && (
            <Tag color="red" style={{ marginLeft: 4 }}>{t('type.narcotic')}</Tag>
          )}
          {record.drug.category === 'psychotropic' && (
            <Tag color="purple" style={{ marginLeft: 4 }}>{t('type.psychotropic')}</Tag>
          )}
        </div>
      ),
    },
    {
      title: t('prescribeForm.dosage'),
      dataIndex: 'dosage',
      key: 'dosage',
      width: 100,
      render: (dosage: string) => <Text code>{dosage}</Text>,
    },
    {
      title: t('prescribeForm.frequency'),
      dataIndex: 'frequencyLabel',
      key: 'frequency',
      width: 120,
    },
    {
      title: t('prescribeForm.route'),
      dataIndex: 'routeLabel',
      key: 'route',
      width: 100,
    },
    {
      title: t('prescribeForm.timing'),
      dataIndex: 'timingLabel',
      key: 'timing',
      width: 100,
    },
    {
      title: t('prescribeForm.duration'),
      key: 'duration',
      width: 80,
      render: (_: unknown, record: PrescriptionItem) => `${record.durationDays} ${t('dispensingPage.minutes') === 'min' ? 'days' : 'ngay'}`,
    },
    {
      title: t('prescribeForm.quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      width: 80,
      render: (qty: number, record: PrescriptionItem) => (
        <Text strong>{qty} {record.drug.unitLabel}</Text>
      ),
    },
    {
      title: t('detail.totalAmount'),
      key: 'amount',
      width: 110,
      render: (_: unknown, record: PrescriptionItem) => formatCurrency(record.quantity * record.drug.price),
    },
    {
      title: t('prescribeForm.instructions'),
      dataIndex: 'instructions',
      key: 'instructions',
      ellipsis: true,
    },
  ];

  if (editable && onRemove) {
    columns.push({
      title: '',
      key: 'action',
      width: 50,
      render: (_: unknown, record: PrescriptionItem) => (
        <Tooltip title={t('actions.removeDrug')}>
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onRemove(record.id)}
            size="small"
          />
        </Tooltip>
      ),
    });
  }

  return (
    <Table<PrescriptionItem>
      columns={columns}
      dataSource={items}
      rowKey="id"
      pagination={false}
      size="small"
      scroll={{ x: 1100 }}
      summary={() => {
        if (items.length === 0) return null;
        const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.drug.price, 0);
        return (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0} colSpan={8} align="right">
              <Text strong>{t('detail.totalAmount')}:</Text>
            </Table.Summary.Cell>
            <Table.Summary.Cell index={1}>
              <Text strong type="danger">{formatCurrency(totalAmount)}</Text>
            </Table.Summary.Cell>
            <Table.Summary.Cell index={2} colSpan={editable ? 2 : 1} />
          </Table.Summary.Row>
        );
      }}
    />
  );
}
