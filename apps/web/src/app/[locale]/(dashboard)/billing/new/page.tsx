'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Row, Col, Select, InputNumber, Button, Table, Tag, Typography,
  AutoComplete, Divider, Space, Switch, message, Descriptions, Badge,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  SaveOutlined,
  DollarOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { CoverageCalculator } from '@/components/billing/CoverageCalculator';
import { formatCurrency } from '@/lib/utils';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { mockPriceListItems } from '@/mocks/priceList';
import type { InvoiceItem, ServiceCategory } from '@/types/billing';

const { Text, Title } = Typography;

interface DraftItem extends InvoiceItem {
  key: string;
}

export default function NewInvoicePage() {
  const router = useRouter();
  const t = useTranslations('billing');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [hasBhyt, setHasBhyt] = useState(true);
  const [bhytRate, setBhytRate] = useState(80);
  const [items, setItems] = useState<DraftItem[]>([]);
  const [serviceSearch, setServiceSearch] = useState('');

  const patient = useMemo(
    () => mockPatientsFull.find((p) => p.id === selectedPatient),
    [selectedPatient]
  );

  // Patient options
  const patientOptions = useMemo(
    () =>
      mockPatientsFull.map((p) => ({
        value: p.id,
        label: `${p.fullName} — ${p.mrn}`,
      })),
    []
  );

  // Service autocomplete
  const serviceOptions = useMemo(() => {
    if (serviceSearch.length < 1) return [];
    const q = serviceSearch.toLowerCase();
    return mockPriceListItems
      .filter(
        (s) =>
          s.serviceName.toLowerCase().includes(q) ||
          s.serviceCode.toLowerCase().includes(q)
      )
      .slice(0, 10)
      .map((s) => ({
        value: s.id,
        label: `${s.serviceCode} — ${s.serviceName} — ${formatCurrency(s.unitPrice)}`,
      }));
  }, [serviceSearch]);

  // Add service
  const addService = (serviceId: string) => {
    const svc = mockPriceListItems.find((s) => s.id === serviceId);
    if (!svc) return;
    if (items.find((it) => it.serviceCode === svc.serviceCode)) {
      message.warning(t('newInvoice.serviceAlreadyAdded'));
      return;
    }

    const quantity = 1;
    const totalPrice = svc.unitPrice * quantity;
    const bhytAmount = hasBhyt && svc.bhytCopayRate ? Math.round(totalPrice * bhytRate / 100) : 0;

    const newItem: DraftItem = {
      key: `draft-${Date.now()}`,
      id: `draft-${Date.now()}`,
      serviceCode: svc.serviceCode,
      serviceName: svc.serviceName,
      serviceCategory: svc.serviceCategory,
      quantity,
      unitPrice: svc.unitPrice,
      totalPrice,
      bhytCovered: hasBhyt && (svc.bhytCopayRate ?? 0) > 0,
      bhytRate: hasBhyt ? bhytRate : 0,
      bhytAmount,
      patientAmount: totalPrice - bhytAmount,
      unit: svc.unit,
    };
    setItems((prev) => [...prev, newItem]);
    setServiceSearch('');
  };

  // Remove service
  const removeService = (key: string) => {
    setItems((prev) => prev.filter((it) => it.key !== key));
  };

  // Update quantity
  const updateQuantity = (key: string, qty: number) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.key !== key) return it;
        const totalPrice = it.unitPrice * qty;
        const bhytAmount = it.bhytCovered ? Math.round(totalPrice * it.bhytRate / 100) : 0;
        return { ...it, quantity: qty, totalPrice, bhytAmount, patientAmount: totalPrice - bhytAmount };
      })
    );
  };

  // Totals
  const totals = useMemo(() => {
    const totalAmount = items.reduce((s, it) => s + it.totalPrice, 0);
    const bhytTotal = items.reduce((s, it) => s + it.bhytAmount, 0);
    const patientTotal = items.reduce((s, it) => s + it.patientAmount, 0);
    return { totalAmount, bhytTotal, patientTotal };
  }, [items]);

  const columns: ColumnsType<DraftItem> = [
    {
      title: '#',
      key: 'index',
      width: 50,
      align: 'center',
      render: (_: unknown, __: DraftItem, idx: number) => idx + 1,
    },
    {
      title: t('invoiceTable.service'),
      key: 'service',
      width: 260,
      render: (_: unknown, record: DraftItem) => (
        <div>
          <Text strong>{record.serviceName}</Text>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>{record.serviceCode}</Text>
          </div>
        </div>
      ),
    },
    {
      title: t('invoiceTable.quantity'),
      key: 'quantity',
      width: 100,
      align: 'center',
      render: (_: unknown, record: DraftItem) => (
        <InputNumber
          min={1}
          max={999}
          value={record.quantity}
          onChange={(val) => updateQuantity(record.key, val ?? 1)}
          size="small"
        />
      ),
    },
    {
      title: t('invoiceTable.unitPrice'),
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      width: 130,
      align: 'right',
      render: (price: number) => (
        <Text style={{ fontFamily: 'monospace' }}>{formatCurrency(price)}</Text>
      ),
    },
    {
      title: t('invoiceTable.totalPrice'),
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      width: 140,
      align: 'right',
      render: (price: number) => (
        <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(price)}</Text>
      ),
    },
    ...(hasBhyt
      ? [
          {
            title: `BHYT (${bhytRate}%)`,
            dataIndex: 'bhytAmount' as const,
            key: 'bhytAmount',
            width: 130,
            align: 'right' as const,
            render: (amount: number, record: DraftItem) =>
              record.bhytCovered ? (
                <Text style={{ fontFamily: 'monospace', color: '#16A34A' }}>{formatCurrency(amount)}</Text>
              ) : (
                <Text type="secondary">-</Text>
              ),
          },
          {
            title: t('invoiceTable.patientAmount'),
            dataIndex: 'patientAmount' as const,
            key: 'patientAmount',
            width: 130,
            align: 'right' as const,
            render: (amount: number) => (
              <Text strong style={{ fontFamily: 'monospace', color: '#1677ff' }}>{formatCurrency(amount)}</Text>
            ),
          },
        ]
      : []),
    {
      title: '',
      key: 'action',
      width: 50,
      render: (_: unknown, record: DraftItem) => (
        <Button
          type="text"
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => removeService(record.key)}
        />
      ),
    },
  ];

  const handleSave = () => {
    message.success(t('newInvoice.savedSuccess'));
  };

  const handlePayment = () => {
    message.success(t('newInvoice.createdSuccess'));
    router.push('/billing/inv-001');
  };

  return (
    <div>
      <PageHeader
        title={t('newInvoice.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('billing'), href: '/billing' },
          { title: t('newInvoice.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/billing')}>
            {tCommon('back')}
          </Button>
        }
      />

      <Row gutter={16}>
        {/* Left: Invoice builder */}
        <Col span={17}>
          {/* Patient selection */}
          <Card size="small" style={{ marginBottom: 16 }} title={t('newInvoice.selectPatient')}>
            <Select
              showSearch
              style={{ width: '100%' }}
              placeholder={t('newInvoice.searchPatient')}
              options={patientOptions}
              filterOption={(input, option) =>
                (option?.label as string)?.toLowerCase().includes(input.toLowerCase()) ?? false
              }
              value={selectedPatient}
              onChange={setSelectedPatient}
              size="large"
            />
            {patient && (
              <Descriptions size="small" style={{ marginTop: 12 }} column={3}>
                <Descriptions.Item label={t('newInvoice.patientName')}>{patient.fullName}</Descriptions.Item>
                <Descriptions.Item label={t('newInvoice.mrn')}>{patient.mrn}</Descriptions.Item>
                <Descriptions.Item label={t('newInvoice.phone')}>{patient.phone}</Descriptions.Item>
              </Descriptions>
            )}
          </Card>

          {/* BHYT toggle */}
          <Card size="small" style={{ marginBottom: 16 }}>
            <Space size="large">
              <Space>
                <SafetyCertificateOutlined style={{ color: hasBhyt ? '#16A34A' : '#8c8c8c' }} />
                <Text strong>{t('newInvoice.bhytCoverage')}</Text>
                <Switch checked={hasBhyt} onChange={setHasBhyt} />
              </Space>
              {hasBhyt && (
                <Space>
                  <Text>{t('newInvoice.copayRate')}:</Text>
                  <Select
                    value={bhytRate}
                    onChange={setBhytRate}
                    style={{ width: 140 }}
                    options={[
                      { value: 100, label: '100% — ' + t('newInvoice.fullCoverage') },
                      { value: 95, label: '95% — ' + t('newInvoice.nearFullCoverage') },
                      { value: 80, label: '80% — ' + t('newInvoice.standardCoverage') },
                      { value: 60, label: '60% — ' + t('newInvoice.crossRegion') },
                    ]}
                  />
                </Space>
              )}
            </Space>
          </Card>

          {/* Service search & add */}
          <Card size="small" style={{ marginBottom: 16 }} title={t('newInvoice.addService')}>
            <AutoComplete
              style={{ width: '100%' }}
              options={serviceOptions}
              onSearch={setServiceSearch}
              onSelect={addService}
              placeholder={t('newInvoice.searchService')}
              value={serviceSearch}
              size="large"
            />
          </Card>

          {/* Items table */}
          <Card size="small">
            <Table<DraftItem>
              columns={columns}
              dataSource={items}
              rowKey="key"
              pagination={false}
              size="small"
              bordered
              locale={{ emptyText: t('newInvoice.noItems') }}
            />

            {items.length > 0 && (
              <>
                <Divider />
                <Row justify="end">
                  <Col>
                    <Space direction="vertical" size={4} style={{ textAlign: 'right' }}>
                      <div>
                        <Text>{t('invoiceTable.subtotal')}: </Text>
                        <Text strong style={{ fontFamily: 'monospace', fontSize: 16 }}>
                          {formatCurrency(totals.totalAmount)}
                        </Text>
                      </div>
                      {hasBhyt && (
                        <div>
                          <Text style={{ color: '#16A34A' }}>{t('invoiceTable.bhytPays')}: </Text>
                          <Text style={{ fontFamily: 'monospace', color: '#16A34A', fontSize: 16 }}>
                            -{formatCurrency(totals.bhytTotal)}
                          </Text>
                        </div>
                      )}
                      <Divider style={{ margin: '8px 0' }} />
                      <div>
                        <Text strong style={{ fontSize: 18 }}>{t('invoiceTable.patientMustPay')}: </Text>
                        <Text strong style={{ fontFamily: 'monospace', color: '#1677ff', fontSize: 24 }}>
                          {formatCurrency(totals.patientTotal)}
                        </Text>
                      </div>
                    </Space>
                  </Col>
                </Row>
              </>
            )}
          </Card>
        </Col>

        {/* Right: Summary & actions */}
        <Col span={7}>
          {/* BHYT Coverage info */}
          {hasBhyt && items.length > 0 && (
            <CoverageCalculator
              bhytCardNumber={patient?.insurance?.[0]?.cardNumber ?? 'DN4012345678901'}
              bhytLevel={t('newInvoice.standardCoverage')}
              bhytRate={bhytRate}
              totalAmount={totals.totalAmount}
              bhytAmount={totals.bhytTotal}
              patientAmount={totals.patientTotal}
            />
          )}

          {/* Actions */}
          <Card size="small" style={{ marginTop: hasBhyt && items.length > 0 ? 16 : 0 }}>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <Button
                icon={<SaveOutlined />}
                block
                size="large"
                onClick={handleSave}
                disabled={items.length === 0}
              >
                {t('newInvoice.saveDraft')}
              </Button>
              <Button
                type="primary"
                icon={<DollarOutlined />}
                block
                size="large"
                onClick={handlePayment}
                disabled={items.length === 0 || !selectedPatient}
              >
                {t('newInvoice.createAndPay')}
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
