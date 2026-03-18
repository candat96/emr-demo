'use client';

import React from 'react';
import { Slider, Typography, Space } from 'antd';
import { useTranslations } from 'next-intl';

const { Text } = Typography;

interface PainScaleSliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

const PAIN_FACES = ['😊', '🙂', '😐', '😕', '😟', '😣', '😖', '😫', '😩', '😭', '🤯'];

function getPainColor(score: number): string {
  if (score <= 3) return '#16A34A';
  if (score <= 6) return '#CA8A04';
  return '#DC2626';
}

export function PainScaleSlider({ value, onChange, disabled = false }: PainScaleSliderProps) {
  const t = useTranslations('nursing');

  const marks: Record<number, string> = {
    0: '0',
    1: '1',
    2: '2',
    3: '3',
    4: '4',
    5: '5',
    6: '6',
    7: '7',
    8: '8',
    9: '9',
    10: '10',
  };

  const painColor = getPainColor(value);

  return (
    <div>
      <Space direction="vertical" style={{ width: '100%' }} size={8}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: 48, lineHeight: 1 }}>{PAIN_FACES[value]}</span>
          <div>
            <Text
              strong
              style={{
                fontSize: 24,
                color: painColor,
              }}
            >
              {value}/10
            </Text>
          </div>
          <Text type="secondary">{t(`pain.levels.${value}`)}</Text>
        </div>

        <Slider
          min={0}
          max={10}
          step={1}
          marks={marks}
          value={value}
          onChange={onChange}
          disabled={disabled}
          tooltip={{ formatter: (val) => `${val}/10` }}
          styles={{
            track: { backgroundColor: painColor },
            handle: {
              borderColor: painColor,
              width: 28,
              height: 28,
              marginTop: -10,
            },
          }}
          aria-label={t('pain.scaleLabel')}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Text type="secondary" style={{ fontSize: 12 }}>{t('pain.noFeel')}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{t('pain.worst')}</Text>
        </div>
      </Space>
    </div>
  );
}
