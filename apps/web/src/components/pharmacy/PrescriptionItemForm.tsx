'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, Form, InputNumber, Select, Input, Button, Space, Typography, Row, Col } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { Drug, PrescriptionItem, FrequencyCode, RouteOfAdministration, TimingCode } from '@/types/pharmacy';

const { Text } = Typography;

interface PrescriptionItemFormProps {
  drug: Drug;
  onAdd: (item: PrescriptionItem) => void;
  onCancel: () => void;
}

const frequencyMultiplier: Record<FrequencyCode, number> = {
  QD: 1,
  BID: 2,
  TID: 3,
  QID: 4,
  Q4H: 6,
  Q6H: 4,
  Q8H: 3,
  Q12H: 2,
  PRN: 3,
  STAT: 1,
};

export function PrescriptionItemForm({ drug, onAdd, onCancel }: PrescriptionItemFormProps) {
  const t = useTranslations('pharmacy');
  const [form] = Form.useForm();

  const [quantity, setQuantity] = useState(0);

  const calculateQuantity = useCallback(() => {
    const frequency = form.getFieldValue('frequency') as FrequencyCode;
    const days = form.getFieldValue('durationDays') as number;
    if (frequency && days) {
      const multiplier = frequencyMultiplier[frequency] ?? 1;
      setQuantity(multiplier * days);
    }
  }, [form]);

  useEffect(() => {
    calculateQuantity();
  }, [calculateQuantity]);

  const frequencyOptions: { value: FrequencyCode; label: string }[] = [
    { value: 'QD', label: t('frequency.QD') },
    { value: 'BID', label: t('frequency.BID') },
    { value: 'TID', label: t('frequency.TID') },
    { value: 'QID', label: t('frequency.QID') },
    { value: 'Q6H', label: t('frequency.Q6H') },
    { value: 'Q8H', label: t('frequency.Q8H') },
    { value: 'Q12H', label: t('frequency.Q12H') },
    { value: 'PRN', label: t('frequency.PRN') },
  ];

  const routeOptions: { value: RouteOfAdministration; label: string }[] = [
    { value: 'oral', label: t('route.oral') },
    { value: 'iv', label: t('route.iv') },
    { value: 'im', label: t('route.im') },
    { value: 'sc', label: t('route.sc') },
    { value: 'topical', label: t('route.topical') },
    { value: 'inhaled', label: t('route.inhaled') },
    { value: 'sublingual', label: t('route.sublingual') },
    { value: 'ophthalmic', label: t('route.ophthalmic') },
    { value: 'nasal', label: t('route.nasal') },
  ];

  const timingOptions: { value: TimingCode; label: string }[] = [
    { value: 'before_meal', label: t('timing.before_meal') },
    { value: 'after_meal', label: t('timing.after_meal') },
    { value: 'with_meal', label: t('timing.with_meal') },
    { value: 'before_sleep', label: t('timing.before_sleep') },
    { value: 'morning', label: t('timing.morning') },
    { value: 'as_needed', label: t('timing.as_needed') },
  ];

  const handleFinish = (values: Record<string, unknown>) => {
    const freq = values.frequency as FrequencyCode;
    const freqLabel = frequencyOptions.find((o) => o.value === freq)?.label ?? '';
    const route = values.route as RouteOfAdministration;
    const routeLabel = routeOptions.find((o) => o.value === route)?.label ?? '';
    const timing = values.timing as TimingCode;
    const timingLabel = timingOptions.find((o) => o.value === timing)?.label ?? '';
    const durationDays = values.durationDays as number;
    const finalQuantity = values.quantity as number;
    const instructions = values.instructions as string;

    const item: PrescriptionItem = {
      id: `rxi-new-${Date.now()}`,
      drugId: drug.id,
      drug,
      dosage: drug.strength,
      dosageValue: parseFloat(drug.strength) || 1,
      dosageUnit: 'mg',
      frequency: freq,
      frequencyLabel: freqLabel,
      route,
      routeLabel,
      timing,
      timingLabel,
      durationDays,
      quantity: finalQuantity,
      instructions,
      morningDose: freq === 'QD' ? 1 : freq === 'BID' ? 1 : freq === 'TID' ? 1 : freq === 'QID' ? 1 : 0,
      noonDose: freq === 'TID' ? 1 : freq === 'QID' ? 1 : 0,
      eveningDose: freq === 'BID' ? 1 : freq === 'TID' ? 1 : freq === 'QID' ? 1 : 0,
      nightDose: freq === 'QID' ? 1 : 0,
    };

    onAdd(item);
  };

  return (
    <Card
      size="small"
      title={
        <Space>
          <Text strong>{drug.innName} {drug.strength}</Text>
          <Text type="secondary">({drug.tradeName})</Text>
        </Space>
      }
      style={{ marginBottom: 12, border: '1px solid #1677ff' }}
    >
      <Form
        form={form}
        layout="vertical"
        size="small"
        initialValues={{
          frequency: drug.route === 'oral' ? 'TID' : 'QD',
          route: drug.route,
          timing: 'after_meal',
          durationDays: 7,
          quantity,
          instructions: '',
        }}
        onFinish={handleFinish}
        onValuesChange={() => {
          calculateQuantity();
          const freq = form.getFieldValue('frequency') as FrequencyCode;
          const days = form.getFieldValue('durationDays') as number;
          if (freq && days) {
            const multiplier = frequencyMultiplier[freq] ?? 1;
            const newQty = multiplier * days;
            form.setFieldValue('quantity', newQty);
            setQuantity(newQty);
          }
        }}
      >
        <Row gutter={12}>
          <Col span={6}>
            <Form.Item label={t('prescribeForm.frequency')} name="frequency" rules={[{ required: true }]}>
              <Select options={frequencyOptions} />
            </Form.Item>
          </Col>
          <Col span={5}>
            <Form.Item label={t('prescribeForm.route')} name="route" rules={[{ required: true }]}>
              <Select options={routeOptions} />
            </Form.Item>
          </Col>
          <Col span={5}>
            <Form.Item label={t('prescribeForm.timing')} name="timing" rules={[{ required: true }]}>
              <Select options={timingOptions} />
            </Form.Item>
          </Col>
          <Col span={4}>
            <Form.Item label={t('prescribeForm.duration')} name="durationDays" rules={[{ required: true }]}>
              <InputNumber min={1} max={30} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={4}>
            <Form.Item
              label={
                <Space>
                  {t('prescribeForm.quantity')}
                  <Text type="secondary" style={{ fontSize: 11 }}>({t('prescribeForm.autoCalculated')})</Text>
                </Space>
              }
              name="quantity"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label={t('prescribeForm.instructions')} name="instructions">
          <Input.TextArea
            rows={2}
            placeholder={`${t('route.' + drug.route)} ${drug.strength} x ${form.getFieldValue('frequency') === 'TID' ? '3' : form.getFieldValue('frequency') === 'BID' ? '2' : '1'} ${t('frequency.' + (form.getFieldValue('frequency') as string || 'TID')).toLowerCase()}`}
          />
        </Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
            {t('actions.addDrug')}
          </Button>
          <Button onClick={onCancel}>{t('prescribeForm.noPatientSelected') ? 'Cancel' : ''}</Button>
        </Space>
      </Form>
    </Card>
  );
}
