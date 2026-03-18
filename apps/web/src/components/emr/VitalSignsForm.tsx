'use client';

import React, { useState, useEffect } from 'react';
import { Form, InputNumber, Button, Card, Row, Col, Typography, Tag, DatePicker, TimePicker, message, Space } from 'antd';
import { HeartOutlined, SaveOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { VITAL_RANGES } from '@/types/emr';
import type { VitalSigns } from '@/types/emr';

interface VitalSignsFormProps {
  initialValues?: Partial<VitalSigns>;
  onSave?: (values: Partial<VitalSigns>) => void;
  readOnly?: boolean;
}

function getStatus(key: string, value: number | undefined): 'normal' | 'warning' | 'critical' {
  if (value === undefined || value === null) return 'normal';
  const range = VITAL_RANGES[key];
  if (!range) return 'normal';
  if ((range.criticalMin !== undefined && value < range.criticalMin) || (range.criticalMax !== undefined && value > range.criticalMax)) return 'critical';
  if (value < range.min || value > range.max) return 'warning';
  return 'normal';
}

function getStatusColor(status: string): string {
  if (status === 'critical') return '#cf1322';
  if (status === 'warning') return '#d46b08';
  return '#389e0d';
}

function getStatusTag(status: string, t: (key: string) => string): React.ReactNode {
  if (status === 'critical') return <Tag color="red">{t('critical')}</Tag>;
  if (status === 'warning') return <Tag color="orange">{t('abnormal')}</Tag>;
  return null;
}

export function VitalSignsForm({ initialValues, onSave, readOnly = false }: VitalSignsFormProps) {
  const t = useTranslations('emr.vitals');
  const tCommon = useTranslations('common');
  const [form] = Form.useForm();
  const [bmi, setBmi] = useState<number | undefined>(initialValues?.bmi);

  const watchWeight = Form.useWatch('weight', form);
  const watchHeight = Form.useWatch('height', form);

  useEffect(() => {
    if (watchWeight && watchHeight && watchHeight > 0) {
      const heightM = watchHeight / 100;
      const calculated = watchWeight / (heightM * heightM);
      setBmi(Math.round(calculated * 10) / 10);
    } else {
      setBmi(undefined);
    }
  }, [watchWeight, watchHeight]);

  const handleSave = () => {
    const values = form.getFieldsValue();
    onSave?.({
      ...values,
      bmi,
      measuredAt: new Date().toISOString(),
    });
    message.success(t('saveVitals'));
  };

  const fields: Array<{ name: string; label: string; unit: string; vitalKey: string; min?: number; max?: number; step?: number }> = [
    { name: 'systolic', label: t('systolic'), unit: t('unit.mmHg'), vitalKey: 'systolic', min: 50, max: 250 },
    { name: 'diastolic', label: t('diastolic'), unit: t('unit.mmHg'), vitalKey: 'diastolic', min: 30, max: 150 },
    { name: 'heartRate', label: t('heartRate'), unit: t('unit.bpm'), vitalKey: 'heartRate', min: 20, max: 250 },
    { name: 'temperature', label: t('temperature'), unit: t('unit.celsius'), vitalKey: 'temperature', min: 30, max: 45, step: 0.1 },
    { name: 'spo2', label: t('spo2'), unit: t('unit.percent'), vitalKey: 'spo2', min: 50, max: 100 },
    { name: 'respiratoryRate', label: t('respiratoryRate'), unit: t('unit.breaths'), vitalKey: 'respiratoryRate', min: 5, max: 60 },
    { name: 'weight', label: t('weight'), unit: t('unit.kg'), vitalKey: '', min: 0.5, max: 300, step: 0.1 },
    { name: 'height', label: t('height'), unit: t('unit.cm'), vitalKey: '', min: 20, max: 250 },
  ];

  return (
    <Card
      title={
        <Space>
          <HeartOutlined style={{ color: '#cf1322' }} />
          <span>{t('title')}</span>
        </Space>
      }
      size="small"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        disabled={readOnly}
        size="middle"
      >
        {/* Row 1: Huyết áp + Mạch + Nhiệt độ + SpO2 */}
        <Row gutter={[12, 4]} align="top">
          {fields.slice(0, 4).map((field) => {
            const value = form.getFieldValue(field.name);
            const status = field.vitalKey ? getStatus(field.vitalKey, value) : 'normal';
            return (
              <Col xs={12} sm={6} key={field.name}>
                <Form.Item
                  name={field.name}
                  label={
                    <span style={{ fontSize: 12 }}>
                      {field.label}
                      <Typography.Text type="secondary" style={{ marginLeft: 4, fontSize: 11 }}>
                        ({field.unit})
                      </Typography.Text>
                      {status !== 'normal' && <span style={{ marginLeft: 4 }}>{getStatusTag(status, t)}</span>}
                    </span>
                  }
                  style={{ marginBottom: 8 }}
                >
                  <InputNumber
                    style={{
                      width: '100%',
                      borderColor: status !== 'normal' ? getStatusColor(status) : undefined,
                    }}
                    min={field.min}
                    max={field.max}
                    step={field.step || 1}
                    placeholder={field.unit}
                  />
                </Form.Item>
              </Col>
            );
          })}
        </Row>

        {/* Row 2: Nhịp thở + Cân nặng + Chiều cao + BMI */}
        <Row gutter={[12, 4]} align="top">
          {fields.slice(4).map((field) => {
            const value = form.getFieldValue(field.name);
            const status = field.vitalKey ? getStatus(field.vitalKey, value) : 'normal';
            return (
              <Col xs={12} sm={6} key={field.name}>
                <Form.Item
                  name={field.name}
                  label={
                    <span style={{ fontSize: 12 }}>
                      {field.label}
                      <Typography.Text type="secondary" style={{ marginLeft: 4, fontSize: 11 }}>
                        ({field.unit})
                      </Typography.Text>
                      {status !== 'normal' && <span style={{ marginLeft: 4 }}>{getStatusTag(status, t)}</span>}
                    </span>
                  }
                  style={{ marginBottom: 8 }}
                >
                  <InputNumber
                    style={{
                      width: '100%',
                      borderColor: status !== 'normal' ? getStatusColor(status) : undefined,
                    }}
                    min={field.min}
                    max={field.max}
                    step={field.step || 1}
                    placeholder={field.unit}
                  />
                </Form.Item>
              </Col>
            );
          })}
          <Col xs={12} sm={6}>
            <Form.Item
              label={<span style={{ fontSize: 12 }}>{t('bmi')} <Tag color="blue" style={{ fontSize: 10 }}>{t('bmiCalculated')}</Tag></span>}
              style={{ marginBottom: 8 }}
            >
              <InputNumber
                value={bmi}
                disabled
                style={{ width: '100%', fontWeight: 600 }}
                precision={1}
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Row 3: Điểm đau */}
        <Row gutter={[12, 4]} align="top">
          <Col xs={12} sm={6}>
            <Form.Item name="painScore" label={<span style={{ fontSize: 12 }}>{t('painScore')} (0-10)</span>} style={{ marginBottom: 8 }}>
              <InputNumber min={0} max={10} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        {!readOnly && (
          <div style={{ textAlign: 'right', marginTop: 8 }}>
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
              {t('saveVitals')}
            </Button>
          </div>
        )}
      </Form>
    </Card>
  );
}
