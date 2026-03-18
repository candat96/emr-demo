'use client';

import React from 'react';
import { Card, Tag, Button, Space, Avatar, Typography, Badge, Tooltip } from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  ForwardOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  QuestionCircleOutlined,
  LoadingOutlined,
  WarningOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { WaitingRoomEntry, TechCheckItemStatus } from '@/types/telemedicine';

const { Text, Title } = Typography;

interface WaitingRoomCardProps {
  entry: WaitingRoomEntry;
  onCallPatient?: (entryId: string) => void;
  onSkipPatient?: (entryId: string) => void;
}

function getTechCheckIcon(status: TechCheckItemStatus) {
  switch (status) {
    case 'passed':
      return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
    case 'failed':
      return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />;
    case 'checking':
      return <LoadingOutlined style={{ color: '#1677ff' }} />;
    default:
      return <QuestionCircleOutlined style={{ color: '#d9d9d9' }} />;
  }
}

function getWaitingMinutes(waitingSince: string): number {
  const start = new Date(waitingSince).getTime();
  const now = Date.now();
  return Math.floor((now - start) / 60000);
}

function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'urgent':
      return 'red';
    case 'high':
      return 'orange';
    default:
      return 'default';
  }
}

export function WaitingRoomCard({
  entry,
  onCallPatient,
  onSkipPatient,
}: WaitingRoomCardProps) {
  const t = useTranslations('telemedicine.waitingRoomPage');
  const patient = entry.session.patient;
  const waitMinutes = getWaitingMinutes(entry.waitingSince);

  const techStatusKey =
    entry.techCheckStatus === 'passed'
      ? 'techPassed'
      : entry.techCheckStatus === 'failed'
        ? 'techFailed'
        : entry.techCheckStatus === 'checking'
          ? 'techChecking'
          : 'techNotChecked';

  return (
    <Card
      size="small"
      style={{
        borderLeft:
          entry.priority === 'urgent'
            ? '4px solid #ff4d4f'
            : entry.priority === 'high'
              ? '4px solid #fa8c16'
              : '4px solid #1677ff',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Position */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: '#f0f5ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 16,
            color: '#1677ff',
            flexShrink: 0,
          }}
        >
          #{entry.position}
        </div>

        {/* Patient Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Text strong style={{ fontSize: 14 }}>
              {patient.fullName}
            </Text>
            {patient.allergies.length > 0 && (
              <Tooltip title={`${patient.allergies.join(', ')}`}>
                <Tag color="red" style={{ margin: 0 }}>
                  <WarningOutlined /> {patient.allergies.length}
                </Tag>
              </Tooltip>
            )}
            {entry.priority !== 'normal' && (
              <Tag color={getPriorityColor(entry.priority)} style={{ margin: 0 }}>
                {t(
                  entry.priority === 'urgent'
                    ? 'priorityUrgent'
                    : 'priorityHigh'
                )}
              </Tag>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {patient.mrn}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {patient.gender === 'male' ? 'Nam' : 'N\u1eef'}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {entry.chiefComplaint}
            </Text>
          </div>
        </div>

        {/* Wait time */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              color: waitMinutes > 15 ? '#fa8c16' : '#999',
              fontSize: 13,
            }}
          >
            <ClockCircleOutlined />
            <span style={{ fontWeight: 600 }}>
              {waitMinutes} {t('estimatedWait').toLowerCase().includes('phút') ? 'phút' : 'min'}
            </span>
          </div>
          <Text type="secondary" style={{ fontSize: 11 }}>
            {t('waitingTime')}
          </Text>
        </div>

        {/* Tech check status */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: 18 }}>{getTechCheckIcon(entry.techCheckStatus)}</div>
          <Text type="secondary" style={{ fontSize: 11 }}>
            {t(techStatusKey)}
          </Text>
        </div>

        {/* Actions */}
        <Space size={8} style={{ flexShrink: 0 }}>
          <Button
            type="primary"
            icon={<PhoneOutlined />}
            onClick={() => onCallPatient?.(entry.id)}
          >
            {t('callPatient')}
          </Button>
          <Button
            icon={<ForwardOutlined />}
            onClick={() => onSkipPatient?.(entry.id)}
          >
            {t('skipPatient')}
          </Button>
        </Space>
      </div>
    </Card>
  );
}
