'use client';

import React, { useState } from 'react';
import {
  Card, Table, Tag, Typography, Space, InputNumber, Select, Input, Button, Statistic, Row, Col, Divider,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { IntakeOutput, IOBalance, IOType } from '@/types/nursing';

const { Text, Title } = Typography;

interface IOTrackerProps {
  records: IntakeOutput[];
  balance: IOBalance;
  onAdd?: (record: Omit<IntakeOutput, 'id' | 'recordedById' | 'recordedByName' | 'shiftType'>) => void;
}

export function IOTracker({ records, balance, onAdd }: IOTrackerProps) {
  const t = useTranslations('nursing');

  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState<IOType>('intake_oral');
  const [formAmount, setFormAmount] = useState<number>(0);
  const [formDesc, setFormDesc] = useState('');

  const isIntake = (type: IOType) => type.startsWith('intake');

  const columns: ColumnsType<IntakeOutput> = [
    {
      title: t('io.time'),
      dataIndex: 'recordedTime',
      key: 'time',
      width: 100,
      render: (time: string) => new Date(time).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    },
    {
      title: t('io.type'),
      dataIndex: 'ioType',
      key: 'type',
      width: 120,
      render: (type: IOType) => (
        <Tag color={isIntake(type) ? 'blue' : 'orange'}>
          {t(`io.types.${type}`)}
        </Tag>
      ),
    },
    {
      title: t('io.amount'),
      dataIndex: 'amount',
      key: 'amount',
      width: 100,
      render: (amount: number, rec: IntakeOutput) => (
        <Text
          strong
          style={{ color: isIntake(rec.ioType) ? '#2563EB' : '#EA580C' }}
        >
          {isIntake(rec.ioType) ? '+' : '-'}{amount} ml
        </Text>
      ),
    },
    {
      title: t('io.description'),
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: t('io.recordedBy'),
      dataIndex: 'recordedByName',
      key: 'recordedBy',
      width: 160,
    },
  ];

  const balanceColor = balance.balance > 0 ? '#2563EB' : balance.balance < 0 ? '#EA580C' : '#16A34A';

  return (
    <Card>
      {/* Balance Summary */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={8}>
          <Statistic
            title={t('io.totalIntake')}
            value={balance.totalIntake}
            suffix="ml"
            valueStyle={{ color: '#2563EB', fontSize: 20 }}
            prefix={<ArrowUpOutlined />}
          />
        </Col>
        <Col xs={8}>
          <Statistic
            title={t('io.totalOutput')}
            value={balance.totalOutput}
            suffix="ml"
            valueStyle={{ color: '#EA580C', fontSize: 20 }}
            prefix={<ArrowDownOutlined />}
          />
        </Col>
        <Col xs={8}>
          <Statistic
            title={t('io.balance')}
            value={balance.balance}
            suffix="ml"
            valueStyle={{ color: balanceColor, fontSize: 20, fontWeight: 700 }}
            prefix={balance.balance > 0 ? '+' : ''}
          />
        </Col>
      </Row>

      <Divider style={{ margin: '12px 0' }} />

      {/* Add Button */}
      <div style={{ marginBottom: 12 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setShowForm(!showForm)}
          style={{ minHeight: 48, minWidth: 48 }}
        >
          {t('io.addRecord')}
        </Button>
      </div>

      {/* Quick Add Form */}
      {showForm && (
        <Card size="small" style={{ marginBottom: 12, backgroundColor: '#F9FAFB' }}>
          <Space direction="vertical" style={{ width: '100%' }} size={8}>
            <Select
              value={formType}
              onChange={setFormType}
              style={{ width: '100%', minHeight: 48 }}
              options={[
                { label: t('io.types.intake_oral'), value: 'intake_oral' },
                { label: t('io.types.intake_iv'), value: 'intake_iv' },
                { label: t('io.types.intake_other'), value: 'intake_other' },
                { label: t('io.types.output_urine'), value: 'output_urine' },
                { label: t('io.types.output_drain'), value: 'output_drain' },
                { label: t('io.types.output_emesis'), value: 'output_emesis' },
                { label: t('io.types.output_stool'), value: 'output_stool' },
                { label: t('io.types.output_other'), value: 'output_other' },
              ]}
              aria-label={t('io.selectType')}
            />
            <InputNumber
              value={formAmount}
              onChange={(v) => setFormAmount(v ?? 0)}
              min={0}
              step={50}
              addonAfter="ml"
              style={{ width: '100%', minHeight: 48 }}
              placeholder={t('io.amountPlaceholder')}
            />
            <Input
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
              placeholder={t('io.descriptionPlaceholder')}
              style={{ minHeight: 48 }}
            />
            <Space>
              <Button
                type="primary"
                style={{ minHeight: 48, minWidth: 48 }}
                onClick={() => {
                  if (onAdd && formAmount > 0) {
                    onAdd({
                      patientId: records[0]?.patientId ?? '',
                      patientName: records[0]?.patientName ?? '',
                      patientMrn: records[0]?.patientMrn ?? '',
                      bedNumber: records[0]?.bedNumber ?? '',
                      ioType: formType,
                      amount: formAmount,
                      description: formDesc,
                      recordedTime: new Date().toISOString(),
                    });
                    setShowForm(false);
                    setFormAmount(0);
                    setFormDesc('');
                  }
                }}
              >
                {t('common.save')}
              </Button>
              <Button style={{ minHeight: 48, minWidth: 48 }} onClick={() => setShowForm(false)}>
                {t('common.cancel')}
              </Button>
            </Space>
          </Space>
        </Card>
      )}

      {/* Records Table */}
      <Table<IntakeOutput>
        columns={columns}
        dataSource={records}
        pagination={false}
        size="small"
        rowKey="id"
      />
    </Card>
  );
}
