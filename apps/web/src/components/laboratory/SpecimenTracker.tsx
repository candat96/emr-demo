'use client';

import React from 'react';
import { Steps, Typography, Space } from 'antd';
import {
  ClockCircleOutlined,
  ScissorOutlined,
  SendOutlined,
  InboxOutlined,
  ExperimentOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { Specimen, SpecimenStatus } from '@/types/laboratory';
import { TubeColorBadge } from './TubeColorBadge';
import { formatDateTime } from '@/lib/utils';

const { Text } = Typography;

const STATUS_ORDER: SpecimenStatus[] = [
  'pending',
  'collected',
  'in_transit',
  'received',
  'processing',
  'completed',
];

const statusIcons: Record<SpecimenStatus, React.ReactNode> = {
  pending: <ClockCircleOutlined />,
  collected: <ScissorOutlined />,
  in_transit: <SendOutlined />,
  received: <InboxOutlined />,
  processing: <ExperimentOutlined />,
  completed: <CheckCircleOutlined />,
  rejected: <CloseCircleOutlined />,
};

interface SpecimenTrackerProps {
  specimen: Specimen;
}

export function SpecimenTracker({ specimen }: SpecimenTrackerProps) {
  const t = useTranslations('laboratory');

  const currentIndex = STATUS_ORDER.indexOf(specimen.status);
  const isRejected = specimen.status === 'rejected';

  const steps = STATUS_ORDER.map((status, idx) => {
    let description: string | undefined;
    if (status === 'collected' && specimen.collectedAt) {
      description = `${specimen.collectedBy ?? ''} - ${formatDateTime(specimen.collectedAt)}`;
    }
    if (status === 'received' && specimen.receivedAt) {
      description = `${specimen.receivedBy ?? ''} - ${formatDateTime(specimen.receivedAt)}`;
    }

    return {
      title: t(`specimenStatus.${status}`),
      icon: statusIcons[status],
      description: idx <= currentIndex ? description : undefined,
      status: (idx < currentIndex ? 'finish' : idx === currentIndex ? 'process' : 'wait') as 'finish' | 'process' | 'wait',
    };
  });

  return (
    <div>
      <Space style={{ marginBottom: 12 }}>
        <Text strong>{t('specimen.barcode')}:</Text>
        <Text code>{specimen.barcode}</Text>
        <TubeColorBadge tubeType={specimen.tubeType} count={specimen.tubeCount} />
      </Space>

      {isRejected ? (
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 6, padding: 12 }}>
          <Space>
            <CloseCircleOutlined style={{ color: '#DC2626' }} />
            <Text type="danger" strong>{t('specimen.rejected')}</Text>
          </Space>
          {specimen.rejectedReason && (
            <div style={{ marginTop: 4 }}>
              <Text type="secondary">{t('specimen.rejectedReason')}: {specimen.rejectedReason}</Text>
            </div>
          )}
        </div>
      ) : (
        <Steps
          size="small"
          current={currentIndex}
          items={steps}
          style={{ marginTop: 8 }}
        />
      )}
    </div>
  );
}
