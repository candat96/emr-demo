'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, Row, Col, Timeline, Tag, Typography, Result, Space, Descriptions, Empty, Alert, List, Divider } from 'antd';
import {
  ArrowLeftOutlined,
  FileTextOutlined,
  MedicineBoxOutlined,
  WarningOutlined,
  HeartOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { EncounterStatusTag } from '@/components/emr/EncounterStatusTag';
import { getEncounterById, getEncountersByPatient } from '@/mocks/encounters';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { calculateAge, formatDate, formatDateTime } from '@/lib/utils';
import type { Encounter } from '@/types/emr';

export default function PatientSummaryPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('emr');
  const tSummary = useTranslations('emr.summary');
  const tMenu = useTranslations('menu');
  const tPatients = useTranslations('patients');

  // id here is actually an encounter id; we'll get the patient from it
  const encounterId = params.id as string;
  const allEncounters = getEncountersByPatient('');

  // Find encounter to get patientId
  const encounter = getEncounterById(encounterId);

  if (!encounter) {
    return (
      <Result
        status="404"
        title="404"
        extra={<Button onClick={() => router.push('/emr')}>{t('backToList')}</Button>}
      />
    );
  }

  const patient = mockPatientsFull.find((p) => p.id === encounter.patientId);
  const patientEncounters = encounter ? getEncountersByPatient(encounter.patientId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) : [];

  // Collect all unique diagnoses
  const allDiagnoses = patientEncounters.flatMap((e) => {
    const dx = [];
    if (e.primaryDiagnosis) dx.push(e.primaryDiagnosis);
    dx.push(...e.secondaryDiagnoses);
    return dx;
  });
  const uniqueDiagnoses = Array.from(new Map(allDiagnoses.map((d) => [d.icdCode, d])).values());

  // Collect all medications
  const allMeds = patientEncounters.flatMap((e) =>
    e.medicalOrders.filter((o) => o.type === 'medication')
  );

  if (!patient) {
    return (
      <Result
        status="404"
        title="404"
        extra={<Button onClick={() => router.push('/emr')}>{t('backToList')}</Button>}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title={`${tSummary('title')} — ${patient.fullName}`}
        breadcrumbs={[{ title: tMenu('dashboard'), href: '/' }, { title: tMenu('emr'), href: '/emr' }, { title: tSummary('title') }]}
      />

      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => router.push(`/emr/${encounterId}`)}
        style={{ marginBottom: 16 }}
      >
        {t('backToList')}
      </Button>

      {/* Patient Info */}
      <Card style={{ marginBottom: 16 }}>
        <Descriptions column={4} size="small">
          <Descriptions.Item label={tPatients('fullName')}>
            <Typography.Text strong>{patient.fullName}</Typography.Text>
          </Descriptions.Item>
          <Descriptions.Item label={tPatients('mrn')}>{patient.mrn}</Descriptions.Item>
          <Descriptions.Item label={tPatients('gender')}>{patient.genderLabel}</Descriptions.Item>
          <Descriptions.Item label={tPatients('age')}>
            {calculateAge(patient.dateOfBirth)} {tPatients('age')}
          </Descriptions.Item>
          <Descriptions.Item label={tPatients('dateOfBirth')}>{formatDate(patient.dateOfBirth)}</Descriptions.Item>
          <Descriptions.Item label={tPatients('bloodType')}>{patient.bloodType || '—'}</Descriptions.Item>
          <Descriptions.Item label={tPatients('phone')}>{patient.phone}</Descriptions.Item>
          <Descriptions.Item label={tPatients('insurance')}>
            {patient.insurance.length > 0 ? patient.insurance[0]?.cardNumber : '—'}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {/* Allergy Alert */}
      {patient.allergies.length > 0 && (
        <Alert
          type="error"
          showIcon
          icon={<WarningOutlined />}
          message={tPatients('allergyWarning')}
          description={patient.allergies.map((a) => `${a.substance} (${a.severityLabel})`).join(', ')}
          style={{ marginBottom: 16 }}
        />
      )}

      <Row gutter={16}>
        {/* Left: Diagnoses & Medications */}
        <Col span={8}>
          {/* Active Diagnoses */}
          <Card
            title={<Space><FileTextOutlined />{tSummary('activeDiagnoses')}</Space>}
            size="small"
            style={{ marginBottom: 16 }}
          >
            {uniqueDiagnoses.length > 0 ? (
              <List
                size="small"
                dataSource={uniqueDiagnoses}
                renderItem={(dx) => (
                  <List.Item>
                    <div>
                      <Tag color="blue" style={{ fontFamily: 'monospace' }}>{dx.icdCode}</Tag>
                      <Typography.Text style={{ fontSize: 12 }}>{dx.nameVi}</Typography.Text>
                      <div>
                        <Typography.Text type="secondary" style={{ fontSize: 11 }}>{dx.nameEn}</Typography.Text>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}
          </Card>

          {/* Current Medications */}
          <Card
            title={<Space><MedicineBoxOutlined />{tSummary('currentMedications')}</Space>}
            size="small"
            style={{ marginBottom: 16 }}
          >
            {allMeds.length > 0 ? (
              <List
                size="small"
                dataSource={allMeds.slice(0, 10)}
                renderItem={(med) => (
                  <List.Item>
                    <Typography.Text style={{ fontSize: 12 }}>{med.name}</Typography.Text>
                    <Tag color={med.status === 'completed' ? 'green' : 'blue'} style={{ fontSize: 10 }}>
                      {med.status}
                    </Tag>
                  </List.Item>
                )}
              />
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}
          </Card>

          {/* Allergies */}
          <Card
            title={<Space><WarningOutlined style={{ color: '#cf1322' }} />{tSummary('allergyList')}</Space>}
            size="small"
          >
            {patient.allergies.length > 0 ? (
              patient.allergies.map((a) => (
                <Tag
                  key={a.id}
                  color={a.severity === 'life_threatening' ? 'red' : a.severity === 'severe' ? 'volcano' : 'orange'}
                  style={{ marginBottom: 4 }}
                >
                  {a.substance} — {a.severityLabel}
                </Tag>
              ))
            ) : (
              <Tag color="green">{tPatients('noAllergies')}</Tag>
            )}
          </Card>
        </Col>

        {/* Right: Encounter Timeline */}
        <Col span={16}>
          <Card
            title={<Space><ClockCircleOutlined />{tSummary('encounterHistory')}</Space>}
            size="small"
          >
            <Timeline
              items={patientEncounters.map((enc) => ({
                color: enc.status === 'in_progress' ? 'blue' : enc.status === 'completed' || enc.status === 'signed' ? 'green' : 'gray',
                dot: enc.encounterType === 'emergency' ? <WarningOutlined style={{ color: '#cf1322' }} /> : undefined,
                children: (
                  <Card
                    size="small"
                    hoverable
                    onClick={() => router.push(`/emr/${enc.id}`)}
                    style={{ cursor: 'pointer', marginBottom: 4 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <Typography.Text strong>{enc.encounterId}</Typography.Text>
                        <Typography.Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                          {formatDateTime(enc.startTime)}
                        </Typography.Text>
                      </div>
                      <Space>
                        <EncounterStatusTag status={enc.status} />
                        <Tag color={enc.encounterType === 'emergency' ? 'red' : enc.encounterType === 'inpatient' ? 'purple' : 'blue'}>
                          {t(`encounterType.${enc.encounterType}`)}
                        </Tag>
                      </Space>
                    </div>
                    <div style={{ marginTop: 4 }}>
                      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                        {enc.chiefComplaint}
                      </Typography.Text>
                    </div>
                    {enc.primaryDiagnosis && (
                      <div style={{ marginTop: 4 }}>
                        <Tag color="blue" style={{ fontSize: 10 }}>{enc.primaryDiagnosis.icdCode}</Tag>
                        <Typography.Text style={{ fontSize: 12 }}>{enc.primaryDiagnosis.nameVi}</Typography.Text>
                      </div>
                    )}
                    <div style={{ marginTop: 4 }}>
                      <Typography.Text type="secondary" style={{ fontSize: 11 }}>
                        {enc.doctorName} — {enc.departmentName}
                      </Typography.Text>
                    </div>
                  </Card>
                ),
              }))}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
