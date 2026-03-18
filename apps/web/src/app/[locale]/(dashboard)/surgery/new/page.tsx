'use client';

import React, { useState } from 'react';
import {
  Card, Steps, Button, Form, Input, Select, DatePicker, InputNumber, TimePicker,
  Descriptions, Tag, Alert, Space, Typography, Radio, message, Divider, Row, Col,
} from 'antd';
import {
  ArrowLeftOutlined,
  UserOutlined,
  MedicineBoxOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import dayjs from 'dayjs';
import { PageHeader } from '@/components/common/PageHeader';
import { SurgeryPriorityTag } from '@/components/surgery/SurgeryPriorityTag';
import { mockOperatingRooms, mockSurgeryCases } from '@/mocks/surgeryData';
import type { SurgeryPriority, Laterality, AnesthesiaType } from '@/types/surgery';

const { Text, Title } = Typography;
const { TextArea } = Input;

// Mock patients for selection
const mockPatients = [
  { id: 'p-new-1', name: 'Lê Văn Quang', mrn: 'BN-20260200', age: 55, gender: 'male', allergies: ['Penicillin'], conditions: 'Tăng huyết áp, Đái tháo đường type 2' },
  { id: 'p-new-2', name: 'Nguyễn Thị Hồng', mrn: 'BN-20260201', age: 42, gender: 'female', allergies: [], conditions: '' },
  { id: 'p-new-3', name: 'Trần Đình Phúc', mrn: 'BN-20260202', age: 67, gender: 'male', allergies: ['Latex', 'Iodine'], conditions: 'Bệnh mạch vành' },
];

// Mock surgeons for team assignment
const mockTeamMembers = {
  surgeons: [
    { id: 'tm-001', name: 'PTV. Nguyễn Hoàng Long', specialty: 'Ngoại tổng quát' },
    { id: 'tm-006', name: 'PTV. Phạm Đức Anh', specialty: 'Chỉnh hình' },
    { id: 'tm-011', name: 'PTV. Đỗ Thị Thanh', specialty: 'Sản phụ khoa' },
    { id: 'tm-016', name: 'PTV. Lê Quang Vinh', specialty: 'Phẫu thuật tim' },
  ],
  assistants: [
    { id: 'tm-002', name: 'BS. Lê Minh Tuấn', specialty: 'Ngoại tổng quát' },
    { id: 'tm-007', name: 'BS. Trần Quốc Bảo', specialty: 'Chỉnh hình' },
    { id: 'tm-015', name: 'BS. Đinh Văn Phong', specialty: 'Ngoại tổng quát' },
  ],
  anesthesiologists: [
    { id: 'tm-003', name: 'BS. Trần Thị Mai', specialty: 'Gây mê hồi sức' },
    { id: 'tm-008', name: 'BS. Vũ Thị Lan', specialty: 'Gây mê hồi sức' },
    { id: 'tm-018', name: 'BS. Nguyễn Thị Hằng', specialty: 'Gây mê tim mạch' },
  ],
  scrubNurses: [
    { id: 'tm-004', name: 'ĐD. Phạm Thị Hoa', specialty: 'Điều dưỡng phòng mổ' },
    { id: 'tm-009', name: 'ĐD. Hoàng Thị Ngọc', specialty: 'Điều dưỡng phòng mổ' },
    { id: 'tm-013', name: 'ĐD. Bùi Thị Yến', specialty: 'Điều dưỡng phòng mổ' },
  ],
  circulatingNurses: [
    { id: 'tm-005', name: 'ĐD. Nguyễn Văn Đức', specialty: 'Điều dưỡng phòng mổ' },
    { id: 'tm-010', name: 'ĐD. Lý Văn Sơn', specialty: 'Điều dưỡng phòng mổ' },
    { id: 'tm-014', name: 'ĐD. Cao Văn Tùng', specialty: 'Điều dưỡng phòng mổ' },
  ],
};

interface FormValues {
  patientId: string;
  diagnosis: string;
  diagnosisIcd: string;
  procedureName: string;
  procedureCode: string;
  laterality: Laterality;
  priority: SurgeryPriority;
  operatingRoomId: string;
  scheduledDate: dayjs.Dayjs;
  scheduledTime: dayjs.Dayjs;
  estimatedDuration: number;
  anesthesiaType: AnesthesiaType;
  surgeonId: string;
  assistantId: string;
  anesthesiologistId: string;
  scrubNurseId: string;
  circulatingNurseId: string;
  specialNotes: string;
}

export default function SurgeryNewRequestPage() {
  const router = useRouter();
  const t = useTranslations('surgery');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');
  const [form] = Form.useForm<FormValues>();
  const [currentStep, setCurrentStep] = useState(0);

  const selectedPatientId = Form.useWatch('patientId', form);
  const selectedPatient = mockPatients.find((p) => p.id === selectedPatientId);

  const handleNext = async () => {
    try {
      // Validate fields for current step
      const fieldsToValidate = getStepFields(currentStep);
      await form.validateFields(fieldsToValidate);
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    } catch {
      // validation errors shown by form
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    message.success(t('request.successMessage'));
    router.push('/surgery');
  };

  const getStepFields = (step: number): string[] => {
    switch (step) {
      case 0: return ['patientId', 'diagnosis', 'diagnosisIcd'];
      case 1: return ['procedureName', 'priority', 'operatingRoomId', 'scheduledDate', 'scheduledTime', 'estimatedDuration'];
      case 2: return ['surgeonId', 'anesthesiologistId', 'scrubNurseId', 'circulatingNurseId'];
      default: return [];
    }
  };

  const findTeamMemberName = (category: keyof typeof mockTeamMembers, id: string | undefined) => {
    if (!id) return '—';
    const member = mockTeamMembers[category].find((m) => m.id === id);
    return member?.name ?? '—';
  };

  const renderStep1 = () => (
    <div>
      <Form.Item
        name="patientId"
        label={t('request.selectPatient')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder={t('request.searchPatient')}
          optionFilterProp="label"
          options={mockPatients.map((p) => ({
            value: p.id,
            label: `${p.name} (${p.mrn})`,
          }))}
        />
      </Form.Item>

      {selectedPatient && (
        <Card size="small" style={{ marginBottom: 16 }}>
          <Descriptions size="small" column={2}>
            <Descriptions.Item label={t('case.patientName')}>{selectedPatient.name}</Descriptions.Item>
            <Descriptions.Item label={t('case.mrn')}>{selectedPatient.mrn}</Descriptions.Item>
            <Descriptions.Item label={t('case.age')}>{selectedPatient.age}</Descriptions.Item>
            <Descriptions.Item label={t('case.gender')}>
              {selectedPatient.gender === 'male' ? tCommon('male') : tCommon('female')}
            </Descriptions.Item>
            <Descriptions.Item label={t('case.allergies')} span={2}>
              {selectedPatient.allergies.length > 0 ? (
                selectedPatient.allergies.map((a) => (
                  <Tag key={a} color="red"><AlertOutlined /> {a}</Tag>
                ))
              ) : (
                <Tag color="green">{t('case.noAllergies')}</Tag>
              )}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      )}

      <Form.Item
        name="diagnosisIcd"
        label={t('case.icdCode')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder="K35.80, M16.1, ..."
          options={[
            { value: 'K35.80', label: 'K35.80 — Viêm ruột thừa cấp' },
            { value: 'K80.2', label: 'K80.2 — Sỏi túi mật' },
            { value: 'M16.1', label: 'M16.1 — Thoái hoá khớp háng' },
            { value: 'O32.1', label: 'O32.1 — Thai ngôi mông' },
            { value: 'I25.1', label: 'I25.1 — Bệnh mạch vành' },
            { value: 'S72.0', label: 'S72.0 — Gãy xương đùi' },
            { value: 'C50.9', label: 'C50.9 — Ung thư vú' },
          ]}
        />
      </Form.Item>

      <Form.Item
        name="diagnosis"
        label={t('case.preOpDiagnosis')}
        rules={[{ required: true }]}
      >
        <Input placeholder={t('case.preOpDiagnosis')} />
      </Form.Item>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <Form.Item
        name="procedureName"
        label={t('request.procedureName')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder={t('request.procedureName')}
          options={[
            { value: 'Cắt ruột thừa nội soi', label: 'Cắt ruột thừa nội soi (47.09)' },
            { value: 'Cắt túi mật nội soi', label: 'Cắt túi mật nội soi (51.23)' },
            { value: 'Thay khớp háng toàn phần', label: 'Thay khớp háng toàn phần (81.51)' },
            { value: 'Mổ lấy thai', label: 'Mổ lấy thai (74.1)' },
            { value: 'Phẫu thuật bắc cầu mạch vành', label: 'Phẫu thuật bắc cầu mạch vành (36.1)' },
            { value: 'Kết hợp xương đùi', label: 'Kết hợp xương đùi bằng đinh nội tủy (79.35)' },
            { value: 'Cắt tuyến vú triệt căn', label: 'Cắt tuyến vú triệt căn cải biên (85.43)' },
          ]}
        />
      </Form.Item>

      <Form.Item name="laterality" label={t('case.laterality')} initialValue="na">
        <Radio.Group>
          <Radio value="left">{t('laterality.left')}</Radio>
          <Radio value="right">{t('laterality.right')}</Radio>
          <Radio value="bilateral">{t('laterality.bilateral')}</Radio>
          <Radio value="na">{t('laterality.na')}</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="priority"
        label={t('schedule.filterPriority')}
        rules={[{ required: true }]}
        initialValue="elective"
      >
        <Radio.Group>
          <Radio value="elective">{t('priority.elective')}</Radio>
          <Radio value="urgent">{t('priority.urgent')}</Radio>
          <Radio value="emergency">{t('priority.emergency')}</Radio>
        </Radio.Group>
      </Form.Item>

      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="operatingRoomId"
            label={t('request.selectRoom')}
            rules={[{ required: true }]}
          >
            <Select
              placeholder={t('request.selectRoom')}
              options={mockOperatingRooms.map((r) => ({
                value: r.id,
                label: `${r.name} (${r.type})`,
                disabled: r.status === 'maintenance',
              }))}
            />
          </Form.Item>
        </Col>
        <Col xs={12} sm={6}>
          <Form.Item
            name="scheduledDate"
            label={t('request.selectDate')}
            rules={[{ required: true }]}
          >
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>
        </Col>
        <Col xs={12} sm={6}>
          <Form.Item
            name="scheduledTime"
            label={t('request.selectTime')}
            rules={[{ required: true }]}
          >
            <TimePicker format="HH:mm" minuteStep={15} style={{ width: '100%' }} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={12} sm={8}>
          <Form.Item
            name="estimatedDuration"
            label={t('request.duration')}
            rules={[{ required: true }]}
          >
            <InputNumber min={15} max={720} step={15} style={{ width: '100%' }} addonAfter={t('case.minutes')} />
          </Form.Item>
        </Col>
        <Col xs={12} sm={8}>
          <Form.Item name="anesthesiaType" label={t('case.anesthesiaType')} initialValue="general">
            <Select
              options={[
                { value: 'general', label: t('anesthesiaType.general') },
                { value: 'regional', label: t('anesthesiaType.regional') },
                { value: 'local', label: t('anesthesiaType.local') },
                { value: 'sedation', label: t('anesthesiaType.sedation') },
              ]}
            />
          </Form.Item>
        </Col>
      </Row>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <Alert
        type="info"
        message={t('request.minimumTeam')}
        showIcon
        style={{ marginBottom: 16 }}
      />

      <Form.Item
        name="surgeonId"
        label={t('request.selectSurgeon')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder={t('request.selectSurgeon')}
          optionFilterProp="label"
          options={mockTeamMembers.surgeons.map((s) => ({
            value: s.id,
            label: `${s.name} — ${s.specialty}`,
          }))}
        />
      </Form.Item>

      <Form.Item name="assistantId" label={t('request.selectAssistant')}>
        <Select
          showSearch
          allowClear
          placeholder={t('request.selectAssistant')}
          optionFilterProp="label"
          options={mockTeamMembers.assistants.map((s) => ({
            value: s.id,
            label: `${s.name} — ${s.specialty}`,
          }))}
        />
      </Form.Item>

      <Form.Item
        name="anesthesiologistId"
        label={t('request.selectAnesthesiologist')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder={t('request.selectAnesthesiologist')}
          optionFilterProp="label"
          options={mockTeamMembers.anesthesiologists.map((s) => ({
            value: s.id,
            label: `${s.name} — ${s.specialty}`,
          }))}
        />
      </Form.Item>

      <Form.Item
        name="scrubNurseId"
        label={t('request.selectScrubNurse')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder={t('request.selectScrubNurse')}
          optionFilterProp="label"
          options={mockTeamMembers.scrubNurses.map((s) => ({
            value: s.id,
            label: `${s.name} — ${s.specialty}`,
          }))}
        />
      </Form.Item>

      <Form.Item
        name="circulatingNurseId"
        label={t('request.selectCirculatingNurse')}
        rules={[{ required: true }]}
      >
        <Select
          showSearch
          placeholder={t('request.selectCirculatingNurse')}
          optionFilterProp="label"
          options={mockTeamMembers.circulatingNurses.map((s) => ({
            value: s.id,
            label: `${s.name} — ${s.specialty}`,
          }))}
        />
      </Form.Item>

      <Form.Item name="specialNotes" label={t('request.specialNotes')}>
        <TextArea rows={3} placeholder={t('request.specialNotes')} />
      </Form.Item>
    </div>
  );

  const renderStep4 = () => {
    const values = form.getFieldsValue(true);
    const room = mockOperatingRooms.find((r) => r.id === values.operatingRoomId);

    return (
      <div>
        <Title level={5}>{t('request.summary')}</Title>
        <Descriptions bordered size="small" column={{ xs: 1, sm: 2 }}>
          <Descriptions.Item label={t('case.patient')}>
            {selectedPatient?.name} ({selectedPatient?.mrn})
          </Descriptions.Item>
          <Descriptions.Item label={t('case.allergies')}>
            {selectedPatient?.allergies && selectedPatient.allergies.length > 0 ? (
              selectedPatient.allergies.map((a) => <Tag key={a} color="red">{a}</Tag>)
            ) : (
              <Tag color="green">{t('case.noAllergies')}</Tag>
            )}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.preOpDiagnosis')} span={2}>
            <Tag color="blue">{values.diagnosisIcd}</Tag> {values.diagnosis}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.procedureName')} span={2}>
            {values.procedureName}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.laterality')}>
            {values.laterality ? t(`laterality.${values.laterality}`) : '—'}
          </Descriptions.Item>
          <Descriptions.Item label={t('schedule.filterPriority')}>
            {values.priority && <SurgeryPriorityTag priority={values.priority} />}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.operatingRoom')}>
            {room?.name}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.scheduledDate')}>
            {values.scheduledDate ? dayjs(values.scheduledDate).format('DD/MM/YYYY') : '—'}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.scheduledTime')}>
            {values.scheduledTime ? dayjs(values.scheduledTime).format('HH:mm') : '—'}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.estimatedDuration')}>
            {values.estimatedDuration} {t('case.minutes')}
          </Descriptions.Item>
          <Descriptions.Item label={t('case.anesthesiaType')}>
            {values.anesthesiaType ? t(`anesthesiaType.${values.anesthesiaType}`) : '—'}
          </Descriptions.Item>
        </Descriptions>

        <Divider />

        <Title level={5}>{t('case.surgicalTeam')}</Title>
        <Descriptions bordered size="small" column={1}>
          <Descriptions.Item label={t('request.selectSurgeon')}>
            {findTeamMemberName('surgeons', values.surgeonId)}
          </Descriptions.Item>
          <Descriptions.Item label={t('request.selectAssistant')}>
            {findTeamMemberName('assistants', values.assistantId)}
          </Descriptions.Item>
          <Descriptions.Item label={t('request.selectAnesthesiologist')}>
            {findTeamMemberName('anesthesiologists', values.anesthesiologistId)}
          </Descriptions.Item>
          <Descriptions.Item label={t('request.selectScrubNurse')}>
            {findTeamMemberName('scrubNurses', values.scrubNurseId)}
          </Descriptions.Item>
          <Descriptions.Item label={t('request.selectCirculatingNurse')}>
            {findTeamMemberName('circulatingNurses', values.circulatingNurseId)}
          </Descriptions.Item>
        </Descriptions>

        {values.specialNotes && (
          <>
            <Divider />
            <Title level={5}>{t('case.specialNotes')}</Title>
            <Text>{values.specialNotes}</Text>
          </>
        )}
      </div>
    );
  };

  return (
    <div>
      <PageHeader
        title={t('request.title')}
        breadcrumbs={[
          { title: tMenu('surgery'), href: '/surgery' },
          { title: t('request.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/surgery')}>
            {tCommon('back')}
          </Button>
        }
      />

      <Card>
        <Steps
          current={currentStep}
          style={{ marginBottom: 32 }}
          items={[
            { title: t('request.step1'), icon: <UserOutlined /> },
            { title: t('request.step2'), icon: <MedicineBoxOutlined /> },
            { title: t('request.step3'), icon: <TeamOutlined /> },
            { title: t('request.step4'), icon: <CheckCircleOutlined /> },
          ]}
        />

        <Form
          form={form}
          layout="vertical"
          requiredMark="optional"
        >
          <div style={{ display: currentStep === 0 ? 'block' : 'none' }}>{renderStep1()}</div>
          <div style={{ display: currentStep === 1 ? 'block' : 'none' }}>{renderStep2()}</div>
          <div style={{ display: currentStep === 2 ? 'block' : 'none' }}>{renderStep3()}</div>
          {currentStep === 3 && renderStep4()}
        </Form>

        <Divider />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button onClick={() => router.push('/surgery')}>
            {tCommon('cancel')}
          </Button>
          <Space>
            {currentStep > 0 && (
              <Button onClick={handlePrev}>
                {tCommon('previous')}
              </Button>
            )}
            {currentStep < 3 ? (
              <Button type="primary" onClick={handleNext}>
                {tCommon('next')}
              </Button>
            ) : (
              <Button type="primary" icon={<CheckCircleOutlined />} onClick={handleSubmit}>
                {t('request.submitRequest')}
              </Button>
            )}
          </Space>
        </div>
      </Card>
    </div>
  );
}
