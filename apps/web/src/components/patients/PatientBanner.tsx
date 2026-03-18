'use client';

import React from 'react';
import { Avatar, Tag, Space, Alert, Badge, Typography, Divider } from 'antd';
import {
  UserOutlined,
  ManOutlined,
  WomanOutlined,
  WarningOutlined,
  HeartOutlined,
  PhoneOutlined,
  IdcardOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { calculateAge, formatDate } from '@/lib/utils';
import { AllergyTagList } from './AllergyTag';
import type { Patient, PatientStatus } from '@/types/patient';

const { Text, Title } = Typography;

interface PatientBannerProps {
  patient: Patient;
}

export function PatientBanner({ patient }: PatientBannerProps) {
  const t = useTranslations('patients');

  const statusConfig: Record<PatientStatus, { color: string; label: string }> = {
    active: { color: 'green', label: t('banner.statusActive') },
    inactive: { color: 'default', label: t('banner.statusInactive') },
    deceased: { color: '#1e293b', label: t('banner.statusDeceased') },
  };

  const status = statusConfig[patient.status];
  const hasLifeThreateningAllergy = patient.allergies.some(
    (a) => a.severity === 'life_threatening',
  );
  const hasSevereAllergy = patient.allergies.some(
    (a) => a.severity === 'severe' || a.severity === 'life_threatening',
  );

  return (
    <div
      role="banner"
      aria-label={t('banner.patientInfo', { name: patient.fullName })}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: '#fff',
        borderBottom: '1px solid #f0f0f0',
        padding: '12px 24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      {/* Life-threatening allergy alert */}
      {hasLifeThreateningAllergy && (
        <Alert
          type="error"
          showIcon
          icon={<WarningOutlined />}
          message={
            <strong>
              {t('banner.severeAllergyWarning', {
                details: patient.allergies
                  .filter((a) => a.severity === 'life_threatening')
                  .map((a) => `${a.substance} (${a.reaction})`)
                  .join('; '),
              })}
            </strong>
          }
          style={{ marginBottom: 12, borderColor: '#ff4d4f' }}
          banner
        />
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        {/* Left: Patient identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Avatar
            size={56}
            icon={<UserOutlined />}
            src={patient.photoUrl}
            style={{ backgroundColor: patient.gender === 'female' ? '#eb2f96' : '#1677ff', flexShrink: 0 }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Title level={4} style={{ margin: 0 }}>
                {patient.fullName}
              </Title>
              <Badge status={status.color as 'success'} />
              <Tag color={status.color}>{status.label}</Tag>
              {patient.tags?.map((tag) => {
                const tagColor = tag === 'VIP' ? 'gold' : tag === 'Uu tien' ? 'red' : tag === 'Tre em' ? 'magenta' : tag === 'Nguoi cao tuoi' ? 'cyan' : 'purple';
                return <Tag key={tag} color={tagColor}>{tag}</Tag>;
              })}
            </div>
            <Space size="middle" style={{ marginTop: 4 }}>
              <Text type="secondary">
                <IdcardOutlined style={{ marginRight: 4 }} />
                <Text code style={{ fontFamily: 'monospace', fontSize: 13 }}>{patient.mrn}</Text>
              </Text>
              <Text type="secondary">
                {patient.gender === 'male' ? <ManOutlined style={{ color: '#1677ff' }} /> : <WomanOutlined style={{ color: '#eb2f96' }} />}
                {' '}{patient.genderLabel}
              </Text>
              <Text type="secondary">
                {t('banner.ageDisplay', { age: calculateAge(patient.dateOfBirth) })} ({formatDate(patient.dateOfBirth)})
              </Text>
              {patient.bloodType && (
                <Text type="secondary">
                  <HeartOutlined style={{ color: '#cf1322', marginRight: 4 }} />
                  {t('banner.bloodTypeLabel')} <Text strong>{patient.bloodType}</Text>
                </Text>
              )}
              <Text type="secondary">
                <PhoneOutlined style={{ marginRight: 4 }} />
                {patient.phone}
              </Text>
            </Space>
          </div>
        </div>

        {/* Right: Allergies */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Divider type="vertical" style={{ height: 40 }} />
          <div>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>
              {t('banner.allergyLabel')}
            </Text>
            <AllergyTagList
              allergies={patient.allergies}
              maxDisplay={4}
              showSeverity={hasSevereAllergy}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
