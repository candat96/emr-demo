'use client';

import React, { useState, useMemo } from 'react';
import { InputNumber, Space, Button, Typography, Divider, Alert } from 'antd';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';

const { Text, Title } = Typography;

interface CashPaymentFormProps {
  amountDue: number;
  onConfirm: (cashGiven: number, cashChange: number) => void;
}

const quickAmounts = [100000, 200000, 500000, 1000000, 2000000];

export function CashPaymentForm({ amountDue, onConfirm }: CashPaymentFormProps) {
  const t = useTranslations('billing');
  const [cashGiven, setCashGiven] = useState<number | null>(null);

  const cashChange = useMemo(() => {
    if (cashGiven === null || cashGiven < amountDue) return 0;
    return cashGiven - amountDue;
  }, [cashGiven, amountDue]);

  const isValid = cashGiven !== null && cashGiven >= amountDue;

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Text strong>{t('cashForm.amountDue')}</Text>
        <Title level={3} style={{ margin: '4px 0', color: '#1677ff', fontFamily: 'monospace' }}>
          {formatCurrency(amountDue)}
        </Title>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Text strong>{t('cashForm.cashGiven')}</Text>
        <InputNumber
          style={{ width: '100%', marginTop: 4 }}
          size="large"
          min={0}
          step={1000}
          value={cashGiven}
          onChange={(val) => setCashGiven(val)}
          formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          parser={(value) => Number(value?.replace(/,/g, '') ?? 0)}
          addonAfter="\u0111"
          autoFocus
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <Text type="secondary">{t('cashForm.quickAmount')}</Text>
        <div style={{ marginTop: 8 }}>
          <Space wrap>
            <Button size="small" onClick={() => setCashGiven(amountDue)}>
              {t('cashForm.exactAmount')}
            </Button>
            {quickAmounts.map((amount) => (
              <Button key={amount} size="small" onClick={() => setCashGiven(amount)}>
                {formatCurrency(amount)}
              </Button>
            ))}
          </Space>
        </div>
      </div>

      <Divider />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Text strong style={{ fontSize: 16 }}>{t('cashForm.change')}</Text>
        <Title level={3} style={{ margin: 0, color: cashChange > 0 ? '#16A34A' : undefined, fontFamily: 'monospace' }}>
          {formatCurrency(cashChange)}
        </Title>
      </div>

      {cashGiven !== null && cashGiven < amountDue && (
        <Alert
          type="warning"
          message={t('cashForm.insufficientAmount')}
          style={{ marginBottom: 16 }}
        />
      )}

      <Button
        type="primary"
        size="large"
        block
        disabled={!isValid}
        onClick={() => onConfirm(cashGiven ?? 0, cashChange)}
      >
        {t('cashForm.confirmPayment')}
      </Button>
    </div>
  );
}
