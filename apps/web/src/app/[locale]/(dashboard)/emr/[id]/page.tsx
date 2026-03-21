'use client';

import React, { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Typography, Button, Space, Alert, Tabs, Card, Tag, Divider, Result } from 'antd';
import {
  ArrowLeftOutlined,
  WarningOutlined,
  FileTextOutlined,
  MedicineBoxOutlined,
  ExperimentOutlined,
  PaperClipOutlined,
  CalendarOutlined,
  BookOutlined,
  FolderOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { EncounterHeader } from '@/components/emr/EncounterHeader';
import { SOAPEditor } from '@/components/emr/SOAPEditor';
import { PatientSidePanel } from '@/components/emr/PatientSidePanel';
import { MedicalOrderPanel } from '@/components/emr/MedicalOrderPanel';
import { EncounterTimelineView } from '@/components/emr/EncounterTimeline';
import { VitalSignsForm } from '@/components/emr/VitalSignsForm';
import { VitalSignsChart } from '@/components/emr/VitalSignsChart';
import { DiagnosisSelector } from '@/components/emr/DiagnosisSelector';
import { DiagnosisTable } from '@/components/emr/DiagnosisTable';
import { OrderEntryForm } from '@/components/emr/OrderEntryForm';
import { getEncounterById, getTimelineByEncounter, getEncountersByPatient } from '@/mocks/encounters';
import { getRichEncounterById, getRichTimelineByEncounter } from '@/mocks/encounterRich';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { calculateAge, formatDateTime } from '@/lib/utils';
import type { ICD10Code } from '@/types/emr';

export default function EncounterWorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('emr');
  const tMenu = useTranslations('menu');
  const tPatients = useTranslations('patients');

  const encounterId = params.id as string;
  const [orderFormOpen, setOrderFormOpen] = useState(false);
  // Prioritize rich mock data (full demo), fallback to regular mock
  const encounter = getRichEncounterById(encounterId) ?? getEncounterById(encounterId);

  if (!encounter) {
    return (
      <Result
        status="404"
        title="404"
        subTitle={t('noEncounters')}
        extra={
          <Button type="primary" onClick={() => router.push('/emr')}>
            {t('backToList')}
          </Button>
        }
      />
    );
  }

  const patient = mockPatientsFull.find((p) => p.id === encounter.patientId);
  const richTimeline = getRichTimelineByEncounter(encounterId);
  const timelineEvents = richTimeline.length > 0 ? richTimeline : getTimelineByEncounter(encounterId);
  const previousEncounters = getEncountersByPatient(encounter.patientId).filter((e) => e.id !== encounterId);
  const latestVitals = encounter.vitalSigns[encounter.vitalSigns.length - 1];
  const allDiagnoses = [
    ...(encounter.primaryDiagnosis ? [encounter.primaryDiagnosis] : []),
    ...encounter.secondaryDiagnoses,
  ];

  // Patient banner (sticky)
  const patientBanner = patient && (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: '#fff',
        borderBottom: '1px solid #f0f0f0',
        padding: '8px 16px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}
      role="banner"
      aria-label={tPatients('banner.patientInfo', { name: patient.fullName })}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space size="large">
          <div>
            <Typography.Title level={4} style={{ margin: 0 }}>
              {patient.fullName}
            </Typography.Title>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {patient.mrn} | {patient.genderLabel}, {calculateAge(patient.dateOfBirth)} {tPatients('age')} | {encounter.encounterId}
            </Typography.Text>
          </div>
          {/* Allergy Alert */}
          {patient.allergies.length > 0 ? (
            <Tag color="red" icon={<WarningOutlined />} style={{ fontSize: 12 }}>
              {tPatients('allergyWarning')}: {patient.allergies.map((a) => a.substance).join(', ')}
            </Tag>
          ) : (
            <Tag color="green">{tPatients('noAllergies')}</Tag>
          )}
        </Space>
        <Space>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {encounter.departmentName} | {encounter.doctorName}
          </Typography.Text>
          <Tag color={encounter.encounterType === 'emergency' ? 'red' : encounter.encounterType === 'inpatient' ? 'purple' : 'blue'}>
            {t(`encounterType.${encounter.encounterType}`)}
          </Tag>
        </Space>
      </div>
    </div>
  );

  // Right panel tabs
  const rightPanelItems = [
    {
      key: 'orders',
      label: <span><MedicineBoxOutlined /> {t('rightPanel.orders')}</span>,
      children: (
        <div>
          {(encounter.status === 'in_progress' || encounter.status === 'draft') && (
            <div style={{ padding: '8px 12px' }}>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                block
                onClick={() => setOrderFormOpen(true)}
              >
                {t('orders.createOrder')}
              </Button>
            </div>
          )}
          <MedicalOrderPanel orders={encounter.medicalOrders} />
          <OrderEntryForm
            encounterId={encounter.id}
            patientName={encounter.patientName}
            doctorName={encounter.doctorName}
            open={orderFormOpen}
            onClose={() => setOrderFormOpen(false)}
            onSubmit={(newOrders) => {
              console.log('New orders:', newOrders);
            }}
            existingOrders={encounter.medicalOrders}
          />
        </div>
      ),
    },
    {
      key: 'timeline',
      label: <span><FileTextOutlined /> {t('timeline.title')}</span>,
      children: <EncounterTimelineView events={timelineEvents} />,
    },
    {
      key: 'vitals',
      label: <span><ExperimentOutlined /> {t('vitals.vitalsTrend')}</span>,
      children: <VitalSignsChart vitalSigns={encounter.vitalSigns} />,
    },
  ];

  return (
    <div style={{ margin: -24 }}>
      {/* Patient Banner */}
      {patientBanner}

      {/* Encounter Header / Toolbar */}
      <EncounterHeader encounter={encounter} />

      {/* 3-panel layout */}
      <div style={{ display: 'flex', height: 'calc(100vh - 56px - 72px - 48px - 48px)', overflow: 'hidden' }}>
        {/* Left Sidebar */}
        {patient && (
          <PatientSidePanel
            patient={patient}
            encounter={encounter}
            latestVitals={latestVitals}
            previousEncounters={previousEncounters}
          />
        )}

        {/* Main Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: 16, background: '#f5f5f5' }}>
          {/* Vitals Section */}
          {latestVitals && (
            <div style={{ marginBottom: 16 }}>
              <VitalSignsForm initialValues={latestVitals} readOnly={encounter.status === 'signed' || encounter.status === 'completed'} />
            </div>
          )}

          {/* Diagnosis Section (within Assessment) */}
          <Card
            size="small"
            title={t('diagnosis.title')}
            style={{ marginBottom: 16 }}
            extra={
              encounter.status === 'in_progress' || encounter.status === 'draft' ? (
                <DiagnosisSelector
                  onSelect={(icd: ICD10Code) => {
                    // In demo, just log
                    console.log('Selected ICD:', icd);
                  }}
                />
              ) : null
            }
          >
            <DiagnosisTable
              diagnoses={allDiagnoses}
              readOnly={encounter.status === 'signed'}
            />
          </Card>

          {/* SOAP Editor */}
          <Card size="small" style={{ marginBottom: 16 }}>
            <SOAPEditor
              soapNote={encounter.soapNote}
              readOnly={encounter.status === 'signed'}
            />
          </Card>
        </div>

        {/* Right Panel */}
        <div style={{ width: 400, borderLeft: '1px solid #f0f0f0', overflow: 'auto', background: '#fff' }}>
          <Tabs
            defaultActiveKey="orders"
            items={rightPanelItems}
            size="small"
            tabBarStyle={{ paddingLeft: 12, marginBottom: 0 }}
            style={{ height: '100%' }}
          />
        </div>
      </div>
    </div>
  );
}
