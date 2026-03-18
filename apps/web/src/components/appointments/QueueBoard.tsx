'use client';

import React from 'react';
import { Row, Col } from 'antd';
import type { QueueRoom } from '@/types/appointment';
import { QueueCard } from './QueueCard';

interface QueueBoardProps {
  queueRooms: QueueRoom[];
}

export function QueueBoard({ queueRooms }: QueueBoardProps) {
  return (
    <Row gutter={[16, 16]}>
      {queueRooms.map((qr) => (
        <Col key={qr.room.id} xs={24} sm={12} lg={8} xl={6}>
          <QueueCard queueRoom={qr} />
        </Col>
      ))}
    </Row>
  );
}
