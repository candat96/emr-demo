'use client';

import React from 'react';
import { Tag } from 'antd';
import { WarningOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { Allergy, AllergySeverity } from '@/types/patient';

interface AllergyTagProps {
  allergy: Allergy;
  showSeverity?: boolean;
}

export function AllergyTag({ allergy, showSeverity = false }: AllergyTagProps) {
  const t = useTranslations('patients.allergy_tag');

  const severityConfig: Record<AllergySeverity, { color: string; label: string }> = {
    mild: { color: 'gold', label: t('mild') },
    moderate: { color: 'orange', label: t('moderate') },
    severe: { color: 'red', label: t('severe') },
    life_threatening: { color: '#cf1322', label: t('lifeThreatening') },
  };

  const config = severityConfig[allergy.severity];
  const isLifeThreatening = allergy.severity === 'life_threatening';
  const isSevere = allergy.severity === 'severe' || isLifeThreatening;

  return (
    <Tag
      color={config.color}
      icon={isSevere ? <WarningOutlined /> : isLifeThreatening ? <ExclamationCircleOutlined /> : undefined}
      style={isLifeThreatening ? { fontWeight: 'bold', animation: 'pulse 2s infinite' } : undefined}
    >
      {allergy.substance}
      {showSeverity && ` (${config.label})`}
    </Tag>
  );
}

interface AllergyTagListProps {
  allergies: Allergy[];
  maxDisplay?: number;
  showSeverity?: boolean;
}

export function AllergyTagList({ allergies, maxDisplay = 3, showSeverity = false }: AllergyTagListProps) {
  const t = useTranslations('patients.allergy_tag');

  if (allergies.length === 0) {
    return <Tag color="green">{t('noDrugAllergy')}</Tag>;
  }

  const displayed = allergies.slice(0, maxDisplay);
  const remaining = allergies.length - maxDisplay;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {displayed.map((a) => (
        <AllergyTag key={a.id} allergy={a} showSeverity={showSeverity} />
      ))}
      {remaining > 0 && (
        <Tag color="default">+{remaining}</Tag>
      )}
    </div>
  );
}
