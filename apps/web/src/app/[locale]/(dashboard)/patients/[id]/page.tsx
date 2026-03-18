'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Tabs, Card, Descriptions, Table, Tag, Button, Space, Row, Col, Statistic,
  Typography, Empty, Alert, Divider,
} from 'antd';
import {
  EditOutlined, PrinterOutlined, PlusOutlined, ArrowLeftOutlined,
  UserOutlined, PhoneOutlined, MailOutlined, HomeOutlined,
  HeartOutlined, CalendarOutlined,
  MedicineBoxOutlined, SafetyCertificateOutlined, TeamOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PatientBanner } from '@/components/patients/PatientBanner';
import { InsuranceCard } from '@/components/patients/InsuranceCard';
import { MedicalHistoryTimeline } from '@/components/patients/MedicalHistoryTimeline';
import { EncounterHistoryTimeline } from '@/components/patients/EncounterHistory';
import { formatDate, calculateAge } from '@/lib/utils';
import { findPatientById } from '@/mocks/patientsFull';
import type { Allergy, AllergySeverity } from '@/types/patient';
import type { ColumnsType } from 'antd/es/table';

const { Text, Title } = Typography;

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('patients');
  const tMenu = useTranslations('menu');
  const patientId = params.id as string;
  const patient = findPatientById(patientId);

  if (!patient) {
    return (
      <div style={{ padding: 48, textAlign: 'center' }}>
        <Empty description={t('detail.notFound')} />
        <Button type="primary" onClick={() => router.push('/patients')} style={{ marginTop: 16 }}>
          {t('detail.backToList')}
        </Button>
      </div>
    );
  }

  const allergySeverityConfig: Record<AllergySeverity, { color: string; label: string }> = {
    mild: { color: 'gold', label: t('allergySeverityOptions.mild') },
    moderate: { color: 'orange', label: t('allergySeverityOptions.moderate') },
    severe: { color: 'red', label: t('allergySeverityOptions.severe') },
    life_threatening: { color: '#cf1322', label: t('allergySeverityOptions.lifeThreatening') },
  };

  // Allergy table columns
  const allergyColumns: ColumnsType<Allergy> = [
    { title: t('formLabels.allergen'), dataIndex: 'substance', key: 'substance', render: (text: string, _record: Allergy) => <Text strong>{text}</Text> },
    { title: t('formLabels.allergyType'), dataIndex: 'typeLabel', key: 'typeLabel', render: (text: string) => <Tag>{text}</Tag> },
    {
      title: t('formLabels.allergySeverity'),
      dataIndex: 'severity',
      key: 'severity',
      render: (severity: AllergySeverity) => {
        const cfg = allergySeverityConfig[severity];
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    { title: t('table.statusColumn'), dataIndex: 'statusLabel', key: 'statusLabel' },
    { title: t('formLabels.reaction'), dataIndex: 'reaction', key: 'reaction' },
    { title: t('allergy_detail.reportedDate'), dataIndex: 'onsetDate', key: 'onsetDate', render: (d: string | undefined) => d ? formatDate(d) : '-' },
  ];

  // Tab items
  const tabItems = [
    {
      key: 'overview',
      label: t('tabs.overview'),
      children: (
        <Row gutter={[24, 24]}>
          {/* Basic info card */}
          <Col xs={24} lg={16}>
            <Card title={<><UserOutlined /> {t('detail.basicInfo')}</>} size="small">
              <Descriptions column={{ xs: 1, sm: 2 }} size="small" bordered>
                <Descriptions.Item label={t('fullName')}>{patient.fullName}</Descriptions.Item>
                <Descriptions.Item label={t('mrn')}>
                  <Text code style={{ fontFamily: 'monospace' }}>{patient.mrn}</Text>
                </Descriptions.Item>
                <Descriptions.Item label={t('dateOfBirth')}>
                  {formatDate(patient.dateOfBirth)} ({calculateAge(patient.dateOfBirth)} {t('table.ageUnit')})
                </Descriptions.Item>
                <Descriptions.Item label={t('gender')}>{patient.genderLabel}</Descriptions.Item>
                <Descriptions.Item label={t('phone')}>
                  <PhoneOutlined style={{ marginRight: 4 }} />{patient.phone}
                </Descriptions.Item>
                <Descriptions.Item label={t('email')}>
                  {patient.email ? <><MailOutlined style={{ marginRight: 4 }} />{patient.email}</> : '-'}
                </Descriptions.Item>
                <Descriptions.Item label={t('bloodType')}>
                  {patient.bloodType ? <Tag color="red"><HeartOutlined /> {patient.bloodType}</Tag> : '-'}
                </Descriptions.Item>
                <Descriptions.Item label={t('cccd')}>
                  {patient.nationalId ? <Text code style={{ fontFamily: 'monospace' }}>{patient.nationalId}</Text> : '-'}
                </Descriptions.Item>
                <Descriptions.Item label={t('address')} span={2}>
                  {patient.address ? <><HomeOutlined style={{ marginRight: 4 }} />{patient.address.fullAddress}</> : '-'}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>

          {/* Stats & Insurance summary */}
          <Col xs={24} lg={8}>
            <Card title={t('detail.statistics')} size="small" style={{ marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={12}>
                  <Statistic title={t('detail.totalEncounters')} value={patient.totalEncounters} prefix={<CalendarOutlined />} />
                </Col>
                <Col span={12}>
                  <Statistic
                    title={t('detail.lastVisit')}
                    value={patient.lastVisitDate ? formatDate(patient.lastVisitDate) : t('detail.noVisitYet')}
                    valueStyle={{ fontSize: 16 }}
                  />
                </Col>
              </Row>
            </Card>

            {/* Insurance quick view */}
            <Card title={<><SafetyCertificateOutlined /> {t('tabs.insurance')}</>} size="small" style={{ marginBottom: 16 }}>
              {patient.insurance.length > 0 ? (
                patient.insurance.map((ins) => (
                  <InsuranceCard key={ins.id} insurance={ins} />
                ))
              ) : (
                <Text type="secondary">{t('detail.noInsuranceInfo')}</Text>
              )}
            </Card>

            {/* Emergency contacts quick view */}
            <Card title={<><TeamOutlined /> {t('emergencyContact')}</>} size="small">
              {patient.emergencyContacts.length > 0 ? (
                patient.emergencyContacts.map((ec) => (
                  <div key={ec.id} style={{ marginBottom: 8, padding: '8px 12px', background: '#fafafa', borderRadius: 6 }}>
                    <Text strong>{ec.fullName}</Text>
                    <Tag style={{ marginLeft: 8 }}>{ec.relationshipLabel}</Tag>
                    <div>
                      <PhoneOutlined style={{ marginRight: 4, color: '#8c8c8c' }} />
                      <Text>{ec.phone}</Text>
                    </div>
                  </div>
                ))
              ) : (
                <Text type="secondary">{t('detail.noEmergencyContact')}</Text>
              )}
            </Card>
          </Col>
        </Row>
      ),
    },
    {
      key: 'demographics',
      label: t('tabs.personalInfo'),
      children: (
        <Card size="small">
          <Descriptions column={{ xs: 1, sm: 2, md: 3 }} bordered size="small">
            <Descriptions.Item label={t('lastName')}>{patient.lastName}</Descriptions.Item>
            <Descriptions.Item label={t('firstName')}>{patient.firstName}</Descriptions.Item>
            <Descriptions.Item label={t('gender')}>{patient.genderLabel}</Descriptions.Item>
            <Descriptions.Item label={t('dateOfBirth')}>{formatDate(patient.dateOfBirth)}</Descriptions.Item>
            <Descriptions.Item label={t('age')}>{calculateAge(patient.dateOfBirth)}</Descriptions.Item>
            <Descriptions.Item label={t('cccd')}>
              {patient.nationalId ? <Text code>{patient.nationalId}</Text> : '-'}
            </Descriptions.Item>
            <Descriptions.Item label={t('bloodType')}>{patient.bloodType ?? '-'}</Descriptions.Item>
            <Descriptions.Item label={t('ethnicity')}>{patient.ethnicity ?? '-'}</Descriptions.Item>
            <Descriptions.Item label={t('nationality')}>{patient.nationality === 'VN' ? t('detail.vietnamNationality') : patient.nationality}</Descriptions.Item>
            <Descriptions.Item label={t('occupation')}>{patient.occupation ?? '-'}</Descriptions.Item>
            <Descriptions.Item label={t('maritalStatus')}>{patient.maritalStatusLabel ?? '-'}</Descriptions.Item>
            <Descriptions.Item label={t('phone')}>{patient.phone}</Descriptions.Item>
            <Descriptions.Item label={t('email')}>{patient.email ?? '-'}</Descriptions.Item>
            <Descriptions.Item label={t('address')} span={2}>
              {patient.address?.fullAddress ?? '-'}
            </Descriptions.Item>
          </Descriptions>

          <Divider />
          <Title level={5}><TeamOutlined /> {t('detail.emergencyContactTitle')}</Title>
          {patient.emergencyContacts.length > 0 ? (
            <Table
              dataSource={patient.emergencyContacts}
              rowKey="id"
              pagination={false}
              size="small"
              columns={[
                { title: t('detail.orderColumn'), key: 'priority', dataIndex: 'priority', width: 60 },
                { title: t('detail.nameColumn'), dataIndex: 'fullName', key: 'fullName' },
                { title: t('detail.relationshipColumn'), dataIndex: 'relationshipLabel', key: 'relationship' },
                { title: t('detail.phoneColumn'), dataIndex: 'phone', key: 'phone', render: (p: string) => <span style={{ fontFamily: 'monospace' }}>{p}</span> },
                { title: t('detail.addressColumn'), dataIndex: 'address', key: 'address', render: (a: string | undefined) => a ?? '-' },
              ]}
            />
          ) : (
            <Empty description={t('detail.noInfo')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
          )}
        </Card>
      ),
    },
    {
      key: 'insurance',
      label: t('tabs.insurance'),
      children: (
        <div>
          {patient.insurance.length > 0 ? (
            patient.insurance.map((ins) => (
              <InsuranceCard key={ins.id} insurance={ins} />
            ))
          ) : (
            <Card>
              <Empty description={t('detail.noInsuranceInfo')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
            </Card>
          )}
        </div>
      ),
    },
    {
      key: 'medicalHistory',
      label: t('tabs.medicalHistory'),
      children: (
        <Card title={<><MedicineBoxOutlined /> {t('detail.personalMedicalHistory')}</>} size="small">
          <MedicalHistoryTimeline history={patient.medicalHistory} />
        </Card>
      ),
    },
    {
      key: 'allergies',
      label: (
        <span>
          {t('tabs.allergies')}
          {patient.allergies.length > 0 && (
            <Tag color="red" style={{ marginLeft: 8 }}>{patient.allergies.length}</Tag>
          )}
        </span>
      ),
      children: (
        <div>
          {patient.allergies.some((a) => a.severity === 'life_threatening') && (
            <Alert
              type="error"
              showIcon
              message={t('detail.lifeThreatAllergyWarning')}
              description={patient.allergies.filter((a) => a.severity === 'life_threatening').map((a) => `${a.substance}: ${a.reaction}`).join('; ')}
              style={{ marginBottom: 16 }}
              banner
            />
          )}
          {patient.allergies.length > 0 ? (
            <Card size="small">
              <Table
                dataSource={patient.allergies}
                columns={allergyColumns}
                rowKey="id"
                pagination={false}
                size="small"
                rowClassName={(record) =>
                  record.severity === 'life_threatening' ? 'bg-red-50' : record.severity === 'severe' ? 'bg-orange-50' : ''
                }
              />
            </Card>
          ) : (
            <Card>
              <Alert type="success" message={t('detail.noKnownAllergy')} showIcon />
            </Card>
          )}
        </div>
      ),
    },
    {
      key: 'encounters',
      label: t('tabs.encounters'),
      children: (
        <Card title={<><CalendarOutlined /> {t('encounter.history')}</>} size="small">
          <EncounterHistoryTimeline encounters={patient.encounterHistory} />
        </Card>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title=""
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('patients'), href: '/patients' },
          { title: patient.fullName },
        ]}
        extra={
          <Space>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/patients')}>
              {t('detail.back')}
            </Button>
            <Button icon={<PrinterOutlined />}>{t('detail.printRecord')}</Button>
            <Button icon={<EditOutlined />} onClick={() => router.push(`/patients/${patient.id}/edit`)}>
              {t('detail.editInfo')}
            </Button>
            <Button type="primary" icon={<PlusOutlined />}>
              {t('detail.createEncounter')}
            </Button>
          </Space>
        }
      />

      {/* Patient Banner - Sticky */}
      <PatientBanner patient={patient} />

      {/* Tabs */}
      <div style={{ marginTop: 16 }}>
        <Tabs
          defaultActiveKey="overview"
          items={tabItems}
          size="large"
          tabBarStyle={{ marginBottom: 16 }}
        />
      </div>
    </div>
  );
}
