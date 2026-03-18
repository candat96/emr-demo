'use client';

import React from 'react';
import { Space, Button, Tag, Typography, Tooltip, Dropdown } from 'antd';
import {
  SaveOutlined,
  PrinterOutlined,
  LockOutlined,
  CheckOutlined,
  EllipsisOutlined,
  EyeOutlined,
  AuditOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { EncounterStatusTag, SOAPStatusTag } from './EncounterStatusTag';
import type { Encounter } from '@/types/emr';

interface EncounterHeaderProps {
  encounter: Encounter;
  onSaveDraft?: () => void;
  onComplete?: () => void;
  onSign?: () => void;
}

export function EncounterHeader({
  encounter,
  onSaveDraft,
  onComplete,
  onSign,
}: EncounterHeaderProps) {
  const t = useTranslations('emr');
  const tActions = useTranslations('emr.actions');

  const moreMenuItems = [
    { key: 'preview', icon: <EyeOutlined />, label: tActions('preview') },
    { key: 'print', icon: <PrinterOutlined />, label: tActions('printRecord') },
    { key: 'audit', icon: <AuditOutlined />, label: tActions('viewAudit') },
    { type: 'divider' as const },
    {
      key: 'cancel',
      icon: <CloseCircleOutlined />,
      label: tActions('cancelEncounter'),
      danger: true,
    },
  ];

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 16px',
        background: '#fafafa',
        borderBottom: '1px solid #f0f0f0',
        borderRadius: '6px 6px 0 0',
      }}
    >
      <Space size="middle">
        <EncounterStatusTag status={encounter.status} />
        {encounter.soapNote && (
          <SOAPStatusTag status={encounter.soapNote.status} />
        )}
        {encounter.soapNote?.templateName && (
          <Tag color="blue">{encounter.soapNote.templateName}</Tag>
        )}
        {encounter.soapNote?.autoSavedAt && (
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {t('soap.autoSaved')}
          </Typography.Text>
        )}
      </Space>

      <Space>
        {encounter.status === 'in_progress' && (
          <>
            <Button icon={<SaveOutlined />} onClick={onSaveDraft}>
              {tActions('saveDraft')}
            </Button>
            <Button
              type="primary"
              icon={<CheckOutlined />}
              onClick={onComplete}
            >
              {tActions('complete')}
            </Button>
          </>
        )}
        {encounter.status === 'completed' && (
          <Tooltip title={tActions('lockAndSign')}>
            <Button
              type="primary"
              icon={<LockOutlined />}
              onClick={onSign}
              style={{ background: '#52c41a', borderColor: '#52c41a' }}
            >
              {tActions('lockAndSign')}
            </Button>
          </Tooltip>
        )}
        <Dropdown menu={{ items: moreMenuItems }} trigger={['click']}>
          <Button icon={<EllipsisOutlined />} />
        </Dropdown>
      </Space>
    </div>
  );
}
