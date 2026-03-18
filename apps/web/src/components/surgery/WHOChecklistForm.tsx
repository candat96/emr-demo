'use client';

import React, { useState, useMemo } from 'react';
import {
  Tabs, Checkbox, Table, Tag, Progress, Alert, Button, Typography, Space, Badge, message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined,
  LockOutlined,
  ClockCircleOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { WHOChecklist, ChecklistItem, ChecklistPhase } from '@/types/surgery';

const { Text, Title } = Typography;

const phaseColors: Record<ChecklistPhase, string> = {
  sign_in: '#7C3AED',
  time_out: '#EA580C',
  sign_out: '#2563EB',
};

interface WHOChecklistFormProps {
  checklist: WHOChecklist;
  onToggleItem?: (phase: ChecklistPhase, itemId: string) => void;
  readOnly?: boolean;
}

export function WHOChecklistForm({ checklist, onToggleItem, readOnly = false }: WHOChecklistFormProps) {
  const t = useTranslations('surgery');
  const [activePhase, setActivePhase] = useState<string>('sign_in');

  const phaseData = useMemo(() => {
    const getPhaseStats = (items: ChecklistItem[]) => {
      const total = items.length;
      const completed = items.filter((i) => i.isCompleted || i.isNA).length;
      return { total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
    };

    return {
      sign_in: getPhaseStats(checklist.signIn.items),
      time_out: getPhaseStats(checklist.timeOut.items),
      sign_out: getPhaseStats(checklist.signOut.items),
    };
  }, [checklist]);

  const isPhaseComplete = (phase: ChecklistPhase) => phaseData[phase].percent === 100;
  const isPhaseUnlocked = (phase: ChecklistPhase) => {
    if (phase === 'sign_in') return true;
    if (phase === 'time_out') return isPhaseComplete('sign_in');
    if (phase === 'sign_out') return isPhaseComplete('time_out');
    return false;
  };

  const handleToggle = (phase: ChecklistPhase, itemId: string) => {
    if (!isPhaseUnlocked(phase)) {
      const prevPhase = phase === 'time_out' ? t('checklist.signIn.title') : t('checklist.timeOut.title');
      message.warning(t('checklist.mustCompletePhase', { phase: prevPhase }));
      return;
    }
    onToggleItem?.(phase, itemId);
  };

  const renderPhaseContent = (phase: ChecklistPhase, items: ChecklistItem[], phaseInfo: { completedAt: string | null; completedBy: string | null }) => {
    const stats = phaseData[phase];
    const unlocked = isPhaseUnlocked(phase);

    const columns: ColumnsType<ChecklistItem> = [
      {
        title: '#',
        dataIndex: 'order',
        key: 'order',
        width: 50,
        align: 'center',
      },
      {
        title: t('checklist.item'),
        dataIndex: 'content',
        key: 'content',
        render: (content: string) => {
          const keys = content.split('.');
          const key = keys[keys.length - 1];
          const phaseKey = keys[keys.length - 2];
          return <Text>{t(`checklist.${phaseKey}.${key}`)}</Text>;
        },
      },
      {
        title: t('checklist.responsible'),
        dataIndex: 'responsibleRole',
        key: 'responsibleRole',
        width: 120,
        render: (role: string) => <Tag>{role}</Tag>,
      },
      {
        title: '',
        key: 'check',
        width: 60,
        align: 'center',
        render: (_, record) => (
          <Checkbox
            checked={record.isCompleted || record.isNA}
            disabled={readOnly || !unlocked}
            onChange={() => handleToggle(phase, record.id)}
            style={{ transform: 'scale(1.4)' }}
          />
        ),
      },
      {
        title: t('checklist.completedAt'),
        key: 'completedAt',
        width: 140,
        render: (_, record) => {
          if (record.isNA) {
            return <Tag color="default">{t('checklist.na')}</Tag>;
          }
          if (record.completedAt) {
            return <Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(record.completedAt)}</Text>;
          }
          return null;
        },
      },
    ];

    return (
      <div>
        {!unlocked && (
          <Alert
            type="warning"
            showIcon
            icon={<LockOutlined />}
            message={t('checklist.mustCompletePhase', {
              phase: phase === 'time_out' ? t('checklist.signIn.title') : t('checklist.timeOut.title'),
            })}
            style={{ marginBottom: 16 }}
          />
        )}

        {stats.percent === 100 && phaseInfo.completedAt && (
          <Alert
            type="success"
            showIcon
            icon={<CheckCircleOutlined />}
            message={`${t('checklist.completed')} — ${formatDateTime(phaseInfo.completedAt)} (${phaseInfo.completedBy})`}
            style={{ marginBottom: 16 }}
          />
        )}

        <Progress
          percent={stats.percent}
          format={() => `${stats.completed}/${stats.total}`}
          strokeColor={phaseColors[phase]}
          style={{ marginBottom: 16 }}
        />

        <Table
          dataSource={items}
          columns={columns}
          rowKey="id"
          pagination={false}
          size="middle"
          rowClassName={(record) => {
            if (record.isCompleted) return 'checklist-row-completed';
            return '';
          }}
        />

        <style jsx global>{`
          .checklist-row-completed { background-color: #F0FDF4 !important; }
          .checklist-row-completed:hover td { background-color: #DCFCE7 !important; }
        `}</style>
      </div>
    );
  };

  const getTabLabel = (phase: ChecklistPhase, titleKey: string, subtitleKey: string) => {
    const stats = phaseData[phase];
    const unlocked = isPhaseUnlocked(phase);
    const complete = stats.percent === 100;

    return (
      <Space direction="vertical" size={0} align="center">
        <Space size={4}>
          {!unlocked && <LockOutlined />}
          {complete && <CheckCircleOutlined style={{ color: '#16A34A' }} />}
          {!complete && unlocked && <ClockCircleOutlined />}
          <span style={{ fontWeight: 600, color: phaseColors[phase] }}>
            {t(titleKey)}
          </span>
        </Space>
        <Text type="secondary" style={{ fontSize: 11 }}>
          {t(subtitleKey)}
        </Text>
        <Text type="secondary" style={{ fontSize: 11 }}>
          {complete ? t('checklist.completed') : `${stats.completed}/${stats.total}`}
        </Text>
      </Space>
    );
  };

  return (
    <div>
      <Title level={4}>{t('checklist.title')}</Title>

      {!isPhaseComplete('sign_in') && activePhase !== 'sign_in' && (
        <Alert
          type="error"
          message={t('checklist.hardStopWarning')}
          showIcon
          icon={<WarningOutlined />}
          style={{ marginBottom: 16 }}
          banner
        />
      )}

      <Tabs
        activeKey={activePhase}
        onChange={setActivePhase}
        centered
        size="large"
        items={[
          {
            key: 'sign_in',
            label: getTabLabel('sign_in', 'checklist.signIn.title', 'checklist.signIn.subtitle'),
            children: renderPhaseContent('sign_in', checklist.signIn.items, checklist.signIn),
          },
          {
            key: 'time_out',
            label: getTabLabel('time_out', 'checklist.timeOut.title', 'checklist.timeOut.subtitle'),
            children: renderPhaseContent('time_out', checklist.timeOut.items, checklist.timeOut),
            disabled: !isPhaseUnlocked('time_out'),
          },
          {
            key: 'sign_out',
            label: getTabLabel('sign_out', 'checklist.signOut.title', 'checklist.signOut.subtitle'),
            children: renderPhaseContent('sign_out', checklist.signOut.items, checklist.signOut),
            disabled: !isPhaseUnlocked('sign_out'),
          },
        ]}
      />
    </div>
  );
}
