'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Descriptions, Tag, Steps, Tabs, Space, Button, Typography, Alert, Row, Col, Divider, message,
} from 'antd';
import {
  ArrowLeftOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  WarningOutlined,
  TeamOutlined,
  FileProtectOutlined,
  ToolOutlined,
  MedicineBoxOutlined,
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { SurgeryStatusTag } from '@/components/surgery/SurgeryStatusTag';
import { SurgeryPriorityTag } from '@/components/surgery/SurgeryPriorityTag';
import { SurgicalTeamTable } from '@/components/surgery/SurgicalTeamTable';
import { WHOChecklistForm } from '@/components/surgery/WHOChecklistForm';
import { InstrumentCountPanel } from '@/components/surgery/InstrumentCountPanel';
import { TimeOutConfirmation } from '@/components/surgery/TimeOutConfirmation';
import {
  mockSurgeryCases,
  mockWHOChecklists,
  mockInstrumentCounts,
} from '@/mocks/surgeryData';
import { formatDateTime } from '@/lib/utils';
import type { SurgeryStatus, ChecklistPhase } from '@/types/surgery';

const { Text, Title } = Typography;

const statusStepMap: Record<SurgeryStatus, number> = {
  scheduled: 0,
  pre_op: 1,
  in_progress: 2,
  recovery: 3,
  completed: 4,
  cancelled: -1,
};

export default function SurgeryDetailPage() {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations('surgery');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [showTimeOut, setShowTimeOut] = useState(false);
  const [activeTab, setActiveTab] = useState('info');

  const caseId = params.id as string;
  const surgeryCase = mockSurgeryCases.find((c) => c.id === caseId);
  const checklist = mockWHOChecklists[caseId];
  const instruments = mockInstrumentCounts[caseId];

  if (!surgeryCase) {
    return (
      <div>
        <PageHeader
          title={t('caseDetail')}
          breadcrumbs={[
            { title: tMenu('surgery'), href: '/surgery' },
            { title: t('caseDetail') },
          ]}
        />
        <Card>
          <Alert type="warning" message={tCommon('noData')} showIcon />
        </Card>
      </div>
    );
  }

  const currentStep = statusStepMap[surgeryCase.status];

  const timestamps = [
    { label: t('timestamps.patientIn'), value: surgeryCase.patientInTime },
    { label: t('timestamps.anesthesiaStart'), value: surgeryCase.anesthesiaStartTime },
    { label: t('timestamps.incision'), value: surgeryCase.incisionTime },
    { label: t('timestamps.procedureEnd'), value: surgeryCase.procedureEndTime },
    { label: t('timestamps.anesthesiaEnd'), value: surgeryCase.anesthesiaEndTime },
    { label: t('timestamps.patientOut'), value: surgeryCase.patientOutTime },
  ];

  const handleChecklistToggle = (phase: ChecklistPhase, itemId: string) => {
    message.success(`Toggled item ${itemId} in phase ${phase}`);
  };

  return (
    <div>
      <PageHeader
        title={`${t('caseDetail')} — ${surgeryCase.caseNumber}`}
        breadcrumbs={[
          { title: tMenu('surgery'), href: '/surgery' },
          { title: t('caseDetail') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/surgery')}>
            {tCommon('back')}
          </Button>
        }
      />

      {/* Patient Banner with Allergies */}
      {surgeryCase.allergies.length > 0 && (
        <Alert
          type="error"
          showIcon
          icon={<AlertOutlined />}
          message={
            <Space>
              <strong>{t('case.allergies')}:</strong>
              {surgeryCase.allergies.map((a) => (
                <Tag key={a} color="red">{a}</Tag>
              ))}
            </Space>
          }
          style={{ marginBottom: 16, borderWidth: 2 }}
          banner
        />
      )}

      {/* Status Steps */}
      {surgeryCase.status !== 'cancelled' ? (
        <Card size="small" style={{ marginBottom: 16 }}>
          <Steps
            current={currentStep}
            items={[
              { title: t('steps.scheduled'), icon: <ClockCircleOutlined /> },
              { title: t('steps.preOp'), icon: <MedicineBoxOutlined /> },
              { title: t('steps.inProgress'), icon: <MedicineBoxOutlined /> },
              { title: t('steps.recovery'), icon: <MedicineBoxOutlined /> },
              { title: t('steps.completed'), icon: <CheckCircleOutlined /> },
            ]}
          />
        </Card>
      ) : (
        <Alert
          type="error"
          message={t('status.cancelled')}
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'info',
            label: (
              <Space>
                <MedicineBoxOutlined />
                {t('case.information')}
              </Space>
            ),
            children: (
              <Row gutter={[16, 16]}>
                <Col xs={24} lg={14}>
                  <Card title={t('case.information')} size="small">
                    <Descriptions column={{ xs: 1, sm: 2 }} size="small" bordered>
                      <Descriptions.Item label={t('case.caseNumber')}>
                        <Text strong code>{surgeryCase.caseNumber}</Text>
                      </Descriptions.Item>
                      <Descriptions.Item label={tCommon('status')}>
                        <SurgeryStatusTag status={surgeryCase.status} />
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.patient')}>
                        <Space direction="vertical" size={0}>
                          <Text strong>{surgeryCase.patientName}</Text>
                          <Text type="secondary">
                            {surgeryCase.patientMrn} | {surgeryCase.patientAge}t |{' '}
                            {surgeryCase.patientGender === 'male' ? 'Nam' : 'Nu'}
                          </Text>
                        </Space>
                      </Descriptions.Item>
                      <Descriptions.Item label={t('priority.elective').includes('Ch') ? 'Mức ưu tiên' : 'Priority'}>
                        <SurgeryPriorityTag priority={surgeryCase.priority} />
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.preOpDiagnosis')} span={2}>
                        <Tag color="blue">{surgeryCase.preOpDiagnosisIcd}</Tag>{' '}
                        {surgeryCase.preOpDiagnosis}
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.procedureName')} span={2}>
                        <Text strong>{surgeryCase.procedureName}</Text>{' '}
                        <Text type="secondary">({surgeryCase.procedureCode})</Text>
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.laterality')}>
                        {t(`laterality.${surgeryCase.laterality}`)}
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.operatingRoom')}>
                        <Tag>{surgeryCase.operatingRoomName}</Tag>
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.scheduledDate')}>
                        {surgeryCase.scheduledDate}
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.scheduledTime')}>
                        {surgeryCase.scheduledStartTime} - {surgeryCase.scheduledEndTime}
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.estimatedDuration')}>
                        {surgeryCase.estimatedDurationMinutes} {t('case.minutes')}
                      </Descriptions.Item>
                      <Descriptions.Item label={t('case.anesthesiaType')}>
                        {t(`anesthesiaType.${surgeryCase.anesthesiaType}`)}
                      </Descriptions.Item>
                      {surgeryCase.specialNotes && (
                        <Descriptions.Item label={t('case.specialNotes')} span={2}>
                          <Text type="warning">{surgeryCase.specialNotes}</Text>
                        </Descriptions.Item>
                      )}
                    </Descriptions>
                  </Card>

                  {/* Timestamps */}
                  <Card title={t('case.timeline')} size="small" style={{ marginTop: 16 }}>
                    <Row gutter={[16, 8]}>
                      {timestamps.map((ts) => (
                        <Col xs={12} sm={8} key={ts.label}>
                          <div style={{ textAlign: 'center', padding: 8, border: '1px solid #f0f0f0', borderRadius: 6 }}>
                            <Text type="secondary" style={{ fontSize: 12 }}>{ts.label}</Text>
                            <div>
                              {ts.value ? (
                                <Text strong>{formatDateTime(ts.value)}</Text>
                              ) : (
                                <Text type="secondary">--:--</Text>
                              )}
                            </div>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Card>
                </Col>

                <Col xs={24} lg={10}>
                  {/* Surgical Team */}
                  <Card
                    title={
                      <Space>
                        <TeamOutlined />
                        {t('case.surgicalTeam')}
                      </Space>
                    }
                    size="small"
                  >
                    <SurgicalTeamTable members={surgeryCase.team} />
                  </Card>
                </Col>
              </Row>
            ),
          },
          {
            key: 'checklist',
            label: (
              <Space>
                <FileProtectOutlined />
                {t('whoChecklist')}
              </Space>
            ),
            children: checklist ? (
              <Card>
                <WHOChecklistForm
                  checklist={checklist}
                  onToggleItem={handleChecklistToggle}
                />
                {surgeryCase.status === 'pre_op' && (
                  <div style={{ marginTop: 24, textAlign: 'center' }}>
                    <Button
                      type="primary"
                      size="large"
                      danger
                      style={{ fontWeight: 700, height: 48, minWidth: 200 }}
                      onClick={() => setShowTimeOut(true)}
                    >
                      {t('timeOutConfirmation.title')}
                    </Button>
                  </div>
                )}
              </Card>
            ) : (
              <Card>
                <Alert type="info" message={tCommon('noData')} showIcon />
              </Card>
            ),
          },
          {
            key: 'instruments',
            label: (
              <Space>
                <ToolOutlined />
                {t('instruments.title')}
              </Space>
            ),
            children: instruments ? (
              <Card>
                <InstrumentCountPanel instrumentCount={instruments} />
              </Card>
            ) : (
              <Card>
                <Alert type="info" message={tCommon('noData')} showIcon />
              </Card>
            ),
          },
        ]}
      />

      {/* Time Out Confirmation Modal */}
      <TimeOutConfirmation
        open={showTimeOut}
        surgeryCase={surgeryCase}
        onConfirm={() => {
          setShowTimeOut(false);
          message.success(t('timeOutConfirmation.proceed'));
        }}
        onCancel={() => setShowTimeOut(false)}
      />
    </div>
  );
}
