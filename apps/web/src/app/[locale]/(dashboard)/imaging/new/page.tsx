'use client';

import React, { useState } from 'react';
import {
  Card, Form, Input, Select, Radio, Button, Space, Typography, Alert,
  Divider, message, AutoComplete, Tag, Descriptions,
} from 'antd';
import {
  ArrowLeftOutlined,
  SaveOutlined,
  SendOutlined,
  WarningOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ModalityBadge } from '@/components/imaging/ModalityBadge';
import { BodySiteSelector } from '@/components/imaging/BodySiteSelector';
import { PregnancyWarning } from '@/components/imaging/PregnancyWarning';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { MODALITY_CONFIG } from '@/types/imaging';
import type { Modality, BodySite } from '@/types/imaging';

const { TextArea } = Input;
const { Title, Text } = Typography;

// Exam catalog mock
const EXAM_CATALOG: Array<{ modality: Modality; nameVi: string; nameEn: string; hasContrast: boolean }> = [
  { modality: 'xray', nameVi: 'X-quang ng\u1ef1c th\u1eb3ng', nameEn: 'Chest X-ray PA', hasContrast: false },
  { modality: 'xray', nameVi: 'X-quang ng\u1ef1c th\u1eb3ng ngh\u00eang', nameEn: 'Chest X-ray PA & Lateral', hasContrast: false },
  { modality: 'xray', nameVi: 'X-quang c\u1ed9t s\u1ed1ng c\u1ed5 2 t\u01b0 th\u1ebf', nameEn: 'Cervical Spine X-ray 2 views', hasContrast: false },
  { modality: 'xray', nameVi: 'X-quang c\u1ed9t s\u1ed1ng th\u1eaft l\u01b0ng', nameEn: 'Lumbar Spine X-ray', hasContrast: false },
  { modality: 'xray', nameVi: 'X-quang kh\u1edbp g\u1ed1i', nameEn: 'Knee X-ray', hasContrast: false },
  { modality: 'xray', nameVi: 'X-quang c\u1ed5 tay', nameEn: 'Wrist X-ray', hasContrast: false },
  { modality: 'ct', nameVi: 'CT s\u1ecd n\u00e3o kh\u00f4ng ti\u00eam', nameEn: 'Non-contrast Brain CT', hasContrast: false },
  { modality: 'ct', nameVi: 'CT s\u1ecd n\u00e3o c\u00f3 ti\u00eam thu\u1ed1c c\u1ea3n quang', nameEn: 'Contrast Brain CT', hasContrast: true },
  { modality: 'ct', nameVi: 'CT ng\u1ef1c c\u00f3 ti\u00eam thu\u1ed1c c\u1ea3n quang', nameEn: 'Contrast-enhanced Chest CT', hasContrast: true },
  { modality: 'ct', nameVi: 'CT b\u1ee5ng ch\u1eadu c\u00f3 ti\u00eam', nameEn: 'Contrast Abdominopelvic CT', hasContrast: true },
  { modality: 'ct', nameVi: 'CT c\u1ed9t s\u1ed1ng th\u1eaft l\u01b0ng', nameEn: 'Lumbar Spine CT', hasContrast: false },
  { modality: 'mri', nameVi: 'MRI s\u1ecd n\u00e3o kh\u00f4ng ti\u00eam', nameEn: 'Non-contrast Brain MRI', hasContrast: false },
  { modality: 'mri', nameVi: 'MRI s\u1ecd n\u00e3o c\u00f3 ti\u00eam thu\u1ed1c \u0111\u1ed1i quang t\u1eeb', nameEn: 'Brain MRI with contrast', hasContrast: true },
  { modality: 'mri', nameVi: 'MRI c\u1ed9t s\u1ed1ng th\u1eaft l\u01b0ng', nameEn: 'Lumbar Spine MRI', hasContrast: false },
  { modality: 'mri', nameVi: 'MRI kh\u1edbp vai', nameEn: 'Shoulder MRI', hasContrast: false },
  { modality: 'mri', nameVi: 'MRI kh\u1edbp g\u1ed1i', nameEn: 'Knee MRI', hasContrast: false },
  { modality: 'ultrasound', nameVi: 'Si\u00eau \u00e2m b\u1ee5ng t\u1ed5ng qu\u00e1t', nameEn: 'Abdominal Ultrasound', hasContrast: false },
  { modality: 'ultrasound', nameVi: 'Si\u00eau \u00e2m thai', nameEn: 'Obstetric Ultrasound', hasContrast: false },
  { modality: 'ultrasound', nameVi: 'Si\u00eau \u00e2m tim qua th\u00e0nh ng\u1ef1c', nameEn: 'Transthoracic Echocardiography', hasContrast: false },
  { modality: 'ultrasound', nameVi: 'Si\u00eau \u00e2m Doppler m\u1ea1ch c\u1ed5', nameEn: 'Carotid Doppler Ultrasound', hasContrast: false },
  { modality: 'ultrasound', nameVi: 'Si\u00eau \u00e2m \u0111\u1ea7u d\u00f2 \u00e2m \u0111\u1ea1o', nameEn: 'Transvaginal Ultrasound', hasContrast: false },
  { modality: 'mammography', nameVi: 'Ch\u1ee5p nh\u0169 \u1ea3nh hai b\u00ean', nameEn: 'Bilateral Mammography', hasContrast: false },
  { modality: 'pet_ct', nameVi: 'PET-CT to\u00e0n th\u00e2n FDG', nameEn: 'Whole-body FDG PET-CT', hasContrast: true },
  { modality: 'fluoroscopy', nameVi: 'Chi\u1ebfu X-quang d\u1ea1 d\u00e0y c\u00f3 thu\u1ed1c c\u1ea3n quang', nameEn: 'Upper GI Fluoroscopy with contrast', hasContrast: true },
  { modality: 'angiography', nameVi: 'Ch\u1ee5p m\u1ea1ch v\u00e0nh', nameEn: 'Coronary Angiography', hasContrast: true },
];

