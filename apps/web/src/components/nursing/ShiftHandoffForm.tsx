'use client';

import React from 'react';
import { Card, Typography, Tag, Space, Divider, Collapse, Badge } from 'antd';
import {
  SwapOutlined,
  ClockCircleOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { formatDateTime } from '@/lib/utils';
import type { ShiftHandoff, ShiftType } from '@/types/nursing';

const { Text, Title, Paragraph } = Typography;

interface ShiftHandoffFormProps {
  handoff: ShiftHandoff;
}

const SHIFT_CONFIG: Record<ShiftType, { color: string; antdColor: string }> = {
  morning: { color: '#F59E0B', antdColor: 'gold' },
  afternoon: { color: '#3B82F6', antdColor: 'blue' },
  night: { color: '#6366F1', antdColor: 'purple' },
};

export function ShiftHandoffForm({ handoff }: ShiftHandoffFormProps) {
  const t = useTranslations('nursing');

  const shiftConfig = SHIFT_CONFIG[handoff.shiftType];

  const sbarItems = handoff.patientReports.map((report) => ({
    key: report.id,
    label: (
      <Space>
        <Text strong>{report.patientName}</Text>
        <Text type="secondary">({report.patientMrn})</Text>
        <Text type="secondary">{report.bedNumber}</Text>
      </Space>
    ),
    children: (
      <div>
        {/* Situation */}
        <div style={{ marginBottom: 12 }}>
          <Tag color="red" style={{ fontWeight: 700, marginBottom: 4 }}>S — {t('handoff.sbar.situation')}</Tag>
          <Paragraph style={{ margin: 0, paddingLeft: 8 }}>{report.situation}</Paragraph>
        </div>
        {/* Background */}
        <div style={{ marginBottom: 12 }}>
          <Tag color="blue" style={{ fontWeight: 700, marginBottom: 4 }}>B — {t('handoff.sbar.background')}</Tag>
          <Paragraph style={{ margin: 0, paddingLeft: 8 }}>{report.background}</Paragraph>
        </div>
        {/* Assessment */}
        <div style={{ marginBottom: 12 }}>
          <Tag color="orange" style={{ fontWeight: 700, marginBottom: 4 }}>A — {t('handoff.sbar.assessment')}</Tag>
          <Paragraph style={{ margin: 0, paddingLeft: 8 }}>{report.assessment}</Paragraph>
        </div>
        {/* Recommendation */}
        <div>
          <Tag color="green" style={{ fontWeight: 700, marginBottom: 4 }}>R — {t('handoff.sbar.recommendation')}</Tag>
          <Paragraph style={{ margin: 0, paddingLeft: 8 }}>{report.recommendation}</Paragraph>
        </div>
      </div>
    ),
  }));

  return (
    <Card>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Space size={12}>
          <SwapOutlined style={{ fontSize: 20 }} />
          <div>
            <Title level={5} style={{ margin: 0 }}>
              {t('handoff.title')} — {t(`handoff.shifts.${handoff.shiftType}`)}
            </Title>
            <Text type="secondary">{handoff.wardName} — {handoff.shiftDate}</Text>
          </div>
        </Space>
        <Space>
          <Tag color={shiftConfig.antdColor} style={{ fontWeight: 600 }}>
            {t(`handoff.shifts.${handoff.shiftType}`)}
          </Tag>
          <Tag color={handoff.status === 'acknowledged' ? 'green' : handoff.status === 'completed' ? 'blue' : 'default'}>
            {t(`handoff.statuses.${handoff.status}`)}
          </Tag>
        </Space>
      </div>

      {/* Nurse info */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
        <div>
          <Text type="secondary">{t('handoff.outgoingNurse')}</Text>
          <div><Text strong><UserOutlined style={{ marginRight: 4 }} />{handoff.outgoingNurseName}</Text></div>
        </div>
        <SwapOutlined style={{ fontSize: 16, marginTop: 20 }} />
        <div>
          <Text type="secondary">{t('handoff.incomingNurse')}</Text>
          <div><Text strong><UserOutlined style={{ marginRight: 4 }} />{handoff.incomingNurseName}</Text></div>
        </div>
        <div>
          <Text type="secondary">{t('handoff.time')}</Text>
          <div>
            <Text><ClockCircleOutlined style={{ marginRight: 4 }} />{formatDateTime(handoff.handoffTime)}</Text>
          </div>
        </div>
      </div>

      <Divider style={{ margin: '12px 0' }} />

      {/* General Notes */}
      {handoff.generalNotes && (
        <div style={{ marginBottom: 16 }}>
          <Text strong>{t('handoff.generalNotes')}</Text>
          <Paragraph style={{ margin: '4px 0', padding: '8px 12px', backgroundColor: '#F9FAFB', borderRadius: 6 }}>
            {handoff.generalNotes}
          </Paragraph>
        </div>
      )}

      {/* SBAR Reports */}
      {sbarItems.length > 0 && (
        <div>
          <Text strong style={{ display: 'block', marginBottom: 8 }}>
            {t('handoff.patientReports')} ({sbarItems.length})
          </Text>
          <Collapse
            items={sbarItems}
            defaultActiveKey={sbarItems.map((i) => i.key)}
            size="small"
          />
        </div>
      )}
    </Card>
  );
}
