'use client';

import React from 'react';
import { Card, Divider, Typography, Space } from 'antd';
import { useTranslations } from 'next-intl';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import type { Invoice } from '@/types/billing';

const { Text, Title } = Typography;

interface ReceiptPreviewProps {
  invoice: Invoice;
}

export function ReceiptPreview({ invoice }: ReceiptPreviewProps) {
  const t = useTranslations('billing');

  return (
    <Card
      style={{
        width: 300,
        fontFamily: 'monospace',
        fontSize: 12,
        margin: '0 auto',
        border: '1px dashed #d9d9d9',
      }}
      bodyStyle={{ padding: 16 }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <Title level={5} style={{ margin: 0, fontSize: 14 }}>
          {t('receipt.hospitalName')}
        </Title>
        <Text style={{ fontSize: 11 }}>{t('receipt.hospitalAddress')}</Text>
        <Divider dashed style={{ margin: '8px 0' }} />
        <Title level={5} style={{ margin: 0, fontSize: 13 }}>
          {t('receipt.title')}
        </Title>
        <div>
          <Text style={{ fontSize: 11 }}>{t('receipt.invoiceNumber')}: {invoice.invoiceNumber}</Text>
        </div>
      </div>

      {/* Patient info */}
      <div style={{ marginBottom: 8 }}>
        <div><Text>{t('receipt.patient')}: {invoice.patientName}</Text></div>
        <div><Text>{t('receipt.mrn')}: {invoice.patientMrn}</Text></div>
        {invoice.hasBhyt && (
          <div><Text>{t('receipt.bhytCard')}: {invoice.bhytCardNumber}</Text></div>
        )}
      </div>

      <Divider dashed style={{ margin: '8px 0' }} />

      {/* Items */}
      <div style={{ marginBottom: 8 }}>
        {invoice.items.map((item, idx) => (
          <div key={item.id} style={{ marginBottom: 4 }}>
            <div>
              <Text>{idx + 1}. {item.serviceName}</Text>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 16 }}>
              <Text>{item.quantity} x {formatCurrency(item.unitPrice)}</Text>
              <Text>{formatCurrency(item.totalPrice)}</Text>
            </div>
          </div>
        ))}
      </div>

      <Divider dashed style={{ margin: '8px 0' }} />

      {/* Summary */}
      <Space direction="vertical" size={2} style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Text>{t('receipt.subtotal')}:</Text>
          <Text>{formatCurrency(invoice.totalAmount)}</Text>
        </div>
        {invoice.hasBhyt && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text>{t('receipt.bhytPays')}:</Text>
            <Text style={{ color: '#16A34A' }}>-{formatCurrency(invoice.bhytTotalAmount)}</Text>
          </div>
        )}
        {invoice.discountAmount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text>{t('receipt.discount')}:</Text>
            <Text style={{ color: '#DC2626' }}>-{formatCurrency(invoice.discountAmount)}</Text>
          </div>
        )}
        {invoice.depositAmount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text>{t('receipt.deposit')}:</Text>
            <Text>-{formatCurrency(invoice.depositAmount)}</Text>
          </div>
        )}
      </Space>

      <Divider dashed style={{ margin: '8px 0' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Text strong style={{ fontSize: 14 }}>{t('receipt.total')}:</Text>
        <Text strong style={{ fontSize: 14 }}>{formatCurrency(invoice.patientTotalAmount)}</Text>
      </div>

      {/* Payment info */}
      {invoice.payments.length > 0 && (
        <div style={{ marginTop: 8 }}>
          {invoice.payments.map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text>{t(`paymentMethod.${p.method}`)}:</Text>
              <Text>{formatCurrency(p.amount)}</Text>
            </div>
          ))}
          {invoice.payments[0]?.cashGiven && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{t('receipt.cashGiven')}:</Text>
                <Text>{formatCurrency(invoice.payments[0].cashGiven)}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{t('receipt.change')}:</Text>
                <Text>{formatCurrency(invoice.payments[0].cashChange ?? 0)}</Text>
              </div>
            </>
          )}
        </div>
      )}

      <Divider dashed style={{ margin: '8px 0' }} />

      {/* Footer */}
      <div style={{ textAlign: 'center' }}>
        <div><Text style={{ fontSize: 11 }}>{t('receipt.time')}: {formatDateTime(invoice.paidAt ?? invoice.createdAt)}</Text></div>
        <div><Text style={{ fontSize: 11 }}>{t('receipt.cashier')}: {invoice.createdBy}</Text></div>
        <div style={{ marginTop: 8 }}>
          <Text style={{ fontSize: 11 }} type="secondary">{t('receipt.thankYou')}</Text>
        </div>
      </div>
    </Card>
  );
}
