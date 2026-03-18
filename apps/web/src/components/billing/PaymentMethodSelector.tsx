'use client';

import React from 'react';
import { Radio, Space, Typography } from 'antd';
import {
  DollarOutlined,
  CreditCardOutlined,
  QrcodeOutlined,
  BankOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { PaymentMethod } from '@/types/billing';

const { Text } = Typography;

interface PaymentMethodSelectorProps {
  value?: PaymentMethod;
  onChange?: (method: PaymentMethod) => void;
}

interface MethodOption {
  value: PaymentMethod;
  icon: React.ReactNode;
  color: string;
}

const methods: MethodOption[] = [
  { value: 'cash', icon: <DollarOutlined />, color: '#16A34A' },
  { value: 'card', icon: <CreditCardOutlined />, color: '#2563EB' },
  { value: 'qr_code', icon: <QrcodeOutlined />, color: '#7C3AED' },
  { value: 'transfer', icon: <BankOutlined />, color: '#0891B2' },
  { value: 'momo', icon: <WalletOutlined />, color: '#A50064' },
  { value: 'vnpay', icon: <WalletOutlined />, color: '#005BAA' },
  { value: 'zalopay', icon: <WalletOutlined />, color: '#008FE5' },
];

export function PaymentMethodSelector({ value, onChange }: PaymentMethodSelectorProps) {
  const t = useTranslations('billing');

  return (
    <Radio.Group
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      style={{ width: '100%' }}
    >
      <Space wrap size={[12, 12]}>
        {methods.map((method) => (
          <Radio.Button
            key={method.value}
            value={method.value}
            style={{
              height: 72,
              width: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderColor: value === method.value ? method.color : undefined,
              color: value === method.value ? method.color : undefined,
              backgroundColor: value === method.value ? `${method.color}08` : undefined,
            }}
          >
            <div style={{ fontSize: 24, lineHeight: 1, marginBottom: 4, color: value === method.value ? method.color : undefined }}>
              {method.icon}
            </div>
            <Text style={{ fontSize: 11, color: value === method.value ? method.color : undefined }}>
              {t(`paymentMethod.${method.value}`)}
            </Text>
          </Radio.Button>
        ))}
      </Space>
    </Radio.Group>
  );
}
