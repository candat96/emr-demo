'use client';

import React from 'react';
import { Card, Typography, Statistic, Space } from 'antd';
import { QrcodeOutlined, LoadingOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/utils';

const { Text, Title } = Typography;
const { Countdown } = Statistic;

interface QRCodeDisplayProps {
  amount: number;
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  content?: string;
}

export function QRCodeDisplay({ amount, bankName, accountNumber, accountName, content }: QRCodeDisplayProps) {
  const t = useTranslations('billing');
  const deadline = Date.now() + 15 * 60 * 1000; // 15 minutes

  return (
    <div style={{ textAlign: 'center' }}>
      {/* QR Placeholder */}
      <Card
        style={{
          width: 260,
          height: 260,
          margin: '0 auto 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed #7C3AED',
          backgroundColor: '#F5F3FF',
        }}
      >
        <div>
          <QrcodeOutlined style={{ fontSize: 80, color: '#7C3AED' }} />
          <div style={{ marginTop: 8 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>VietQR</Text>
          </div>
          <Title level={4} style={{ margin: '8px 0 0', color: '#7C3AED', fontFamily: 'monospace' }}>
            {formatCurrency(amount)}
          </Title>
        </div>
      </Card>

      <Text type="secondary">{t('qrCode.scanInstruction')}</Text>

      {/* Bank info */}
      {bankName && (
        <Card size="small" style={{ marginTop: 16, textAlign: 'left' }}>
          <Space direction="vertical" size={4} style={{ width: '100%' }}>
            <div>
              <Text type="secondary">{t('qrCode.bankName')}: </Text>
              <Text strong>{bankName || 'Vietcombank'}</Text>
            </div>
            <div>
              <Text type="secondary">{t('qrCode.accountNumber')}: </Text>
              <Text strong copyable>{accountNumber || '1234567890'}</Text>
            </div>
            <div>
              <Text type="secondary">{t('qrCode.accountName')}: </Text>
              <Text strong>{accountName || 'BENH VIEN DA KHOA ABC'}</Text>
            </div>
            <div>
              <Text type="secondary">{t('qrCode.content')}: </Text>
              <Text strong copyable>{content || 'THANHTOAN INV-20260318-0001'}</Text>
            </div>
          </Space>
        </Card>
      )}

      {/* Countdown */}
      <div style={{ marginTop: 16 }}>
        <Space>
          <LoadingOutlined spin style={{ color: '#7C3AED' }} />
          <Text type="secondary">{t('qrCode.waiting')}</Text>
        </Space>
        <div style={{ marginTop: 4 }}>
          <Countdown value={deadline} format="mm:ss" valueStyle={{ fontSize: 14, color: '#7C3AED' }} />
        </div>
      </div>
    </div>
  );
}
