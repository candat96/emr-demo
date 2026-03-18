'use client';

import React, { useState } from 'react';
import {
  Form, Input, DatePicker, Select, Steps, Button, Space, Card, Row, Col,
  Divider, Alert, message, Descriptions, Result,
} from 'antd';
import {
  UserOutlined, HomeOutlined, SafetyCertificateOutlined,
  MedicineBoxOutlined, CheckCircleOutlined, PlusOutlined, MinusCircleOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { AddressSelector } from './AddressSelector';
import { formatDate } from '@/lib/utils';
import { ethnicities, occupations } from '@/mocks/address';
import { mockPatientsFull } from '@/mocks/patientsFull';
import type { Patient, BloodType, MaritalStatus, AllergyType, AllergySeverity, MedicalHistoryStatus } from '@/types/patient';

// -------------------------------------------------------
// Options (non-translatable values like blood types)
// -------------------------------------------------------
const bloodTypeOptions: { label: string; value: BloodType }[] = [
  { label: 'A+', value: 'A+' }, { label: 'A-', value: 'A-' },
  { label: 'B+', value: 'B+' }, { label: 'B-', value: 'B-' },
  { label: 'AB+', value: 'AB+' }, { label: 'AB-', value: 'AB-' },
  { label: 'O+', value: 'O+' }, { label: 'O-', value: 'O-' },
];

const copayRateOptions = [
  { label: '0%', value: 0 },
  { label: '5%', value: 5 },
  { label: '20%', value: 20 },
  { label: '40%', value: 40 },
  { label: '100%', value: 100 },
];

// -------------------------------------------------------
// Component
// -------------------------------------------------------
interface PatientFormProps {
  patient?: Patient;
  mode: 'create' | 'edit';
}

export function PatientForm({ patient, mode }: PatientFormProps) {
  const router = useRouter();
  const t = useTranslations('patients');
  const tCommon = useTranslations('common');

  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Translated options
  const genderOptions = [
    { label: t('genderOptions.male'), value: 'male' },
    { label: t('genderOptions.female'), value: 'female' },
    { label: t('genderOptions.other'), value: 'other' },
  ];

  const maritalStatusOptions: { label: string; value: MaritalStatus }[] = [
    { label: t('maritalStatusOptions.single'), value: 'single' },
    { label: t('maritalStatusOptions.married'), value: 'married' },
    { label: t('maritalStatusOptions.divorced'), value: 'divorced' },
    { label: t('maritalStatusOptions.widowed'), value: 'widowed' },
    { label: t('maritalStatusOptions.unknown'), value: 'unknown' },
  ];

  const allergyTypeOptions: { label: string; value: AllergyType }[] = [
    { label: t('allergyTypeOptions.drug'), value: 'drug' },
    { label: t('allergyTypeOptions.food'), value: 'food' },
    { label: t('allergyTypeOptions.chemical'), value: 'chemical' },
    { label: t('allergyTypeOptions.environment'), value: 'environment' },
    { label: t('allergyTypeOptions.latex'), value: 'latex' },
    { label: t('allergyTypeOptions.other'), value: 'other' },
  ];

  const allergySeverityOptions: { label: string; value: AllergySeverity }[] = [
    { label: t('allergySeverityOptions.mild'), value: 'mild' },
    { label: t('allergySeverityOptions.moderate'), value: 'moderate' },
    { label: t('allergySeverityOptions.severe'), value: 'severe' },
    { label: t('allergySeverityOptions.lifeThreatening'), value: 'life_threatening' },
  ];

  const medicalHistoryStatusOptions: { label: string; value: MedicalHistoryStatus }[] = [
    { label: t('medicalHistoryStatusOptions.activeTreatment'), value: 'active_treatment' },
    { label: t('medicalHistoryStatusOptions.resolved'), value: 'resolved' },
    { label: t('medicalHistoryStatusOptions.chronic'), value: 'chronic' },
    { label: t('medicalHistoryStatusOptions.unknown'), value: 'unknown' },
  ];

  const steps = [
    { title: t('form.step1'), icon: <UserOutlined /> },
    { title: t('form.step2'), icon: <HomeOutlined /> },
    { title: t('form.step3'), icon: <SafetyCertificateOutlined /> },
    { title: t('form.step4'), icon: <MedicineBoxOutlined /> },
    { title: t('form.step5'), icon: <CheckCircleOutlined /> },
  ];

  // Duplicate detection
  const checkDuplicate = () => {
    const nationalId = form.getFieldValue('nationalId');
    const phone = form.getFieldValue('phone');

    if (nationalId) {
      const dup = mockPatientsFull.find((p) => p.nationalId === nationalId && p.id !== patient?.id);
      if (dup) {
        setDuplicateWarning(t('formMessages.duplicateNationalId', { id: nationalId, name: dup.fullName, mrn: dup.mrn }));
        return;
      }
    }
    if (phone) {
      const dup = mockPatientsFull.find((p) => p.phone === phone && p.id !== patient?.id);
      if (dup) {
        setDuplicateWarning(t('formMessages.duplicatePhone', { phone, name: dup.fullName, mrn: dup.mrn }));
        return;
      }
    }
    setDuplicateWarning(null);
  };

  const nextStep = async () => {
    try {
      // Validate fields for current step
      const fieldsToValidate = getFieldsForStep(currentStep);
      await form.validateFields(fieldsToValidate);
      if (currentStep === 0) checkDuplicate();
      setCurrentStep((prev) => prev + 1);
    } catch {
      // Validation failed
    }
  };

  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const getFieldsForStep = (step: number): string[] => {
    switch (step) {
      case 0: return ['lastName', 'firstName', 'dateOfBirth', 'gender', 'phone'];
      case 1: return [];
      case 2: return [];
      case 3: return [];
      default: return [];
    }
  };

  const handleSubmit = () => {
    const values = form.getFieldsValue(true);
    console.log('Form values:', values);
    message.success(mode === 'create' ? t('formMessages.createSuccess') : t('formMessages.updateSuccess'));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Result
        status="success"
        title={mode === 'create' ? t('formMessages.createSuccessTitle') : t('formMessages.updateSuccessTitle')}
        subTitle={mode === 'create' ? t('formMessages.createSuccessSubtitle') : t('formMessages.updateSuccessSubtitle')}
        extra={[
          <Button key="list" onClick={() => router.push('/patients')}>
            {t('title')}
          </Button>,
          <Button type="primary" key="view" onClick={() => router.push(patient ? `/patients/${patient.id}` : '/patients')}>
            {t('formMessages.viewRecord')}
          </Button>,
        ]}
      />
    );
  }

  // Build initial values for edit mode
  const initialValues = patient
    ? {
        lastName: patient.lastName,
        firstName: patient.firstName,
        dateOfBirth: dayjs(patient.dateOfBirth),
        gender: patient.gender,
        nationalId: patient.nationalId,
        phone: patient.phone,
        email: patient.email,
        bloodType: patient.bloodType,
        ethnicity: patient.ethnicity,
        nationality: patient.nationality ?? 'VN',
        occupation: patient.occupation,
        maritalStatus: patient.maritalStatus,
        addressCascade: patient.address
          ? [patient.address.provinceCode, patient.address.districtCode, patient.address.wardCode]
          : undefined,
        streetAddress: patient.address?.streetAddress,
        insuranceCardNumber: patient.insurance[0]?.cardNumber,
        insuranceRegisteredHospitalName: patient.insurance[0]?.registeredHospitalName,
        insuranceRegisteredHospitalCode: patient.insurance[0]?.registeredHospitalCode,
        insuranceEffectiveDate: patient.insurance[0] ? dayjs(patient.insurance[0].effectiveDate) : undefined,
        insuranceExpiryDate: patient.insurance[0] ? dayjs(patient.insurance[0].expiryDate) : undefined,
        insuranceCopayRate: patient.insurance[0]?.copayRate,
        allergies: patient.allergies.map((a) => ({
          substance: a.substance,
          type: a.type,
          severity: a.severity,
          reaction: a.reaction,
        })),
        medicalHistory: patient.medicalHistory.map((h) => ({
          diseaseName: h.diseaseName,
          icdCode: h.icdCode,
          status: h.status,
          notes: h.notes,
        })),
      }
    : { nationality: 'VN', allergies: [], medicalHistory: [] };

  return (
    <div>
      <Steps current={currentStep} items={steps} style={{ marginBottom: 24 }} />

      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        size="large"
      >
        {/* Step 0: Basic Info */}
        <div style={{ display: currentStep === 0 ? 'block' : 'none' }}>
          <Card title={t('form.step1')} size="small">
            {duplicateWarning && (
              <Alert type="warning" message={t('formMessages.duplicateWarning')} description={duplicateWarning} showIcon closable style={{ marginBottom: 16 }} />
            )}
            <Row gutter={16}>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="lastName" label={t('formLabels.lastName')} rules={[{ required: true, message: t('formValidation.lastNameRequired') }]}>
                  <Input placeholder="Nguyen" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="firstName" label={t('formLabels.firstAndMiddleName')} rules={[{ required: true, message: t('formValidation.firstNameRequired') }]}>
                  <Input placeholder="Van An" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="dateOfBirth" label={t('formLabels.dateOfBirth')} rules={[{ required: true, message: t('formValidation.dobRequired') }]}>
                  <DatePicker
                    format="DD/MM/YYYY"
                    placeholder="DD/MM/YYYY"
                    style={{ width: '100%' }}
                    disabledDate={(current) => current && current > dayjs()}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="gender" label={t('formLabels.gender')} rules={[{ required: true, message: t('formValidation.genderRequired') }]}>
                  <Select options={genderOptions} placeholder={t('formPlaceholders.selectGender')} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item
                  name="nationalId"
                  label={t('formLabels.nationalId')}
                  rules={[
                    { pattern: /^(\d{9}|\d{12})$/, message: t('formValidation.nationalIdInvalid') },
                  ]}
                >
                  <Input placeholder="001085012345" maxLength={12} onBlur={checkDuplicate} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item
                  name="phone"
                  label={t('formLabels.phone')}
                  rules={[
                    { required: true, message: t('formValidation.phoneRequired') },
                    { pattern: /^(0|\+84)\d{9}$/, message: t('formValidation.phoneInvalid') },
                  ]}
                >
                  <Input placeholder="0901234567" maxLength={10} onBlur={checkDuplicate} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="email" label={t('formLabels.email')} rules={[{ type: 'email', message: t('formValidation.emailInvalid') }]}>
                  <Input placeholder="email@example.com" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </div>

        {/* Step 1: Address */}
        <div style={{ display: currentStep === 1 ? 'block' : 'none' }}>
          <Card title={t('form.step2')} size="small">
            <Row gutter={16}>
              <Col xs={24}>
                <Form.Item name="addressCascade" label={t('formLabels.addressCascade')}>
                  <AddressSelector />
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item name="streetAddress" label={t('formLabels.streetAddress')}>
                  <Input placeholder="12 Tran Phu" />
                </Form.Item>
              </Col>
            </Row>
            <Divider />
            <Row gutter={16}>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="ethnicity" label={t('formLabels.ethnicity')}>
                  <Select
                    showSearch
                    placeholder={t('formPlaceholders.selectEthnicity')}
                    options={ethnicities.map((e) => ({ label: e, value: e }))}
                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="nationality" label={t('formLabels.nationality')}>
                  <Select
                    options={[
                      { label: t('detail.vietnamNationality'), value: 'VN' },
                      { label: t('genderOptions.other'), value: 'OTHER' },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="occupation" label={t('formLabels.occupation')}>
                  <Select
                    showSearch
                    placeholder={t('formPlaceholders.selectOccupation')}
                    options={occupations.map((o) => ({ label: o, value: o }))}
                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="maritalStatus" label={t('formLabels.maritalStatus')}>
                  <Select options={maritalStatusOptions} placeholder={t('formPlaceholders.selectMaritalStatus')} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </div>

        {/* Step 2: Insurance */}
        <div style={{ display: currentStep === 2 ? 'block' : 'none' }}>
          <Card title={t('form.step3')} size="small">
            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="insuranceCardNumber"
                  label={t('formLabels.insuranceCardNumber')}
                  rules={[{ pattern: /^[A-Z]{2}\d{13}$/, message: t('formValidation.bhytInvalid') }]}
                >
                  <Input placeholder="HN4959801234567" maxLength={15} style={{ fontFamily: 'monospace' }} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item name="insuranceRegisteredHospitalName" label={t('formLabels.registeredHospital')}>
                  <Input placeholder="BV Bach Mai" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item name="insuranceRegisteredHospitalCode" label={t('formLabels.hospitalCode')}>
                  <Input placeholder="01001" maxLength={5} style={{ fontFamily: 'monospace' }} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item name="insuranceEffectiveDate" label={t('formLabels.effectiveDate')}>
                  <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item name="insuranceExpiryDate" label={t('formLabels.expiryDate')}>
                  <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Form.Item name="insuranceCopayRate" label={t('formLabels.copayRate')}>
                  <Select options={copayRateOptions} placeholder={t('formPlaceholders.selectCopayRate')} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </div>

        {/* Step 3: Medical Info */}
        <div style={{ display: currentStep === 3 ? 'block' : 'none' }}>
          <Card title={t('form.step4')} size="small" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col xs={24} sm={12} md={8}>
                <Form.Item name="bloodType" label={t('formLabels.bloodType')}>
                  <Select options={bloodTypeOptions} placeholder={t('formPlaceholders.selectBloodType')} allowClear />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Allergies */}
          <Card title={t('tabs.allergies')} size="small" style={{ marginBottom: 16 }}>
            <Form.List name="allergies">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Card key={key} size="small" style={{ marginBottom: 8, background: '#fafafa' }}>
                      <Row gutter={12}>
                        <Col xs={24} sm={8}>
                          <Form.Item {...restField} name={[name, 'substance']} label={t('formLabels.allergen')} rules={[{ required: true, message: t('formValidation.allergenRequired') }]}>
                            <Input placeholder="Penicillin" />
                          </Form.Item>
                        </Col>
                        <Col xs={12} sm={4}>
                          <Form.Item {...restField} name={[name, 'type']} label={t('formLabels.allergyType')} rules={[{ required: true }]}>
                            <Select options={allergyTypeOptions} placeholder={t('formPlaceholders.selectAllergyType')} />
                          </Form.Item>
                        </Col>
                        <Col xs={12} sm={4}>
                          <Form.Item {...restField} name={[name, 'severity']} label={t('formLabels.allergySeverity')} rules={[{ required: true }]}>
                            <Select options={allergySeverityOptions} placeholder={t('formPlaceholders.selectSeverity')} />
                          </Form.Item>
                        </Col>
                        <Col xs={20} sm={7}>
                          <Form.Item {...restField} name={[name, 'reaction']} label={t('formLabels.reaction')} rules={[{ required: true, message: t('formValidation.reactionRequired') }]}>
                            <Input placeholder={t('formPlaceholders.describeReaction')} />
                          </Form.Item>
                        </Col>
                        <Col xs={4} sm={1} style={{ display: 'flex', alignItems: 'center', paddingTop: 30 }}>
                          <MinusCircleOutlined onClick={() => remove(name)} style={{ color: '#ff4d4f', fontSize: 18 }} />
                        </Col>
                      </Row>
                    </Card>
                  ))}
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    {t('formMessages.addAllergy')}
                  </Button>
                </>
              )}
            </Form.List>
          </Card>

          {/* Medical History */}
          <Card title={t('tabs.medicalHistory')} size="small">
            <Form.List name="medicalHistory">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Card key={key} size="small" style={{ marginBottom: 8, background: '#fafafa' }}>
                      <Row gutter={12}>
                        <Col xs={24} sm={8}>
                          <Form.Item {...restField} name={[name, 'diseaseName']} label={t('formLabels.diseaseName')} rules={[{ required: true, message: t('formValidation.diseaseNameRequired') }]}>
                            <Input placeholder="Tang huyet ap" />
                          </Form.Item>
                        </Col>
                        <Col xs={12} sm={4}>
                          <Form.Item {...restField} name={[name, 'icdCode']} label={t('formLabels.icdCode')}>
                            <Input placeholder="I10" style={{ fontFamily: 'monospace' }} />
                          </Form.Item>
                        </Col>
                        <Col xs={12} sm={4}>
                          <Form.Item {...restField} name={[name, 'status']} label={t('formLabels.historyStatus')} rules={[{ required: true }]}>
                            <Select options={medicalHistoryStatusOptions} placeholder={t('formPlaceholders.selectHistoryStatus')} />
                          </Form.Item>
                        </Col>
                        <Col xs={20} sm={7}>
                          <Form.Item {...restField} name={[name, 'notes']} label={t('formLabels.notes')}>
                            <Input placeholder={t('formLabels.notes')} />
                          </Form.Item>
                        </Col>
                        <Col xs={4} sm={1} style={{ display: 'flex', alignItems: 'center', paddingTop: 30 }}>
                          <MinusCircleOutlined onClick={() => remove(name)} style={{ color: '#ff4d4f', fontSize: 18 }} />
                        </Col>
                      </Row>
                    </Card>
                  ))}
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    {t('formMessages.addMedicalHistory')}
                  </Button>
                </>
              )}
            </Form.List>
          </Card>
        </div>

        {/* Step 4: Confirm */}
        <div style={{ display: currentStep === 4 ? 'block' : 'none' }}>
          <Card title={t('formLabels.confirmInfo')} size="small">
            <Alert
              type="info"
              message={t('formMessages.reviewBeforeSave')}
              showIcon
              style={{ marginBottom: 16 }}
            />
            <Descriptions bordered size="small" column={{ xs: 1, sm: 2 }}>
              <Descriptions.Item label={t('fullName')}>
                {form.getFieldValue('lastName')} {form.getFieldValue('firstName')}
              </Descriptions.Item>
              <Descriptions.Item label={t('gender')}>
                {genderOptions.find((g) => g.value === form.getFieldValue('gender'))?.label ?? '-'}
              </Descriptions.Item>
              <Descriptions.Item label={t('dateOfBirth')}>
                {form.getFieldValue('dateOfBirth') ? formatDate(form.getFieldValue('dateOfBirth').toISOString()) : '-'}
              </Descriptions.Item>
              <Descriptions.Item label={t('cccd')}>{form.getFieldValue('nationalId') || '-'}</Descriptions.Item>
              <Descriptions.Item label={t('phone')}>{form.getFieldValue('phone') || '-'}</Descriptions.Item>
              <Descriptions.Item label={t('email')}>{form.getFieldValue('email') || '-'}</Descriptions.Item>
              <Descriptions.Item label={t('bloodType')}>{form.getFieldValue('bloodType') || '-'}</Descriptions.Item>
              <Descriptions.Item label={t('formLabels.insuranceCardNumber')}>{form.getFieldValue('insuranceCardNumber') || t('table.noInsurance')}</Descriptions.Item>
              <Descriptions.Item label={t('formLabels.numberOfAllergies')}>
                {(form.getFieldValue('allergies') as Array<unknown> | undefined)?.length ?? 0}
              </Descriptions.Item>
              <Descriptions.Item label={t('formLabels.numberOfHistory')}>
                {(form.getFieldValue('medicalHistory') as Array<unknown> | undefined)?.length ?? 0}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </div>

        {/* Navigation buttons */}
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/patients')}>
            {tCommon('cancel')}
          </Button>
          <Space>
            {currentStep > 0 && (
              <Button onClick={prevStep}>{tCommon('back')}</Button>
            )}
            {currentStep < steps.length - 1 && (
              <Button type="primary" onClick={nextStep}>
                {tCommon('next')}
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button type="primary" onClick={handleSubmit} icon={<CheckCircleOutlined />}>
                {mode === 'create' ? t('formMessages.createPatient') : t('formMessages.saveChanges')}
              </Button>
            )}
          </Space>
        </div>
      </Form>
    </div>
  );
}
