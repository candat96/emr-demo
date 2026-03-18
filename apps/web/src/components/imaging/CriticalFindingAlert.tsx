'use client';

import React, { useState } from 'react';
import { Alert, Button, Modal, Checkbox, Typography, Space, Descriptions } from 'antd';
import { WarningOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { CriticalFinding } from '@/types/imaging';
import { CRITICAL_FINDING_TYPES } from '@/types/imaging';
import { formatDateTime } from '@/lib/utils';

const { Text, Title } = Typography;

interface CriticalFindingAlertProps {
  findings: CriticalFinding[];
  patientName: string;
  orderCode: string;
}

export function CriticalFindingAlert({ findings, patientName, orderCode }: CriticalFindingAlertProps) {
  const t = useTranslations('imaging');
  const [modalOpen, setModalOpen] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  if (findings.length === 0) return null;

  const allAcknowledged = findings.every((f) => f.acknowledgedAt);

  return (
    <>
      <Alert
        type="error"
        banner
        showIcon
        icon={<WarningOutlined style={{ fontSize: 20 }} />}
        message={
          <Space>
            <Text strong style={{ color: '#DC2626', fontSize: 15 }}>
              {t('criticalFinding.title')}
            </Text>
          </Space>
        }
        description={
          <div>
            {findings.map((f) => (
              <div key={f.id} style={{ marginBottom: 8 }}>
                <Text strong>{CRITICAL_FINDING_TYPES[f.type]?.labelVi ?? f.type}: </Text>
                <Text>{f.description}</Text>
                {f.acknowledgedAt && (
                  <div style={{ marginTop: 4 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {t('criticalFinding.acknowledgedBy')}: {f.acknowledgedBy} - {formatDateTime(f.acknowledgedAt)}
                    </Text>
                  </div>
                )}
              </div>
            ))}
            {!allAcknowledged && (
              <Button
                type="primary"
                danger
                size="small"
                icon={<ExclamationCircleOutlined />}
                onClick={() => setModalOpen(true)}
                style={{ marginTop: 8 }}
              >
                {t('criticalFinding.acknowledge')}
              </Button>
            )}
          </div>
        }
        style={{
          borderLeft: '4px solid #DC2626',
          marginBottom: 16,
          animation: !allAcknowledged ? 'pulse 2s ease-in-out infinite' : undefined,
        }}
      />

      <Modal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        title={
          <Space>
            <WarningOutlined style={{ color: '#DC2626' }} />
            <span style={{ color: '#DC2626' }}>{t('criticalFinding.title')}</span>
          </Space>
        }
        footer={[
          <Button key="cancel" onClick={() => setModalOpen(false)}>
            {t('criticalFinding.cancel')}
          </Button>,
          <Button
            key="ack"
            type="primary"
            danger
            disabled={!acknowledged || !confirmed}
            onClick={() => setModalOpen(false)}
          >
            {t('criticalFinding.acknowledgeConfirm')}
          </Button>,
        ]}
        closable={false}
        maskClosable={false}
      >
        <Alert
          type="error"
          message={t('criticalFinding.warningMessage')}
          style={{ marginBottom: 16 }}
        />
        <Descriptions column={1} size="small" style={{ marginBottom: 16 }}>
          <Descriptions.Item label={t('criticalFinding.patient')}>
            <Text strong>{patientName}</Text>
          </Descriptions.Item>
          <Descriptions.Item label={t('criticalFinding.orderCode')}>
            <Text code>{orderCode}</Text>
          </Descriptions.Item>
        </Descriptions>
        <Title level={5}>{t('criticalFinding.criticalValues')}</Title>
        {findings.map((f) => (
          <Alert
            key={f.id}
            type="error"
            message={CRITICAL_FINDING_TYPES[f.type]?.labelVi ?? f.type}
            description={f.description}
            style={{ marginBottom: 8 }}
          />
        ))}
        <div style={{ marginTop: 16 }}>
          <Checkbox checked={acknowledged} onChange={(e) => setAcknowledged(e.target.checked)}>
            {t('criticalFinding.confirmRead')}
          </Checkbox>
        </div>
        {acknowledged && (
          <div style={{ marginTop: 8 }}>
            <Checkbox checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)}>
              {t('criticalFinding.confirmPrompt')}
            </Checkbox>
          </div>
        )}
      </Modal>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.3); }
          50% { box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.3); }
        }
      `}</style>
    </>
  );
}
