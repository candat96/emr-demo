'use client';

import React, { useState, useMemo } from 'react';
import { Form, Input, Select, Button, Card, AutoComplete, Space, Typography, Tag, Alert, Radio, Checkbox, Divider, message } from 'antd';
import {
  ArrowLeftOutlined,
  UserOutlined,
  SearchOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { DiagnosisSelector } from '@/components/emr/DiagnosisSelector';
import { ClinicalTemplateSelector } from '@/components/emr/ClinicalTemplateSelector';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { mockDoctors, mockDepartments } from '@/mocks/doctors';
import { mockEncounters } from '@/mocks/encounters';
import { calculateAge, formatDate } from '@/lib/utils';
import type { Patient } from '@/types/patient';
import type { EncounterType, ICD10Code } from '@/types/emr';

const { TextArea } = Input;

export default function NewEncounterPage() {
  const router = useRouter();
  const t = useTranslations('emr');
  const tForm = useTranslations('emr.newEncounterForm');
  const tMenu = useTranslations('menu');
  const tCommon = useTranslations('common');
  const tPatients = useTranslations('patients');

  const [form] = Form.useForm();
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedIcd, setSelectedIcd] = useState<ICD10Code | null>(null);

  // Search patients
  const patientOptions = useMemo(() => {
    if (patientSearch.length < 2) return [];
    const q = patientSearch.toLowerCase();
    return mockPatientsFull
      .filter(
        (p) =>
          p.fullName.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          p.phone.includes(q)
      )
      .slice(0, 8)
      .map((p) => ({
        value: p.id,
        label: (
          <Space>
            <UserOutlined />
            <span>
              <strong>{p.fullName}</strong> ({p.mrn}) - {p.genderLabel},{' '}
              {calculateAge(p.dateOfBirth)} {tPatients('age')}
            </span>
          </Space>
        ),
        patient: p,
      }));
  }, [patientSearch, tPatients]);

  // Check if patient has active encounter
  const hasActiveEncounter = selectedPatient
    ? mockEncounters.some(
        (e) =>
          e.patientId === selectedPatient.id &&
          (e.status === 'in_progress' || e.status === 'draft')
      )
    : false;

  const encounterType = Form.useWatch('encounterType', form);

  const handleSubmit = () => {
    form.validateFields().then(() => {
      message.success(tForm('createSuccess'));
      // In demo, navigate to the first encounter
      router.push('/emr/enc-001');
    });
  };

  return (
    <div>
      <PageHeader
        title={tForm('title')}
        breadcrumbs={[{ title: tMenu('dashboard'), href: '/' }, { title: tMenu('emr'), href: '/emr' }, { title: t('newEncounter') }]}
      />

      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => router.push('/emr')}
        style={{ marginBottom: 16 }}
      >
        {t('backToList')}
      </Button>

      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <Card>
          <Form form={form} layout="vertical" size="large" initialValues={{ encounterType: 'outpatient', priority: 'normal' }}>
            {/* Patient Selection */}
            <Form.Item
              label={<Typography.Text strong>{tForm('selectPatient')}</Typography.Text>}
              required
            >
              <AutoComplete
                options={patientOptions}
                value={patientSearch}
                onSearch={setPatientSearch}
                onSelect={(_val: string, option: { patient?: Patient }) => {
                  if (option.patient) {
                    setSelectedPatient(option.patient);
                    setPatientSearch(option.patient.fullName);
                    form.setFieldValue('patientId', option.patient.id);
                  }
                }}
                style={{ width: '100%' }}
              >
                <Input
                  prefix={<SearchOutlined />}
                  placeholder={tForm('searchPatient')}
                  allowClear
                  onClear={() => {
                    setSelectedPatient(null);
                    setPatientSearch('');
                  }}
                />
              </AutoComplete>
            </Form.Item>

            {/* Selected Patient Card */}
            {selectedPatient && (
              <Card size="small" style={{ marginBottom: 16, background: '#fafafa' }}>
                <Space direction="vertical" style={{ width: '100%' }} size={4}>
                  <Typography.Title level={5} style={{ margin: 0 }}>
                    {selectedPatient.fullName}
                  </Typography.Title>
                  <Typography.Text type="secondary">
                    {selectedPatient.mrn} | {selectedPatient.genderLabel},{' '}
                    {calculateAge(selectedPatient.dateOfBirth)} {tPatients('age')}
                  </Typography.Text>
                  {selectedPatient.allergies.length > 0 && (
                    <Alert
                      type="error"
                      showIcon
                      icon={<WarningOutlined />}
                      message={
                        <span style={{ fontSize: 12 }}>
                          {tPatients('allergyWarning')}:{' '}
                          {selectedPatient.allergies.map((a) => a.substance).join(', ')}
                        </span>
                      }
                      style={{ padding: '4px 12px' }}
                    />
                  )}
                </Space>
              </Card>
            )}

            {/* Active encounter warning */}
            {hasActiveEncounter && encounterType !== 'emergency' && (
              <Alert
                type="error"
                showIcon
                message={tForm('existingEncounterWarning')}
                description={tForm('existingEncounterMessage')}
                style={{ marginBottom: 16 }}
              />
            )}
            {hasActiveEncounter && encounterType === 'emergency' && (
              <Alert
                type="warning"
                showIcon
                message={tForm('existingEncounterWarning')}
                style={{ marginBottom: 16 }}
              />
            )}

            <Divider />

            {/* Encounter Type */}
            <Form.Item
              name="encounterType"
              label={<Typography.Text strong>{tForm('encounterType')}</Typography.Text>}
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { value: 'outpatient', label: t('encounterType.outpatient') },
                  { value: 'inpatient', label: t('encounterType.inpatient') },
                  { value: 'emergency', label: t('encounterType.emergency') },
                ]}
              />
            </Form.Item>

            {/* Department */}
            <Form.Item
              name="departmentId"
              label={<Typography.Text strong>{tForm('department')}</Typography.Text>}
              rules={[{ required: true }]}
            >
              <Select
                placeholder={tCommon('selectPlaceholder')}
                options={mockDepartments.map((d) => ({ value: d.id, label: d.name }))}
              />
            </Form.Item>

            {/* Doctor */}
            <Form.Item
              name="doctorId"
              label={<Typography.Text strong>{tForm('doctor')}</Typography.Text>}
              rules={[{ required: true }]}
            >
              <Select
                placeholder={tCommon('selectPlaceholder')}
                options={mockDoctors.map((d) => ({
                  value: d.id,
                  label: `${d.fullName} — ${d.departmentName}`,
                }))}
              />
            </Form.Item>

            {/* Priority */}
            <Form.Item
              name="priority"
              label={<Typography.Text strong>{tForm('priority')}</Typography.Text>}
            >
              <Radio.Group>
                <Radio value="normal">{tForm('priorityNormal')}</Radio>
                <Radio value="urgent">{tForm('priorityUrgent')}</Radio>
                <Radio value="emergency">{tForm('priorityEmergency')}</Radio>
              </Radio.Group>
            </Form.Item>

            <Divider />

            {/* Chief Complaint */}
            <Form.Item
              name="chiefComplaint"
              label={<Typography.Text strong>{tForm('chiefComplaint')}</Typography.Text>}
              rules={[{ required: true }]}
            >
              <TextArea
                rows={3}
                placeholder={tForm('chiefComplaintPlaceholder')}
              />
            </Form.Item>

            {/* Preliminary ICD */}
            <Form.Item
              label={
                <Space>
                  <Typography.Text strong>{tForm('preliminaryIcd')}</Typography.Text>
                  <Tag>{tCommon('optional')}</Tag>
                </Space>
              }
            >
              <DiagnosisSelector
                onSelect={(icd) => setSelectedIcd(icd)}
              />
              {selectedIcd && (
                <Tag
                  color="blue"
                  closable
                  onClose={() => setSelectedIcd(null)}
                  style={{ marginTop: 8 }}
                >
                  <strong>{selectedIcd.code}</strong> — {selectedIcd.nameVi}
                </Tag>
              )}
            </Form.Item>

            {/* Template */}
            <Form.Item>
              <Checkbox>{tForm('applyTemplate')}</Checkbox>
            </Form.Item>

            <Divider />

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
              <Button onClick={() => router.push('/emr')} size="large">
                {tCommon('cancel')}
              </Button>
              <Button
                type="primary"
                size="large"
                onClick={handleSubmit}
                disabled={!selectedPatient || (hasActiveEncounter && encounterType !== 'emergency')}
              >
                {t('newEncounter')}
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}