export default function NewImagingOrderPage() {
  const router = useRouter();
  const t = useTranslations('imaging');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');
  const [form] = Form.useForm();

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [selectedModality, setSelectedModality] = useState<Modality | null>(null);
  const [selectedExam, setSelectedExam] = useState<typeof EXAM_CATALOG[0] | null>(null);
  const [pregnancyConfirm, setPregnancyConfirm] = useState<string | undefined>(undefined);

  const selectedPatient = mockPatientsFull.find((p) => p.id === selectedPatientId);

  const patientOptions = mockPatientsFull.map((p) => ({
    value: p.id,
    label: `${p.fullName} - ${p.mrn}`,
    patient: p,
  }));

  const filteredExams = selectedModality
    ? EXAM_CATALOG.filter((e) => e.modality === selectedModality)
    : EXAM_CATALOG;

  const handleExamSelect = (examName: string) => {
    const exam = EXAM_CATALOG.find((e) => e.nameVi === examName);
    if (exam) {
      setSelectedExam(exam);
      setSelectedModality(exam.modality);
      form.setFieldsValue({ modality: exam.modality });
    }
  };

  const hasRadiation = selectedExam ? MODALITY_CONFIG[selectedExam.modality]?.hasRadiation ?? false : false;

  // Contrast allergy check simulation
  const hasContrastAllergy = selectedPatient?.allergies?.some(
    (a) => a.substance?.toLowerCase().includes('iod') || a.substance?.toLowerCase().includes('contrast')
  ) ?? false;

  const handleSubmit = () => {
    form.validateFields().then(() => {
      message.success(t('newOrder.submitted'));
      router.push('/imaging');
    });
  };

  return (
    <div>
      <PageHeader
        title={t('newOrder.title')}
        breadcrumbs={[
          { title: tMenu('imaging'), href: '/imaging' },
          { title: t('newOrder.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/imaging')}>
            {tCommon('back')}
          </Button>
        }
      />

      <Form form={form} layout="vertical" style={{ maxWidth: 900 }}>
        {/* Patient Selection */}
        <Card title={t('newOrder.selectPatient')} size="small" style={{ marginBottom: 16 }}>
          <Form.Item
            name="patientId"
            label={t('newOrder.patient')}
            rules={[{ required: true, message: t('newOrder.patientRequired') }]}
          >
            <Select
              showSearch
              placeholder={t('newOrder.searchPatient')}
              filterOption={(input, option) =>
                (option?.label?.toString() ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={patientOptions}
              onChange={(val) => setSelectedPatientId(val as string)}
              style={{ width: '100%' }}
            />
          </Form.Item>
          {selectedPatient && (
            <Descriptions size="small" column={3} bordered>
              <Descriptions.Item label={t('newOrder.patientName')}>
                <Text strong>{selectedPatient.fullName}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="MRN">
                <Text code>{selectedPatient.mrn}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('newOrder.gender')}>
                {selectedPatient.gender === 'male' ? tCommon('male') : tCommon('female')}
                {' / '}
                {selectedPatient.dateOfBirth}
              </Descriptions.Item>
            </Descriptions>
          )}
        </Card>

        {/* Exam Selection */}
        <Card title={t('newOrder.examSelection')} size="small" style={{ marginBottom: 16 }}>
          {/* Modality */}
          <Form.Item name="modality" label={t('newOrder.modality')}>
            <Select
              placeholder={t('newOrder.selectModality')}
              onChange={(val) => {
                setSelectedModality(val as Modality);
                setSelectedExam(null);
              }}
              allowClear
              options={Object.entries(MODALITY_CONFIG).map(([key, cfg]) => ({
                value: key,
                label: (
                  <Space>
                    <ModalityBadge modality={key as Modality} showLabel={false} />
                    <span>{cfg.labelVi}</span>
                  </Space>
                ),
              }))}
            />
          </Form.Item>

          {/* Exam name */}
          <Form.Item
            name="examName"
            label={t('newOrder.examName')}
            rules={[{ required: true, message: t('newOrder.examRequired') }]}
          >
            <AutoComplete
              placeholder={t('newOrder.searchExam')}
              options={filteredExams.map((e) => ({
                value: e.nameVi,
                label: (
                  <Space>
                    <ModalityBadge modality={e.modality} showLabel />
                    <span>{e.nameVi}</span>
                    {e.hasContrast && <Tag color="orange">{t('newOrder.contrast')}</Tag>}
                  </Space>
                ),
              }))}
              onSelect={handleExamSelect}
              filterOption={(input, option) =>
                (option?.value?.toString() ?? '').toLowerCase().includes(input.toLowerCase())
              }
            />
          </Form.Item>

          {/* Body Site */}
          <Form.Item
            name="bodySite"
            label={t('newOrder.bodySite')}
            rules={[{ required: true, message: t('newOrder.bodySiteRequired') }]}
          >
            <BodySiteSelector />
          </Form.Item>

          {/* Laterality */}
          <Form.Item name="laterality" label={t('newOrder.laterality')}>
            <Radio.Group>
              <Radio value="left">{t('laterality.left')}</Radio>
              <Radio value="right">{t('laterality.right')}</Radio>
              <Radio value="bilateral">{t('laterality.bilateral')}</Radio>
            </Radio.Group>
          </Form.Item>
        </Card>

        {/* Safety Warnings */}
        {selectedPatient && selectedExam && hasContrastAllergy && selectedExam.hasContrast && (
          <Alert
            type="error"
            showIcon
            icon={<WarningOutlined />}
            message={t('newOrder.contrastAllergyTitle')}
            description={t('newOrder.contrastAllergyDescription')}
            style={{ marginBottom: 16, borderLeft: '4px solid #DC2626' }}
          />
        )}

        {selectedPatient && (
          <PregnancyWarning
            patientGender={selectedPatient.gender as 'male' | 'female' | 'other'}
            patientAge={new Date().getFullYear() - new Date(selectedPatient.dateOfBirth).getFullYear()}
            hasRadiation={hasRadiation}
            value={pregnancyConfirm}
            onChange={setPregnancyConfirm}
          />
        )}

        {/* Clinical Information */}
        <Card title={t('newOrder.clinicalInfo')} size="small" style={{ marginBottom: 16 }}>
          <Form.Item
            name="priority"
            label={t('newOrder.priorityLabel')}
            initialValue="routine"
            rules={[{ required: true }]}
          >
            <Radio.Group>
              <Radio.Button value="routine">{t('priority.routine')}</Radio.Button>
              <Radio.Button value="urgent" style={{ color: '#EA580C' }}>{t('priority.urgent')}</Radio.Button>
              <Radio.Button value="stat" style={{ color: '#DC2626' }}>{t('priority.stat')}</Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="clinicalIndication"
            label={t('newOrder.clinicalIndication')}
            rules={[{ required: true, message: t('newOrder.clinicalIndicationRequired') }]}
          >
            <TextArea
              rows={3}
              placeholder={t('newOrder.clinicalIndicationPlaceholder')}
            />
          </Form.Item>

          <Form.Item name="notes" label={t('newOrder.notes')}>
            <TextArea rows={2} placeholder={t('newOrder.notesPlaceholder')} />
          </Form.Item>
        </Card>

        {/* Submit */}
        <Card size="small">
          <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
            <Button onClick={() => router.push('/imaging')}>
              {tCommon('cancel')}
            </Button>
            <Button icon={<SaveOutlined />} onClick={() => message.success(t('newOrder.draftSaved'))}>
              {t('newOrder.saveDraft')}
            </Button>
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSubmit}
              disabled={selectedExam?.hasContrast && hasContrastAllergy}
            >
              {t('newOrder.submitOrder')}
            </Button>
          </Space>
        </Card>
      </Form>
    </div>
  );
}
