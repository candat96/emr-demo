'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ClockCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';

interface CallTimerProps {
  startTime?: string;
  isRunning?: boolean;
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function CallTimer({ startTime, isRunning = true }: CallTimerProps) {
  const t = useTranslations('telemedicine.session');
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isRunning || !startTime) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const start = new Date(startTime).getTime();

    const tick = () => {
      const now = Date.now();
      setElapsed(Math.floor((now - start) / 1000));
    };

    tick();
    intervalRef.current = setInterval(tick, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startTime, isRunning]);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontSize: 16,
        fontWeight: 600,
        color: '#fff',
        padding: '4px 12px',
        borderRadius: 6,
        backgroundColor: 'rgba(255,255,255,0.15)',
      }}
      title={t('callTimer')}
    >
      <ClockCircleOutlined style={{ fontSize: 14 }} />
      {formatDuration(elapsed)}
    </div>
  );
}
