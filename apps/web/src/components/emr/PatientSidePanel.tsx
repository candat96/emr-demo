'use client';

import React from 'react';
import { Card, Typography, Tag, Collapse, Space, Badge, Alert, Divider } from 'antd';
import {
  UserOutlined,
  WarningOutlined,
  HeartOutlined,
  MedicineBoxOutlined,
  FileTextOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { calculateAge, formatDate, formatDateTime } from '@/lib/utils';
import type { Patient } from '@/types/patient';
import type { VitalSigns, Encounter } from '@/types/emr';
import { VITAL_RANGES } from '@/types/emr';

interface PatientSidePanelProps {
  patient: Patient;
  encounter?: Encounter;
  latestVitals?: VitalSigns;
  previousEncounters?: Encounter[];
}

function getVitalStatus(key: string, value: number | undefined): 'normal' | 'warning' | 'critical' {
  if (value === undefined) return 'normal';
  const range = VITAL_RANGES[key];
  if (!range) return 'normal';
  if ((range.criticalMin && value < range.criticalMin) || (range.criticalMax && value > range.criticalMax)) return 'critical';
  if (value < range.min || value > range.max) return 'warning';
  return 'normal';
}

function VitalValue({ label, value, unit, vitalKey }: { label: string; value?: number; unit: string; vitalKey: string }) {
  if (value === undefined) return null;
  const status = getVitalStatus(vitalKey, value);
  const color = status === 'critical' ? '#cf1322' : status === 'warning' ? '#d46b08' : '#389e0d';
  return (
    <span style={{ marginRight: 12 }}>
      <Typography.Text type="secondary" style={{ fontSize: 11 }}>{label}: </Typography.Text>
      <Typography.Text strong style={{ color, fontSize: 13 }}>
        {value}{unit}
      </Typography.Text>
    </span>
  );
}

export function PatientSidePanel({ patient, encounter, latestVitals, previousEncounters = [] }: PatientSidePanelProps) {
  const t = useTranslations('emr.sidebar');
  const tVitals = useTranslations('emr.vitals');
  const tPatients = useTranslations('patients');

  const hasSevereAllergy = patient.allergies.some(
    (a) => a.severity === 'severe' || a.severity === 'life_threatening'
  );

  const collapseItems = [
    // Medical History
    {
      key: 'history',
      label: (
        <Space>
          <FileTextOutlined />
          <span>{t('medicalHistory')} ({patient.medicalHistory.length})</span>
        </Space>
      ),
      children: patient.medicalHistory.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {patient.medicalHistory.map((h) => (
            <div key={h.id} style={{ fontSize: 12 }}>
              <Typography.Text>{h.diseaseName}</Typography.Text>
              {h.icdCode && (
                <Tag color="blue" style={{ marginLeft: 4, fontSize: 10 }}>{h.icdCode}</Tag>
              )}
              <Tag
                color={h.status === 'active_treatment' ? 'red' : h.status === 'chronic' ? 'orange' : 'green'}
                style={{ fontSize: 10 }}
              >
                {h.statusLabel}
              </Tag>
            </div>
          ))}
        </div>
      ) : (
        <Typography.Text type="secondary">{t('noData')}</Typography.Text>
      ),
    },
    // Allergies - cannot collapse if severe
    {
      key: 'allergies',
      label: (
        <Space>
          <AlertOutlined style={{ color: hasSevereAllergy ? '#cf1322' : undefined }} />
          <span style={{ color: hasSevereAllergy ? '#cf1322' : undefined }}>
            {t('allergies')} ({patient.allergies.length})
          </span>
        </Space>
      ),
      children: patient.allergies.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {patient.allergies.map((a) => (
            <div key={a.id}>
              <Tag
                color={a.severity === 'life_threatening' ? 'red' : a.severity === 'severe' ? 'volcano' : a.severity === 'moderate' ? 'orange' : 'default'}
                icon={<WarningOutlined />}
                style={{ fontSize: 11 }}
              >
                {a.substance} — {a.severityLabel}
              </Tag>
            </div>
          ))}
        </div>
      ) : (
        <Tag color="green">{tPatients('noAllergies')}</Tag>
      ),
      collapsible: hasSevereAllergy ? ('disabled' as const) : undefined,
      forceRender: hasSevereAllergy,
    },
    // Current Medications
    {
      key: 'medications',
      label: (
        <Space>
          <MedicineBoxOutlined />
          <span>{t('currentMedications')}</span>
        </Space>
      ),
      children: encounter?.medicalOrders.filter((o) => o.type === 'medication').length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
          {encounter.medicalOrders
            .filter((o) => o.type === 'medication')
            .map((o) => (
              <div key={o.id}>
                <Typography.Text>{o.name}</Typography.Text>
                <Tag color={o.status === 'completed' ? 'green' : 'blue'} style={{ marginLeft: 4, fontSize: 10 }}>
                  {o.status}
                </Tag>
              </div>
            ))}
        </div>
      ) : (
        <Typography.Text type="secondary">{t('noData')}</Typography.Text>
      ),
    },
    // Latest Vitals
    {
      key: 'vitals',
      label: (
        <Space>
          <HeartOutlined />
          <span>{t('latestVitals')}</span>
        </Space>
      ),
      children: latestVitals ? (
        <div style={{ lineHeight: 2 }}>
          <div>
            <VitalValue label={tVitals('bloodPressure')} value={latestVitals.systolic} unit={`/${latestVitals.diastolic || 0}`} vitalKey="systolic" />
          </div>
          <div>
            <VitalValue label={tVitals('heartRate')} value={latestVitals.heartRate} unit=" bpm" vitalKey="heartRate" />
            <VitalValue label="T" value={latestVitals.temperature} unit="\u00B0C" vitalKey="temperature" />
          </div>
          <div>
            <VitalValue label="SpO2" value={latestVitals.spo2} unit="%" vitalKey="spo2" />
            {latestVitals.weight && (
              <span style={{ fontSize: 12 }}>
                <Typography.Text type="secondary">CN: </Typography.Text>
                <Typography.Text>{latestVitals.weight}kg</Typography.Text>
              </span>
            )}
          </div>
          {latestVitals.bmi && (
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>
              BMI: {latestVitals.bmi.toFixed(1)}
            </Typography.Text>
          )}
          <div>
            <Typography.Text type="secondary" style={{ fontSize: 10 }}>
              {formatDateTime(latestVitals.measuredAt)}
            </Typography.Text>
          </div>
        </div>
      ) : (
        <Typography.Text type="secondary">{tVitals('noVitals')}</Typography.Text>
      ),
    },
    // Previous Diagnoses
    {
      key: 'prevDx',
      label: (
        <Space>
          <FileTextOutlined />
          <span>{t('previousDiagnoses')} ({previousEncounters.filter((e) => e.primaryDiagnosis).length})</span>
        </Space>
      ),
      children: previousEncounters.filter((e) => e.primaryDiagnosis).length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
          {previousEncounters
            .filter((e) => e.primaryDiagnosis)
            .slice(0, 5)
            .map((e) => (
              <div key={e.id}>
                <Typography.Text type="secondary">{formatDate(e.createdAt)}: </Typography.Text>
                <Typography.Text>{e.primaryDiagnosis?.nameVi}</Typography.Text>
                <Tag color="blue" style={{ fontSize: 10, marginLeft: 4 }}>{e.primaryDiagnosis?.icdCode}</Tag>
              </div>
            ))}
        </div>
      ) : (
        <Typography.Text type="secondary">{t('noData')}</Typography.Text>
      ),
    },
  ];

  return (
    <div style={{ width: 320, height: '100%', overflow: 'auto', borderRight: '1px solid #f0f0f0', background: '#fff' }}>
      {/* Patient Mini Card */}
      <Card size="small" style={{ margin: 8, borderRadius: 8 }}>
        <Space direction="vertical" style={{ width: '100%' }} size={2}>
          <Typography.Title level={5} style={{ margin: 0 }}>
            <UserOutlined style={{ marginRight: 8 }} />
            {patient.fullName}
          </Typography.Title>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {patient.mrn} | {patient.genderLabel}, {calculateAge(patient.dateOfBirth)} {tPatients('age')}
          </Typography.Text>
          {patient.bloodType && (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {tPatients('bloodType')}: <strong>{patient.bloodType}</strong>
            </Typography.Text>
          )}
        </Space>
      </Card>

      {/* Severe Allergy Alert */}
      {hasSevereAllergy && (
        <Alert
          type="error"
          showIcon
          icon={<WarningOutlined />}
          message={
            <span style={{ fontSize: 12, fontWeight: 600 }}>
              {tPatients('allergyWarning')}: {patient.allergies.filter((a) => a.severity === 'severe' || a.severity === 'life_threatening').map((a) => a.substance).join(', ')}
            </span>
          }
          style={{ margin: '0 8px 8px', borderRadius: 6 }}
          banner
        />
      )}

      <Divider style={{ margin: '0 0 4px' }} />

      {/* Collapsible sections */}
      <Collapse
        ghost
        size="small"
        defaultActiveKey={['allergies', 'vitals', 'history']}
        items={collapseItems}
        style={{ fontSize: 13 }}
      />
    </div>
  );
}
