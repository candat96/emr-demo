'use client';

import React, { useState, useMemo } from 'react';
import { Typography, Segmented, Button, Empty, Modal, List, Card } from 'antd';
import {
  DollarOutlined,
  SafetyCertificateOutlined,
  WalletOutlined,
  CreditCardOutlined,
  BankOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PaymentCard } from '@/components/patient-portal/PaymentCard';
import { mockPatientPayments } from '@/mocks/patientPortalData';
import type { PaymentMethod } from '@/types/patientPortal';

const { Text } = Typography;

type TabKey = 'unpaid' | 'paid';

function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

interface PaymentMethodItem {
  key: PaymentMethod;
  icon: React.ReactNode;
}

const paymentMethods: PaymentMethodItem[] = [
  { key: 'momo', icon: <WalletOutlined className="text-pink-500" /> },
  { key: 'vnpay', icon: <CreditCardOutlined className="text-blue-600" /> },
  { key: 'zalopay', icon: <WalletOutlined className="text-blue-400" /> },
  { key: 'visa', icon: <CreditCardOutlined className="text-gray-600" /> },
  { key: 'bank_transfer', icon: <BankOutlined className="text-green-600" /> },
];

export default function PatientPaymentsPage() {
  const t = useTranslations('patientPortal.payments');
  const tMethod = useTranslations('patientPortal.payments.method');
  const [activeTab, setActiveTab] = useState<TabKey>('unpaid');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  const unpaidPayments = useMemo(
    () => mockPatientPayments.filter((p) => p.status === 'unpaid'),
    [],
  );

  const paidPayments = useMemo(
    () => mockPatientPayments.filter((p) => p.status === 'paid' || p.status === 'refunded'),
    [],
  );

  const currentList = activeTab === 'unpaid' ? unpaidPayments : paidPayments;

  const unpaidTotal = unpaidPayments.reduce((sum, p) => sum + p.patientAmount, 0);

  const handlePay = (_id: string) => {
    setPaymentModalOpen(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      <PageHeader title={t('title')} />

      <Segmented
        value={activeTab}
        onChange={(val) => setActiveTab(val as TabKey)}
        options={[
          {
            label: `${t('unpaid')} (${unpaidPayments.length})`,
            value: 'unpaid',
          },
          { label: t('paid'), value: 'paid' },
        ]}
        block
        size="large"
        className="mb-4"
      />

      {currentList.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Text type="secondary" className="text-base">
              {t('noPayments')}
            </Text>
          }
        />
      ) : (
        <>
          {currentList.map((payment) => (
            <PaymentCard
              key={payment.id}
              payment={payment}
              onPay={payment.status === 'unpaid' ? handlePay : undefined}
            />
          ))}

          {activeTab === 'unpaid' && unpaidPayments.length > 1 && (
            <Button
              type="primary"
              block
              size="large"
              icon={<DollarOutlined />}
              onClick={() => setPaymentModalOpen(true)}
              style={{ minHeight: 56, fontSize: 18 }}
              className="mt-4"
            >
              {t('payAll', { amount: formatVND(unpaidTotal) })}
            </Button>
          )}
        </>
      )}

      {/* Payment Method Modal */}
      <Modal
        open={paymentModalOpen}
        onCancel={() => setPaymentModalOpen(false)}
        footer={null}
        title={t('selectPaymentMethod')}
        centered
      >
        <List
          dataSource={paymentMethods}
          renderItem={(item) => (
            <List.Item
              className="cursor-pointer hover:bg-gray-50 rounded-lg px-3"
              onClick={() => setPaymentModalOpen(false)}
              style={{ minHeight: 56 }}
            >
              <div className="flex items-center gap-3 w-full">
                <span className="text-xl">{item.icon}</span>
                <Text className="flex-1 text-base">{tMethod(item.key)}</Text>
                <RightOutlined className="text-gray-400" />
              </div>
            </List.Item>
          )}
        />
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100 justify-center">
          <SafetyCertificateOutlined className="text-green-500" />
          <Text type="secondary" className="text-xs">
            {t('securePayment')}
          </Text>
        </div>
      </Modal>
    </div>
  );
}
