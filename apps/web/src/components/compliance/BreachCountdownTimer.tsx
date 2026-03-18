'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Typography } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';

const { Text } = Typography;

interface BreachCountdownTimerProps {
  deadlineAt: string;
  size?: 'small' | 'large';
}

function getTimerColor(remainingMs: number): string {
  const hours = remainingMs / (1000 * 60 * 60);
  if (remainingMs <= 0) return '#7F1D1D';    // expired
  if (hours < 6) return '#DC2626';            // critical
  if (hours < 12) return '#EA580C';           // urgent
  if (hours < 24) return '#CA8A04';           // caution
  return '#16A34A';                           // safe
}

function formatCountdown(remainingMs: number): { hours: string; minutes: string; seconds: string; isExpired: boolean } {
  const isExpired = remainingMs <= 0;
  const absMs = Math.abs(remainingMs);
  const totalSeconds = Math.floor(absMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isExpired,
  };
}

export function BreachCountdownTimer({ deadlineAt, size = 'small' }: BreachCountdownTimerProps) {
  const t = useTranslations('compliance.timer');

  const calculateRemaining = useCallback(() => {
    return new Date(deadlineAt).getTime() - Date.now();
  }, [deadlineAt]);

  const [remainingMs, setRemainingMs] = useState<number>(calculateRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingMs(calculateRemaining());
    }, 1000);
    return () => clearInterval(interval);
  }, [calculateRemaining]);

  const { hours, minutes, seconds, isExpired } = formatCountdown(remainingMs);
  const color = getTimerColor(remainingMs);

  if (size === 'large') {
    return (
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            color,
            animation: isExpired ? 'pulse 1s infinite' : undefined,
          }}
        >
          <ClockCircleOutlined style={{ marginRight: 8, fontSize: 28 }} />
          {isExpired ? '-' : ''}{hours}:{minutes}:{seconds}
        </div>
        <Text type="secondary" style={{ fontSize: 14 }}>
          {isExpired ? t('overdue') : t('remaining')}
        </Text>
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <Text
      style={{
        color,
        fontWeight: 600,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
        animation: isExpired ? 'pulse 1s infinite' : undefined,
      }}
    >
      {isExpired ? '-' : ''}{hours}:{minutes}:{seconds}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </Text>
  );
}
