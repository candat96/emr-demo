'use client';

import React, { useState } from 'react';
import { Modal, Button, Typography, Space, Alert, Divider } from 'antd';
import { WarningOutlined, ExclamationCircleFilled } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { LabResult } from '@/types/laboratory';

const { Text, Title } = Typography;

interface CriticalValueAlertProps {
  results: LabResult[];
  patientName: string;
  orderCode: string;
  open: boolean;
  onAcknowledge: () => void;
}

export function CriticalValueAlert({
  results,
  patientName,
  orderCode,
  open,
  onAcknowledge,
}: CriticalValueAlertProps) {
  const t = useTranslations('laboratory');
  const [confirmed, setConfirmed] = useState(false);

  const criticalResults = results.filter((r) => r.isCritical);

  const handleAcknowledge = () => {
    setConfirmed(false);
    onAcknowledge();
  };

  return (
    <Modal
      open={open}
      closable={false}
      maskClosable={false}
      keyboard={false}
      centered
      width={560}
      title={
        <Space>
          <ExclamationCircleFilled style={{ color: '#DC2626', fontSize: 20 }} />
          <span style={{ color: '#DC2626', fontWeight: 700 }}>
            {t('criticalAlert.title')}
          </span>
        </Space>
      }
      footer={
        <div style={{ textAlign: 'center' }}>
          {!confirmed ? (
            <Button
              type="primary"
              danger
              size="large"
              icon={<WarningOutlined />}
              onClick={() => setConfirmed(true)}
              style={{ minWidth: 200 }}
            >
              {t('criticalAlert.confirmRead')}
            </Button>
          ) : (
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text type="danger" strong>
                {t('criticalAlert.confirmPrompt')}
              </Text>
              <Button
                type="primary"
                danger
                size="large"
                onClick={handleAcknowledge}
                style={{ minWidth: 200 }}
              >
                {t('criticalAlert.acknowledge')}
              </Button>
            </Space>
          )}
        </div>
      }
    >
      <Alert
        type="error"
        banner
        message={t('criticalAlert.warningMessage')}
        style={{ marginBottom: 16 }}
      />

      <Space direction="vertical" style={{ width: '100%' }} size={8}>
        <Text>
          <Text strong>{t('criticalAlert.patient')}:</Text> {patientName}
        </Text>
        <Text>
          <Text strong>{t('criticalAlert.orderCode')}:</Text> {orderCode}
        </Text>
      </Space>

      <Divider style={{ margin: '12px 0' }} />

      <Title level={5} style={{ color: '#DC2626', margin: 0 }}>
        {t('criticalAlert.criticalValues')}
      </Title>

      <div style={{ marginTop: 12 }}>
        {criticalResults.map((r) => (
          <div
            key={r.id}
            style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: 6,
              padding: '10px 14px',
              marginBottom: 8,
            }}
          >
            <Space direction="vertical" size={2} style={{ width: '100%' }}>
              <Text strong style={{ color: '#991B1B', fontSize: 15 }}>
                {r.testName}
              </Text>
              <Space size={16}>
                <Text style={{ color: '#DC2626', fontSize: 18, fontWeight: 700 }}>
                  {r.value} {r.unit}
                </Text>
                <Text type="secondary">
                  {t('criticalAlert.refRange')}: {r.referenceRange.low} - {r.referenceRange.high} {r.unit}
                </Text>
              </Space>
              <Text type="danger" strong>
                {r.interpretation === 'LL'
                  ? t('interpretation.criticalLow')
                  : t('interpretation.criticalHigh')}
              </Text>
            </Space>
          </div>
        ))}
      </div>
    </Modal>
  );
}
