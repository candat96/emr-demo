'use client';

import React from 'react';
import { Modal, Typography, Space, Tag, Divider, Button, Alert } from 'antd';
import {
  WarningOutlined,
  CheckCircleOutlined,
  UserOutlined,
  MedicineBoxOutlined,
  EnvironmentOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { SurgeryCase } from '@/types/surgery';

const { Title, Text } = Typography;

interface TimeOutConfirmationProps {
  open: boolean;
  surgeryCase: SurgeryCase;
  onConfirm: () => void;
  onCancel: () => void;
}

export function TimeOutConfirmation({
  open,
  surgeryCase,
  onConfirm,
  onCancel,
}: TimeOutConfirmationProps) {
  const t = useTranslations('surgery');

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      width={700}
      centered
      closable={false}
      maskClosable={false}
      styles={{
        body: { padding: 0 },
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #EA580C 0%, #DC2626 100%)',
          padding: '32px 40px',
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <WarningOutlined style={{ fontSize: 48, marginBottom: 16 }} />
        <Title level={2} style={{ color: '#fff', marginBottom: 4 }}>
          {t('timeOutConfirmation.title')}
        </Title>
        <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16 }}>
          {t('timeOutConfirmation.subtitle')}
        </Text>
      </div>

      <div style={{ padding: '24px 40px' }}>
        {surgeryCase.allergies.length > 0 && (
          <Alert
            type="error"
            showIcon
            icon={<WarningOutlined />}
            message={
              <span>
                <strong>{t('case.allergies')}:</strong> {surgeryCase.allergies.join(', ')}
              </span>
            }
            style={{ marginBottom: 24 }}
          />
        )}

        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <UserOutlined style={{ fontSize: 24, color: '#EA580C' }} />
            <div>
              <Text type="secondary">{t('timeOutConfirmation.patientConfirm')}</Text>
              <div>
                <Text strong style={{ fontSize: 18 }}>
                  {surgeryCase.patientName}
                </Text>
                <Text type="secondary" style={{ marginLeft: 12 }}>
                  {surgeryCase.patientMrn} | {surgeryCase.patientAge} {t('case.age')} |{' '}
                  {surgeryCase.patientGender === 'male' ? 'Nam' : 'Nu'}
                </Text>
              </div>
            </div>
          </div>

          <Divider style={{ margin: 0 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <MedicineBoxOutlined style={{ fontSize: 24, color: '#EA580C' }} />
            <div>
              <Text type="secondary">{t('timeOutConfirmation.procedureConfirm')}</Text>
              <div>
                <Text strong style={{ fontSize: 18 }}>
                  {surgeryCase.procedureName}
                </Text>
              </div>
              <Text type="secondary">
                {surgeryCase.preOpDiagnosis} ({surgeryCase.preOpDiagnosisIcd})
              </Text>
            </div>
          </div>

          <Divider style={{ margin: 0 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <EnvironmentOutlined style={{ fontSize: 24, color: '#EA580C' }} />
            <div>
              <Text type="secondary">{t('timeOutConfirmation.siteConfirm')}</Text>
              <div>
                <Text strong style={{ fontSize: 18 }}>
                  {surgeryCase.laterality !== 'na'
                    ? t(`laterality.${surgeryCase.laterality}`)
                    : t('laterality.na')}
                </Text>
                <Tag color="blue" style={{ marginLeft: 12 }}>
                  {surgeryCase.operatingRoomName}
                </Tag>
              </div>
            </div>
          </div>

          <Divider style={{ margin: 0 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <TeamOutlined style={{ fontSize: 24, color: '#EA580C' }} />
            <div>
              <Text type="secondary">{t('timeOutConfirmation.teamReady')}</Text>
              <div style={{ marginTop: 4 }}>
                {surgeryCase.team.map((member) => (
                  <Tag key={member.id} style={{ marginBottom: 4 }}>
                    {member.name}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </Space>

        <div style={{ display: 'flex', gap: 12, marginTop: 32, justifyContent: 'center' }}>
          <Button
            size="large"
            onClick={onCancel}
            style={{ minWidth: 180 }}
          >
            {t('timeOutConfirmation.stopAndReview')}
          </Button>
          <Button
            type="primary"
            size="large"
            icon={<CheckCircleOutlined />}
            onClick={onConfirm}
            style={{
              minWidth: 220,
              background: '#16A34A',
              borderColor: '#16A34A',
              fontWeight: 700,
              height: 48,
            }}
          >
            {t('timeOutConfirmation.proceed')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
