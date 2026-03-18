'use client';

import React from 'react';
import { Alert, Typography, Space, Tag } from 'antd';
import {
  WarningOutlined,
  StopOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { DrugInteraction, InteractionSeverity } from '@/types/pharmacy';

const { Text, Paragraph } = Typography;

interface InteractionAlertProps {
  interaction: DrugInteraction;
  showDetails?: boolean;
}

const severityConfig: Record<
  InteractionSeverity,
  { type: 'error' | 'warning' | 'info'; icon: React.ReactNode; color: string }
> = {
  contraindicated: { type: 'error', icon: <StopOutlined />, color: '#cf1322' },
  major: { type: 'error', icon: <WarningOutlined />, color: '#d46b08' },
  moderate: { type: 'warning', icon: <ExclamationCircleOutlined />, color: '#d4b106' },
  minor: { type: 'info', icon: <InfoCircleOutlined />, color: '#1677ff' },
};

export function InteractionAlert({ interaction, showDetails = true }: InteractionAlertProps) {
  const t = useTranslations('pharmacy');

  const config = severityConfig[interaction.severity];

  const severityLabel = t(`interaction.${interaction.severity}`);

  const description = showDetails ? (
    <div>
      <Paragraph style={{ marginBottom: 8 }}>
        <Text strong>{interaction.drugAName}</Text>
        {' '}({interaction.drugAAtcCode})
        {' '}<Text type="danger">&harr;</Text>{' '}
        <Text strong>{interaction.drugBName}</Text>
        {' '}({interaction.drugBAtcCode})
      </Paragraph>
      <Paragraph style={{ marginBottom: 4 }}>{interaction.description}</Paragraph>
      <Paragraph style={{ marginBottom: 4 }}>
        <Text strong>{t('interaction.clinicalEffect')}:</Text> {interaction.clinicalEffect}
      </Paragraph>
      <Paragraph style={{ marginBottom: 4 }}>
        <Text strong>{t('interaction.management')}:</Text> {interaction.management}
      </Paragraph>
      <Space>
        <Text type="secondary">
          {t('interaction.source')}: {interaction.source}
        </Text>
        <Text type="secondary">
          {t('interaction.evidenceLevel')}: {t(`interaction.${interaction.evidenceLevel}`)}
        </Text>
      </Space>
    </div>
  ) : (
    <Text>
      {interaction.drugAName} &harr; {interaction.drugBName}: {interaction.description}
    </Text>
  );

  return (
    <Alert
      type={config.type}
      icon={config.icon}
      showIcon
      message={
        <Space>
          <Tag color={interaction.severity === 'contraindicated' ? 'red' : interaction.severity === 'major' ? 'orange' : interaction.severity === 'moderate' ? 'gold' : 'blue'}>
            {severityLabel}
          </Tag>
          <Text strong>
            {interaction.drugAName} &harr; {interaction.drugBName}
          </Text>
        </Space>
      }
      description={description}
      style={{ marginBottom: 12 }}
    />
  );
}

// ============================================================
// List of interaction alerts
// ============================================================

interface InteractionAlertListProps {
  interactions: DrugInteraction[];
}

export function InteractionAlertList({ interactions }: InteractionAlertListProps) {
  const t = useTranslations('pharmacy');

  if (interactions.length === 0) {
    return null;
  }

  // Sort: contraindicated first, then major, moderate, minor
  const severityOrder: Record<InteractionSeverity, number> = {
    contraindicated: 0,
    major: 1,
    moderate: 2,
    minor: 3,
  };

  const sorted = [...interactions].sort(
    (a, b) => severityOrder[a.severity] - severityOrder[b.severity]
  );

  return (
    <div>
      <Alert
        type="error"
        message={
          <Text strong style={{ fontSize: 16 }}>
            <WarningOutlined style={{ marginRight: 8 }} />
            {t('interaction.title')}
          </Text>
        }
        description={t('interaction.detected', { count: interactions.length })}
        style={{ marginBottom: 12 }}
      />
      {sorted.map((interaction) => (
        <InteractionAlert key={interaction.id} interaction={interaction} />
      ))}
    </div>
  );
}
