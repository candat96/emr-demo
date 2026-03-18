'use client';

import React from 'react';
import { Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';
import type { InvoiceItem, ServiceCategory } from '@/types/billing';

const { Text } = Typography;

interface InvoiceTableProps {
  items: InvoiceItem[];
  hasBhyt: boolean;
  totalAmount: number;
  discountAmount: number;
  bhytTotalAmount: number;
  patientTotalAmount: number;
  depositAmount?: number;
}

const categoryColors: Record<ServiceCategory, string> = {
  consultation: 'blue',
  laboratory: 'cyan',
  imaging: 'geekblue',
  procedure: 'orange',
  surgery: 'red',
  bed: 'green',
  nursing: 'lime',
  supply: 'default',
  drug: 'purple',
  other: 'default',
};

export function InvoiceTable({
  items,
  hasBhyt,
  totalAmount,
  discountAmount,
  bhytTotalAmount,
  patientTotalAmount,
  depositAmount = 0,
}: InvoiceTableProps) {
  const t = useTranslations('billing');

  const columns: ColumnsType<InvoiceItem> = [
    {
      title: '#',
      key: 'index',
      width: 50,
      align: 'center',
      render: (_: unknown, __: InvoiceItem, index: number) => index + 1,
    },
    {
      title: t('invoiceTable.service'),
      key: 'service',
      width: 280,
      render: (_: unknown, record: InvoiceItem) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.serviceName}</div>
          <Tag color={categoryColors[record.serviceCategory]} style={{ fontSize: 11 }}>
            {t(`serviceCategory.${record.serviceCategory}`)}
          </Tag>
        </div>
      ),
    },
    {
      title: t('invoiceTable.quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      width: 80,
      align: 'center',
    },
    {
      title: t('invoiceTable.unitPrice'),
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      width: 130,
      align: 'right',
      render: (price: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(price)}</Text>
      ),
    },
    {
      title: t('invoiceTable.totalPrice'),
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      width: 140,
      align: 'right',
      render: (price: number) => (
        <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(price)}</Text>
      ),
    },
    ...(hasBhyt
      ? [
          {
            title: t('invoiceTable.bhytAmount'),
            dataIndex: 'bhytAmount' as const,
            key: 'bhytAmount',
            width: 130,
            align: 'right' as const,
            render: (amount: number, record: InvoiceItem) =>
              record.bhytCovered ? (
                <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>
                  {formatCurrency(amount)}
                </Text>
              ) : (
                <Text type="secondary">-</Text>
              ),
          },
          {
            title: t('invoiceTable.patientAmount'),
            dataIndex: 'patientAmount' as const,
            key: 'patientAmount',
            width: 130,
            align: 'right' as const,
            render: (amount: number) => (
              <Text strong style={{ fontFamily: 'monospace', color: '#1677ff' }}>
                {formatCurrency(amount)}
              </Text>
            ),
          },
        ]
      : []),
  ];

  return (
    <div>
      <Table<InvoiceItem>
        columns={columns}
        dataSource={items}
        rowKey="id"
        pagination={false}
        size="small"
        bordered
        summary={() => (
          <Table.Summary>
            <Table.Summary.Row>
              <Table.Summary.Cell index={0} colSpan={hasBhyt ? 4 : 3} align="right">
                <Text strong>{t('invoiceTable.subtotal')}</Text>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={1} align="right">
                <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(totalAmount)}</Text>
              </Table.Summary.Cell>
              {hasBhyt && (
                <>
                  <Table.Summary.Cell index={2} align="right">
                    <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(bhytTotalAmount)}</Text>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={3} align="right">
                    <Text strong style={{ fontFamily: 'monospace', color: '#1677ff' }}>{formatCurrency(patientTotalAmount)}</Text>
                  </Table.Summary.Cell>
                </>
              )}
            </Table.Summary.Row>
            {discountAmount > 0 && (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={hasBhyt ? 6 : 4} align="right">
                  <Text>{t('invoiceTable.discount')}</Text>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="right">
                  <Text style={{ fontFamily: 'monospace', color: '#DC2626' }}>-{formatCurrency(discountAmount)}</Text>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            )}
            {depositAmount > 0 && (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={hasBhyt ? 6 : 4} align="right">
                  <Text>{t('invoiceTable.deposit')}</Text>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="right">
                  <Text style={{ fontFamily: 'monospace', color: '#CA8A04' }}>-{formatCurrency(depositAmount)}</Text>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            )}
            <Table.Summary.Row style={{ backgroundColor: '#f0f5ff' }}>
              <Table.Summary.Cell index={0} colSpan={hasBhyt ? 6 : 4} align="right">
                <Text strong style={{ fontSize: 16 }}>{t('invoiceTable.patientMustPay')}</Text>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={1} align="right">
                <Text strong style={{ fontSize: 18, fontFamily: 'monospace', color: '#1677ff' }}>
                  {formatCurrency(patientTotalAmount - depositAmount)}
                </Text>
              </Table.Summary.Cell>
            </Table.Summary.Row>
          </Table.Summary>
        )}
      />
    </div>
  );
}
