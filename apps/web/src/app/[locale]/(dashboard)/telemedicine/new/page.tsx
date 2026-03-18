'use client';

import React, { useState } from 'react';
import {
  Card,
  Form,
  Select,
  DatePicker,
  TimePicker,
  Input,
  Checkbox,
  Button,
  Space,
  message,
  Alert,
  Typography,
} from 'antd';
import { SendOutlined, VideoCameraOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { mockTelePatients, mockDoctors } from '@/mocks/telemedicineData';

const { TextArea } = Input;
const { Text } = Typography;

interface NewSessionFormValues {
  patientId: string;
  doctorId: string;
  department: string;
  date: unknown;
  time: unknown;
  reason: string;
  consentRecording: boolean;
}

export default function NewSessionPage() {
  const router = useRouter();
  const t = useTranslations('telemedicine');
  const tNew = useTranslations('telemedicine.newSessionPage');
  const tCommon = useTranslations('common');

  const [form] = Form.useForm<NewSessionFormValues>();
  const [loading, setLoading] = useState(false);

  const departments = Array.from(
    new Set(mockDoctors.map((d) => d.department))
  ).map((dep) => ({ label: dep, value: dep }));

  const handleSubmit = async (values: NewSessionFormValues) => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    message.success(tNew('successMessage'));
    router.push('/telemedicine');
  };

  const selectedDoctorId = Form.useWatch('doctorId', form);
  const selectedDoctor = mockDoctors.find((d) => d.id === selectedDoctorId);

  return (
    <div>
      <PageHeader
        title={tNew('title')}
        breadcrumbs={[
          { title: t('title'), href: '/telemedicine' },
          { title: tNew('title') },
        ]}
      />

      <Card style={{ maxWidth: 720 }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ consentRecording: false }}
        >
          {/* Patient selection */}
          <Form.Item
            name="patientId"
            label={tNew('selectPatient')}
            rules={[{ required: true, message: tNew('patientRequired') }]}
          >
            <Select
              showSearch
              placeholder={tNew('searchPatient')}
              optionFilterProp="label"
              options={mockTelePatients.map((p) => ({
                value: p.id,
                label: `${p.fullName} (${p.mrn})`,
              }))}
            />
          </Form.Item>

          {/* Doctor selection */}
          <Form.Item
            name="doctorId"
            label={tNew('selectDoctor')}
            rules={[{ required: true, message: tNew('doctorRequired') }]}
          >
            <Select
              showSearch
              placeholder={tNew('selectDoctor')}
              optionFilterProp="label"
              options={mockDoctors.map((d) => ({
                value: d.id,
                label: `${d.fullName} — ${d.specialty}`,
              }))}
              onChange={(val) => {
                const doc = mockDoctors.find((d) => d.id === val);
                if (doc) {
                  form.setFieldValue('department', doc.department);
                }
              }}
            />
          </Form.Item>

          {/* Department (auto-filled from doctor) */}
          <Form.Item name="department" label={tNew('selectDepartment')}>
            <Select
              placeholder={tNew('selectDepartment')}
              options={departments}
              disabled={!!selectedDoctor}
            />
          </Form.Item>

          {/* Date and Time */}
          <Space size={16} style={{ width: '100%' }}>
            <Form.Item
              name="date"
              label={tNew('selectDate')}
              rules={[{ required: true, message: tNew('dateRequired') }]}
              style={{ flex: 1 }}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="time"
              label={tNew('selectTime')}
              rules={[{ required: true, message: tNew('timeRequired') }]}
              style={{ flex: 1 }}
            >
              <TimePicker
                format="HH:mm"
                minuteStep={15}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Space>

          {/* Reason */}
          <Form.Item
            name="reason"
            label={tNew('reason')}
            rules={[{ required: true, message: tNew('reasonRequired') }]}
          >
            <TextArea
              rows={3}
              placeholder={tNew('reasonPlaceholder')}
              maxLength={500}
              showCount
            />
          </Form.Item>

          {/* Recording consent */}
          <Form.Item name="consentRecording" valuePropName="checked">
            <Checkbox>
              <span style={{ fontWeight: 500 }}>{tNew('consentRecording')}</span>
            </Checkbox>
          </Form.Item>
          <Alert
            type="info"
            message={tNew('consentNote')}
            showIcon
            style={{ marginBottom: 24 }}
          />

          {/* Actions */}
          <Form.Item>
            <Space>
              <Button onClick={() => router.back()}>{tCommon('cancel')}</Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                icon={<VideoCameraOutlined />}
              >
                {tNew('createSession')}
              </Button>
              <Button icon={<SendOutlined />} disabled>
                {tNew('sendLink')}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
