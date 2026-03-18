'use client';

import React from 'react';
import { Card, Descriptions, Steps, Button, Space, Tag, Typography, Row, Col, Divider, Result, message, Modal } from 'antd';
import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  PrinterOutlined,
  MedicineBoxOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PrescriptionStatusTag } from '@/components/pharmacy/PrescriptionStatusTag';
import { PrescriptionTable } from '@/components/pharmacy/PrescriptionTable';
import { InteractionAlertList } from '@/components/pharmacy/InteractionAlert';
import { formatDateTime, formatCurrency } from '@/lib/utils';
import { mockPrescriptions } from '@/mocks/prescriptions';
import type { PrescriptionStatus } from '@/types/pharmacy';

const { Text, Title } = Typography;

const statusToStep: Record<PrescriptionStatus, number> = {
  draft: 0,
  active: 0,
  approved: 1,
  dispensing: 2,
  completed: 3,
  cancelled: -1,
  rejected: -1,
};

export default function PrescriptionDetailPage() {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations('pharmacy');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const prescriptionId = params.id as string;
  const prescription = mockPrescriptions.find((rx) => rx.id === prescriptionId);

  if (!prescription) {
    return (
      <Result
        status="404"
        title="404"
        subTitle={tCommon('noData')}
        extra={
          <Button type="primary" onClick={() => router.push('/pharmacy')}>
            {tCommon('back')}
          </Button>
        }
      />
    );
  }

  const currentStep = statusToStep[prescription.status];

  const handleApprove = () => {
    Modal.confirm({
      title: t('actions.approve'),
      icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      content: t('prescribeForm.confirmSubmitDesc'),
      okText: t('actions.approve'),
      onOk: () => message.success(tCommon('savedSuccessfully')),
    });
  };

  const handleReject = () => {
    Modal.confirm({
      title: t('actions.reject'),
      icon: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
      content: t('detail.rejectReason'),
      okText: t('actions.reject'),
      okButtonProps: { danger: true },
      onOk: () => message.success(tCommon('savedSuccessfully')),
    });
  };

  const handleDispense = () => {
    router.push('/pharmacy/dispensing');
  };

  const typeConfig: Record<string, { color: string }> = {
    normal: { color: 'blue' },
    narcotic: { color: 'red' },
    psychotropic: { color: 'purple' },
  };

  return (
    <div>
      <PageHeader
        title={t('prescriptionDetail')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('pharmacy'), href: '/pharmacy' },
          { title: prescription.code },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/pharmacy')}>
            {tCommon('back')}
          </Button>
        }
      />

      {/* Status Steps */}
      {currentStep >= 0 && (
        <Card size="small" style={{ marginBottom: 16 }}>
          <Steps
            current={currentStep}
            items={[
              { title: t('steps.prescribed'), icon: <MedicineBoxOutlined /> },
              { title: t('steps.reviewed'), icon: <CheckCircleOutlined /> },
              { title: t('steps.dispensed'), icon: <MedicineBoxOutlined /> },
              { title: t('steps.completed'), icon: <CheckCircleOutlined /> },
            ]}
          />
        </Card>
      )}

      {/* Cancelled/Rejected banner */}
      {prescription.status === 'cancelled' && (
        <Card size="small" style={{ marginBottom: 16, borderColor: '#d9d9d9', background: '#fafafa' }}>
          <Space>
            <CloseCircleOutlined style={{ color: '#8c8c8c', fontSize: 20 }} />
            <div>
              <Text strong>{t('status.cancelled')}</Text>
              <br />
              <Text type="secondary">
                {t('detail.cancelledBy')}: {prescription.cancelledBy} | {t('detail.cancelledAt')}: {formatDateTime(prescription.cancelledAt ?? '')}
              </Text>
              <br />
              <Text>{t('detail.cancelReason')}: {prescription.cancelReason}</Text>
            </div>
          </Space>
        </Card>
      )}

      {prescription.status === 'rejected' && (
        <Card size="small" style={{ marginBottom: 16, borderColor: '#ff4d4f', background: '#fff2f0' }}>
          <Space>
            <CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: 20 }} />
            <div>
              <Text strong type="danger">{t('status.rejected')}</Text>
              <br />
              <Text type="secondary">
                {t('detail.rejectedBy')}: {prescription.rejectedBy} | {t('detail.rejectedAt')}: {formatDateTime(prescription.rejectedAt ?? '')}
              </Text>
              <br />
              <Text>{t('detail.rejectReason')}: {prescription.rejectReason}</Text>
            </div>
          </Space>
        </Card>
      )}

      <Row gutter={16}>
        <Col span={16}>
          {/* Prescription info */}
          <Card size="small" title={t('detail.prescriptionInfo')} style={{ marginBottom: 16 }}>
            <Descriptions column={2} size="small" bordered>
              <Descriptions.Item label={t('table.prescriptionCode')}>
                <Text copyable style={{ fontFamily: 'monospace', fontWeight: 600 }}>{prescription.code}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('table.status')}>
                <PrescriptionStatusTag status={prescription.status} />
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.prescriptionType')}>
                <Tag color={typeConfig[prescription.prescriptionType]?.color}>
                  {t(`type.${prescription.prescriptionType}`)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.createdAt')}>
                {formatDateTime(prescription.createdAt)}
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.diagnosis')}>
                <Text code>{prescription.diagnosisCode}</Text> {prescription.diagnosisName}
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.department')}>
                {prescription.departmentName}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Drug list */}
          <Card size="small" title={t('detail.drugList')} style={{ marginBottom: 16 }}>
            <PrescriptionTable items={prescription.items} />
          </Card>

          {/* Interactions */}
          {prescription.interactions.length > 0 && (
            <Card size="small" title={t('detail.interactionsDetected')} style={{ marginBottom: 16 }}>
              <InteractionAlertList interactions={prescription.interactions} />
            </Card>
          )}

          {/* Notes */}
          {prescription.notes && (
            <Card size="small" title={t('detail.notes')} style={{ marginBottom: 16 }}>
              <Text>{prescription.notes}</Text>
            </Card>
          )}
        </Col>

        <Col span={8}>
          {/* Patient info */}
          <Card size="small" title={t('detail.patientInfo')} style={{ marginBottom: 16 }}>
            <Descriptions column={1} size="small">
              <Descriptions.Item label={t('table.patient')}>
                <Text strong>{prescription.patientName}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="MRN">{prescription.patientMrn}</Descriptions.Item>
              <Descriptions.Item label={t('detail.doctorInfo')}>
                {prescription.doctorName}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Financial summary */}
          <Card size="small" title={t('detail.totalAmount')} style={{ marginBottom: 16 }}>
            <Descriptions column={1} size="small">
              <Descriptions.Item label={t('detail.totalAmount')}>
                <Text strong>{formatCurrency(prescription.totalAmount)}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.bhytAmount')}>
                <Text type="success">{formatCurrency(prescription.bhytAmount)}</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('detail.patientAmount')}>
                <Text type="danger" strong>{formatCurrency(prescription.patientAmount)}</Text>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Audit info */}
          {prescription.approvedBy && (
            <Card size="small" style={{ marginBottom: 16 }}>
              <Descriptions column={1} size="small">
                <Descriptions.Item label={t('detail.approvedBy')}>
                  {prescription.approvedBy}
                </Descriptions.Item>
                <Descriptions.Item label={t('detail.approvedAt')}>
                  {formatDateTime(prescription.approvedAt ?? '')}
                </Descriptions.Item>
              </Descriptions>
              {prescription.dispensedBy && (
                <Descriptions column={1} size="small">
                  <Descriptions.Item label={t('detail.dispensedBy')}>
                    {prescription.dispensedBy}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('detail.dispensedAt')}>
                    {formatDateTime(prescription.dispensedAt ?? '')}
                  </Descriptions.Item>
                </Descriptions>
              )}
            </Card>
          )}

          {/* Actions */}
          <Card size="small">
            <Space direction="vertical" style={{ width: '100%' }}>
              {(prescription.status === 'active') && (
                <>
                  <Button type="primary" block icon={<CheckCircleOutlined />} onClick={handleApprove}>
                    {t('actions.approve')}
                  </Button>
                  <Button danger block icon={<CloseCircleOutlined />} onClick={handleReject}>
                    {t('actions.reject')}
                  </Button>
                </>
              )}
              {(prescription.status === 'approved') && (
                <Button type="primary" block icon={<MedicineBoxOutlined />} onClick={handleDispense}>
                  {t('actions.dispense')}
                </Button>
              )}
              <Button block icon={<PrinterOutlined />}>
                {t('actions.print')}
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
