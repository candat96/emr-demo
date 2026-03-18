'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Row, Col, Descriptions, Tag, Button, Space, Typography,
  Modal, Divider, Timeline, message, Result,
} from 'antd';
import {
  ArrowLeftOutlined,
  PrinterOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { InvoiceStatusTag } from '@/components/billing/InvoiceStatusTag';
import { InvoiceTable } from '@/components/billing/InvoiceTable';
import { PaymentMethodSelector } from '@/components/billing/PaymentMethodSelector';
import { CashPaymentForm } from '@/components/billing/CashPaymentForm';
import { QRCodeDisplay } from '@/components/billing/QRCodeDisplay';
import { ReceiptPreview } from '@/components/billing/ReceiptPreview';
import { CoverageCalculator } from '@/components/billing/CoverageCalculator';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { mockInvoices } from '@/mocks/invoices';
import type { PaymentMethod } from '@/types/billing';

const { Text, Title } = Typography;

export default function InvoiceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations('billing');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('cash');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const invoice = useMemo(
    () => mockInvoices.find((inv) => inv.id === params.id),
    [params.id]
  );

  if (!invoice) {
    return (
      <Result
        status="404"
        title={t('detail.notFound')}
        subTitle={t('detail.notFoundDescription')}
        extra={
          <Button type="primary" onClick={() => router.push('/billing')}>
            {tCommon('back')}
          </Button>
        }
      />
    );
  }

  const amountDue = invoice.remainingAmount > 0 ? invoice.remainingAmount : invoice.patientTotalAmount;

  const handlePaymentConfirm = () => {
    setPaymentSuccess(true);
    message.success(t('payment.success'));
  };

  const handleCashConfirm = (cashGiven: number, cashChange: number) => {
    handlePaymentConfirm();
  };

  return (
    <div>
      <PageHeader
        title={`${t('detail.title')} ${invoice.invoiceNumber}`}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('billing'), href: '/billing' },
          { title: invoice.invoiceNumber },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/billing')}>
            {tCommon('back')}
          </Button>
        }
      />

      <Row gutter={16}>
        {/* Left: Invoice detail */}
        <Col span={17}>
          {/* Patient & encounter info */}
          <Card size="small" style={{ marginBottom: 16 }}>
            <Descriptions column={3} size="small">
              <Descriptions.Item label={t('detail.patient')}>
                <Text strong>{invoice.patientName}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.mrn')}>
                <Text style={{ fontFamily: 'monospace' }}>{invoice.patientMrn}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.encounterType')}>
                <Tag>{invoice.encounterType}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.department')}>
                {invoice.departmentName}
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.doctor')}>
                {invoice.doctorName}
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.diagnosis')}>
                <Text>
                  <Tag>{invoice.diagnosisCode}</Tag> {invoice.diagnosisName}
                </Text>
              </Descriptions.Item>
              {invoice.hasBhyt && (
                <>
                  <Descriptions.Item label={t('detail.bhytCard')}>
                    <Text style={{ fontFamily: 'monospace' }}>{invoice.bhytCardNumber}</Text>
                  </Descriptions.Item>
                  <Descriptions.Item label={t('detail.bhytLevel')}>
                    <Tag color="green">{invoice.bhytLevel} ({invoice.bhytRate}%)</Tag>
                  </Descriptions.Item>
                </>
              )}
            </Descriptions>
          </Card>

          {/* Service items table */}
          <Card size="small" title={t('detail.serviceItems')}>
            <InvoiceTable
              items={invoice.items}
              hasBhyt={invoice.hasBhyt}
              totalAmount={invoice.totalAmount}
              discountAmount={invoice.discountAmount}
              bhytTotalAmount={invoice.bhytTotalAmount}
              patientTotalAmount={invoice.patientTotalAmount}
              depositAmount={invoice.depositAmount}
            />
          </Card>
        </Col>

        {/* Right: Payment & actions */}
        <Col span={7}>
          {/* Payment status card */}
          <Card
            size="small"
            title={t('detail.paymentInfo')}
            style={{ marginBottom: 16 }}
          >
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <InvoiceStatusTag status={invoice.status} />
              <Title level={2} style={{ margin: '12px 0 0', color: '#1677ff', fontFamily: 'monospace' }}>
                {formatCurrency(amountDue)}
              </Title>
              <Text type="secondary">{t('detail.amountDue')}</Text>
            </div>

            {(invoice.status === 'pending' || invoice.status === 'partially_paid' || invoice.status === 'draft') && (
              <Button
                type="primary"
                size="large"
                block
                icon={<DollarOutlined />}
                onClick={() => { setPaymentSuccess(false); setPaymentModalOpen(true); }}
              >
                {t('detail.payNow')} (F5)
              </Button>
            )}

            {invoice.status === 'paid' && (
              <Button
                size="large"
                block
                icon={<PrinterOutlined />}
                onClick={() => setReceiptModalOpen(true)}
              >
                {t('detail.printReceipt')} (F8)
              </Button>
            )}

            {/* Payment history */}
            {invoice.payments.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <Divider style={{ margin: '8px 0' }} />
                <Text strong>{t('detail.paymentHistory')}</Text>
                {invoice.payments.map((p) => (
                  <div key={p.id} style={{ marginTop: 8, padding: 8, backgroundColor: '#f5f5f5', borderRadius: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Tag>{t(`paymentMethod.${p.method}`)}</Tag>
                      <Text strong style={{ fontFamily: 'monospace' }}>{formatCurrency(p.amount)}</Text>
                    </div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(p.paidAt)}</Text>
                    {p.transactionId && (
                      <div><Text type="secondary" style={{ fontSize: 11 }}>TXN: {p.transactionId}</Text></div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* BHYT info */}
          {invoice.hasBhyt && (
            <CoverageCalculator
              bhytCardNumber={invoice.bhytCardNumber ?? ''}
              bhytLevel={invoice.bhytLevel ?? ''}
              bhytRate={invoice.bhytRate ?? 80}
              totalAmount={invoice.totalAmount}
              bhytAmount={invoice.bhytTotalAmount}
              patientAmount={invoice.patientTotalAmount}
            />
          )}

          {/* Activity timeline */}
          <Card size="small" title={t('detail.activityLog')} style={{ marginTop: 16 }}>
            <Timeline
              items={[
                ...(invoice.paidAt
                  ? [{
                      color: 'green',
                      dot: <CheckCircleOutlined />,
                      children: (
                        <div>
                          <Text strong>{t('detail.activityPaid')}</Text>
                          <div><Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(invoice.paidAt)}</Text></div>
                        </div>
                      ),
                    }]
                  : []),
                ...(invoice.cancelledAt
                  ? [{
                      color: 'red',
                      dot: <CloseCircleOutlined />,
                      children: (
                        <div>
                          <Text strong>{t('detail.activityCancelled')}</Text>
                          <div><Text type="secondary" style={{ fontSize: 12 }}>{invoice.cancelReason}</Text></div>
                        </div>
                      ),
                    }]
                  : []),
                {
                  color: 'blue',
                  dot: <FileTextOutlined />,
                  children: (
                    <div>
                      <Text strong>{t('detail.activityCreated')}</Text>
                      <div><Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(invoice.createdAt)}</Text></div>
                      <div><Text type="secondary" style={{ fontSize: 12 }}>{invoice.createdBy}</Text></div>
                    </div>
                  ),
                },
              ]}
            />
          </Card>

          {/* Actions */}
          <Card size="small" style={{ marginTop: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              {(invoice.status === 'draft' || invoice.status === 'pending') && (
                <Button block danger>{t('detail.cancelInvoice')}</Button>
              )}
              <Button block icon={<PrinterOutlined />}>{t('detail.exportPdf')}</Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Payment Modal */}
      <Modal
        title={t('payment.title')}
        open={paymentModalOpen}
        onCancel={() => setPaymentModalOpen(false)}
        footer={null}
        width={560}
        destroyOnClose
      >
        {paymentSuccess ? (
          <Result
            status="success"
            title={t('payment.success')}
            subTitle={`${t('payment.amount')}: ${formatCurrency(amountDue)}`}
            extra={[
              <Button key="receipt" icon={<PrinterOutlined />} onClick={() => { setPaymentModalOpen(false); setReceiptModalOpen(true); }}>
                {t('detail.printReceipt')} (F8)
              </Button>,
              <Button key="back" type="primary" onClick={() => { setPaymentModalOpen(false); router.push('/billing'); }}>
                {t('payment.backToList')}
              </Button>,
            ]}
          />
        ) : (
          <div>
            {/* Amount due */}
            <div style={{ textAlign: 'center', padding: '16px 0', backgroundColor: '#f0f5ff', borderRadius: 8, marginBottom: 24 }}>
              <Text type="secondary">{t('payment.amountDue')}</Text>
              <Title level={2} style={{ margin: 0, color: '#1677ff', fontFamily: 'monospace' }}>
                {formatCurrency(amountDue)}
              </Title>
            </div>

            {/* Payment method selection */}
            <div style={{ marginBottom: 24 }}>
              <Text strong style={{ display: 'block', marginBottom: 12 }}>{t('payment.selectMethod')}</Text>
              <PaymentMethodSelector value={selectedMethod} onChange={setSelectedMethod} />
            </div>

            <Divider />

            {/* Method-specific form */}
            {selectedMethod === 'cash' && (
              <CashPaymentForm amountDue={amountDue} onConfirm={handleCashConfirm} />
            )}

            {selectedMethod === 'qr_code' && (
              <div>
                <QRCodeDisplay
                  amount={amountDue}
                  bankName="Vietcombank"
                  accountNumber="1234567890"
                  accountName="BENH VIEN DA KHOA ABC"
                  content={`THANHTOAN ${invoice.invoiceNumber}`}
                />
                <Divider />
                <Button type="primary" block size="large" onClick={handlePaymentConfirm}>
                  {t('payment.confirmReceived')}
                </Button>
              </div>
            )}

            {(selectedMethod === 'card' || selectedMethod === 'transfer') && (
              <div style={{ textAlign: 'center', padding: 24 }}>
                <Text type="secondary">
                  {selectedMethod === 'card' ? t('payment.cardInstruction') : t('payment.transferInstruction')}
                </Text>
                <Divider />
                <Button type="primary" block size="large" onClick={handlePaymentConfirm}>
                  {t('payment.confirmPayment')}
                </Button>
              </div>
            )}

            {(selectedMethod === 'momo' || selectedMethod === 'vnpay' || selectedMethod === 'zalopay') && (
              <div>
                <QRCodeDisplay amount={amountDue} />
                <Divider />
                <Button type="primary" block size="large" onClick={handlePaymentConfirm}>
                  {t('payment.confirmReceived')}
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Receipt Modal */}
      <Modal
        title={t('receipt.title')}
        open={receiptModalOpen}
        onCancel={() => setReceiptModalOpen(false)}
        footer={
          <Space>
            <Button onClick={() => setReceiptModalOpen(false)}>{tCommon('close')}</Button>
            <Button type="primary" icon={<PrinterOutlined />}>{tCommon('print')}</Button>
          </Space>
        }
        width={400}
      >
        <ReceiptPreview invoice={invoice} />
      </Modal>
    </div>
  );
}
