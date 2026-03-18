'use client';

import React, { useMemo } from 'react';
import {
  Card, Button, Space, Typography, Row, Col, Steps, Divider, Descriptions, Alert, message, Tag,
} from 'antd';
import {
  ArrowLeftOutlined,
  PrinterOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ImagingOrderPanel } from '@/components/imaging/ImagingOrderPanel';
import { DicomViewerPlaceholder } from '@/components/imaging/DicomViewerPlaceholder';
import { ReportEditor } from '@/components/imaging/ReportEditor';
import { CriticalFindingAlert } from '@/components/imaging/CriticalFindingAlert';
import { ImagingStatusTag } from '@/components/imaging/ImagingStatusTag';
import { getImagingOrderById } from '@/mocks/imagingOrders';
import { formatDateTime } from '@/lib/utils';
import type { ImagingOrderStatus } from '@/types/imaging';

const { Title, Text, Paragraph } = Typography;

interface PageParams {
  id: string;
}

const STATUS_STEP_MAP: Record<ImagingOrderStatus, number> = {
  ordered: 0,
  scheduled: 1,
  in_progress: 2,
  completed: 3,
  reported: 4,
  verified: 5,
  cancelled: -1,
};

export default function ImagingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const t = useTranslations('imaging');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const order = useMemo(() => getImagingOrderById(id), [id]);

  if (!order) {
    return (
      <div>
        <PageHeader
          title={t('detail.title')}
          breadcrumbs={[
            { title: tMenu('imaging'), href: '/imaging' },
            { title: t('detail.title') },
          ]}
        />
        <Card>
          <Alert type="warning" message={t('detail.orderNotFound')} showIcon />
        </Card>
      </div>
    );
  }

  const currentStep = STATUS_STEP_MAP[order.status];
  const hasReport = order.report != null;
  const hasCriticalFindings = (order.criticalFindings?.length ?? 0) > 0;

  return (
    <div>
      <PageHeader
        title={`${t('detail.title')} - ${order.orderCode}`}
        breadcrumbs={[
          { title: tMenu('imaging'), href: '/imaging' },
          { title: t('detail.title') },
        ]}
        extra={
          <Space>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/imaging')}>
              {tCommon('back')}
            </Button>
            {hasReport && (
              <Button icon={<PrinterOutlined />}>
                {tCommon('print')}
              </Button>
            )}
          </Space>
        }
      />

      {/* Critical Finding Alert */}
      {hasCriticalFindings && order.criticalFindings && (
        <CriticalFindingAlert
          findings={order.criticalFindings}
          patientName={order.patientName}
          orderCode={order.orderCode}
        />
      )}

      {/* Status Steps */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Steps
          current={currentStep >= 0 ? currentStep : 0}
          status={order.status === 'cancelled' ? 'error' : undefined}
          size="small"
          items={[
            { title: t('steps.ordered'), description: order.orderedAt ? formatDateTime(order.orderedAt) : undefined },
            { title: t('steps.scheduled'), description: order.scheduledAt ? formatDateTime(order.scheduledAt) : undefined },
            { title: t('steps.inProgress'), description: order.startedAt ? formatDateTime(order.startedAt) : undefined },
            { title: t('steps.completed'), description: order.completedAt ? formatDateTime(order.completedAt) : undefined },
            { title: t('steps.reported'), description: order.reportedAt ? formatDateTime(order.reportedAt) : undefined },
            { title: t('steps.verified'), description: order.verifiedAt ? formatDateTime(order.verifiedAt) : undefined },
          ]}
        />
      </Card>

      {/* Order Information */}
      <ImagingOrderPanel order={order} />

      {/* Main content: Viewer + Report */}
      <Row gutter={16}>
        {/* DICOM Viewer */}
        <Col xs={24} lg={14}>
          <Card
            title={t('viewer.title')}
            size="small"
            style={{ marginBottom: 16 }}
          >
            <DicomViewerPlaceholder
              studyInstanceUid={order.studyInstanceUid}
              height={450}
            />
          </Card>
        </Col>

        {/* Report */}
        <Col xs={24} lg={10}>
          {hasReport ? (
            <Card
              title={
                <Space>
                  <FileTextOutlined />
                  <span>{t('report.title')}</span>
                  {order.report && (
                    <Tag color={order.report.status === 'final' ? 'green' : order.report.status === 'preliminary' ? 'gold' : 'default'}>
                      {t(`reportStatus.${order.report.status}`)}
                    </Tag>
                  )}
                </Space>
              }
              size="small"
              style={{ marginBottom: 16 }}
            >
              {order.report?.status === 'preliminary' && (
                <Alert
                  type="warning"
                  message={t('report.preliminaryBanner')}
                  showIcon
                  style={{ marginBottom: 12 }}
                />
              )}

              <Descriptions column={1} size="small" bordered labelStyle={{ fontWeight: 600, width: 140 }}>
                <Descriptions.Item label={t('report.radiologist')}>
                  {order.report?.radiologistName}
                </Descriptions.Item>
                {order.report?.signedAt && (
                  <Descriptions.Item label={t('report.signedAt')}>
                    {formatDateTime(order.report.signedAt)}
                  </Descriptions.Item>
                )}
                {order.report?.verifiedByName && (
                  <Descriptions.Item label={t('report.verifiedBy')}>
                    {order.report.verifiedByName}
                  </Descriptions.Item>
                )}
              </Descriptions>

              <Divider style={{ margin: '12px 0' }} />

              <Title level={5}>{t('report.findings')}</Title>
              <Paragraph style={{ whiteSpace: 'pre-wrap' }}>{order.report?.findings}</Paragraph>

              <Divider style={{ margin: '12px 0' }} />

              <Title level={5}>{t('report.impression')}</Title>
              <Paragraph strong style={{ whiteSpace: 'pre-wrap' }}>{order.report?.impression}</Paragraph>

              {order.report?.recommendations && (
                <>
                  <Divider style={{ margin: '12px 0' }} />
                  <Title level={5}>{t('report.recommendations')}</Title>
                  <Paragraph style={{ whiteSpace: 'pre-wrap' }}>{order.report.recommendations}</Paragraph>
                </>
              )}

              {order.report?.icdCodes && order.report.icdCodes.length > 0 && (
                <>
                  <Divider style={{ margin: '12px 0' }} />
                  <Text strong>ICD-10: </Text>
                  {order.report.icdCodes.map((code) => (
                    <Tag key={code} color="blue">{code}</Tag>
                  ))}
                </>
              )}
            </Card>
          ) : (
            <ReportEditor
              modality={order.modality}
              onSaveDraft={() => message.success(t('report.draftSaved'))}
              onSubmitPreliminary={() => message.success(t('report.preliminarySubmitted'))}
              onSignAndComplete={() => message.success(t('report.signed'))}
            />
          )}

          {/* Actions */}
          {!hasReport && ['completed'].includes(order.status) && (
            <Card size="small">
              <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                <Button
                  type="primary"
                  icon={<FileTextOutlined />}
                  onClick={() => message.info(t('detail.startReading'))}
                >
                  {t('detail.startReading')}
                </Button>
              </Space>
            </Card>
          )}
          {hasReport && order.status === 'reported' && (
            <Card size="small">
              <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                <Button
                  type="primary"
                  icon={<CheckCircleOutlined />}
                  onClick={() => message.success(t('detail.verified'))}
                  style={{ backgroundColor: '#16A34A' }}
                >
                  {t('detail.verifyReport')}
                </Button>
              </Space>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
}
