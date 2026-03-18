'use client';

import React, { useMemo } from 'react';
import { Row, Col, Typography, Collapse } from 'antd';
import { useTranslations } from 'next-intl';
import { BedCard } from './BedCard';
import type { Bed } from '@/types/nursing';

const { Text } = Typography;

interface BedBoardProps {
  beds: Bed[];
  onBedClick?: (bed: Bed) => void;
}

export function BedBoard({ beds, onBedClick }: BedBoardProps) {
  const t = useTranslations('nursing');

  // Group beds by room
  const roomGroups = useMemo(() => {
    const groups: Record<string, Bed[]> = {};
    for (const bed of beds) {
      const room = bed.roomNumber;
      if (!groups[room]) groups[room] = [];
      groups[room].push(bed);
    }
    // Sort rooms
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [beds]);

  const collapseItems = roomGroups.map(([roomNumber, roomBeds]) => {
    const occupiedCount = roomBeds.filter((b) => b.status === 'occupied').length;
    const hasICU = roomBeds.some((b) => b.bedType === 'ICU');
    const hasHighNEWS = roomBeds.some((b) => (b.newsScore ?? 0) >= 7);

    return {
      key: roomNumber,
      label: (
        <Text strong style={{ fontSize: 15 }}>
          {t('bedBoard.room')} {roomNumber}
          <Text type="secondary" style={{ marginLeft: 8, fontWeight: 400, fontSize: 13 }}>
            ({occupiedCount}/{roomBeds.length} {t('bedBoard.bedsOccupied')})
          </Text>
          {hasICU && (
            <Text style={{ marginLeft: 8, color: '#7C3AED', fontSize: 12, fontWeight: 600 }}>ICU</Text>
          )}
          {hasHighNEWS && (
            <Text style={{ marginLeft: 8, color: '#DC2626', fontSize: 12, fontWeight: 600 }}>
              {t('bedBoard.criticalAlert')}
            </Text>
          )}
        </Text>
      ),
      children: (
        <Row gutter={[8, 8]}>
          {roomBeds.map((bed) => (
            <Col key={bed.id} xs={12} sm={12} md={8} lg={6} xl={6}>
              <BedCard bed={bed} onClick={onBedClick} />
            </Col>
          ))}
        </Row>
      ),
    };
  });

  return (
    <Collapse
      defaultActiveKey={roomGroups.map(([room]) => room)}
      items={collapseItems}
      ghost
      size="small"
    />
  );
}
