'use client';

import React from 'react';
import { Card, Tag, Button, Typography, Divider } from 'antd';
import {
  DollarOutlined,
  CalendarOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { PatientPayment, PaymentStatus } from '@/types/patientPortal';

const { Text } = Typography;

interface PaymentCardProps {
  payment: PatientPayment;
  onPay?: (id: string) => void;
}

function usePaymentStatusConfig() {
  const t = useTranslations('patientPortal.payments.status');
  const config: Record<PaymentStatus, { color: string; label: string }> = {
    unpaid: { color: 'red', label: t('unpaid') },
    processing: { color: 'orange', label: t('processing') },
    paid: { color: 'green', label: t('paid') },
    refunded: { color: 'default', label: t('refunded') },
  };
  return config;
}

function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PaymentCard({ payment, onPay }: PaymentCardProps) {
  const t = useTranslations('patientPortal.payments');
  const tMethod = useTranslations('patientPortal.payments.method');
  const statusConfig = usePaymentStatusConfig();
  const status = statusConfig[payment.status];

  const formattedDate = new Date(payment.date).toLocaleDateString('vi-VN');

  return (
    <Card
      className="mb-3 rounded-lg"
      styles={{ body: { padding: '16px' } }}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <Text strong className="text-base block">
            {payment.description}
          </Text>
          <div className="flex items-center gap-3 mt-1 text-sm">
            <span className="flex items-center gap-1 text-gray-500">
              <CalendarOutlined /> {formattedDate}
            </span>
            {payment.doctorName && (
              <span className="flex items-center gap-1 text-gray-500">
                <UserOutlined /> {payment.doctorName}
              </span>
            )}
          </div>
        </div>
        <Tag color={status.color}>{status.label}</Tag>
      </div>

      <Divider className="my-2" />

      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <Text type="secondary">{t('totalAmount')}</Text>
          <Text>{formatVND(payment.totalAmount)}</Text>
        </div>
        <div className="flex justify-between">
          <Text type="secondary">{t('insuranceCovered')}</Text>
          <Text className="text-green-600">-{formatVND(payment.insuranceCovered)}</Text>
        </div>
        <div className="flex justify-between pt-1 border-t border-gray-100">
          <Text strong>{t('patientAmount')}</Text>
          <Text strong className="text-lg text-red-600">
            {formatVND(payment.patientAmount)}
          </Text>
        </div>
      </div>

      {payment.status === 'paid' && payment.paymentMethod && (
        <div className="mt-2 text-xs text-gray-500">
          {tMethod(payment.paymentMethod)} | {t('invoiceCode')}: {payment.invoiceCode}
        </div>
      )}

      {payment.status === 'unpaid' && onPay && (
        <Button
          type="primary"
          block
          size="large"
          icon={<DollarOutlined />}
          onClick={() => onPay(payment.id)}
          className="mt-3"
          style={{ minHeight: 48, fontSize: 16 }}
        >
          {t('payNow', { amount: formatVND(payment.patientAmount) })}
        </Button>
      )}
    </Card>
  );
}
