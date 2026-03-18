'use client';

import React, { useState } from 'react';
import { Card, Tabs, Typography, Table, Tag, Space, Select, Empty, Row, Col, Divider } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { FallRiskBadge } from '@/components/nursing/FallRiskBadge';
import { PainScaleSlider } from '@/components/nursing/PainScaleSlider';
import { IOTracker } from '@/components/nursing/IOTracker';
import {
  mockFallRiskAssessments,
  mockPainAssessments,
  mockIntakeOutputRecords,
  mockIOBalances,
} from '@/mocks/nursingData';
import { formatDateTime } from '@/lib/utils';
import type { FallRiskAssessment, PainAssessment } from '@/types/nursing';

const { Text, Paragraph } = Typography;

function FallRiskTab() {
  const t = useTranslations('nursing');

  const columns: ColumnsType<FallRiskAssessment> = [
    {
      title: t('assessment.patient'),
      key: 'patient',
      width: 180,
      render: (_: unknown, rec: FallRiskAssessment) => (
        <div>
          <Text strong>{rec.patientName}</Text>
          <div><Text type="secondary" style={{ fontSize: 12 }}>{rec.patientMrn} — {rec.bedNumber}</Text></div>
        </div>
      ),
    },
    {
      title: t('fallRisk.score'),
      dataIndex: 'totalScore',
      key: 'score',
      width: 100,
      align: 'center',
      sorter: (a: FallRiskAssessment, b: FallRiskAssessment) => a.totalScore - b.totalScore,
      defaultSortOrder: 'descend',
      render: (score: number) => (
        <Text strong style={{ fontSize: 20 }}>{score}</Text>
      ),
    },
    {
      title: t('fallRisk.riskLevel'),
      dataIndex: 'riskLevel',
      key: 'level',
      width: 160,
      render: (_: unknown, rec: FallRiskAssessment) => (
        <FallRiskBadge level={rec.riskLevel} score={rec.totalScore} />
      ),
    },
    {
      title: t('fallRisk.breakdown'),
      key: 'breakdown',
      render: (_: unknown, rec: FallRiskAssessment) => (
        <Space size={4} wrap>
          {rec.historyOfFalling > 0 && <Tag>{t('fallRisk.items.history')}: {rec.historyOfFalling}</Tag>}
          {rec.secondaryDiagnosis > 0 && <Tag>{t('fallRisk.items.secondaryDx')}: {rec.secondaryDiagnosis}</Tag>}
          {rec.ambulatoryAid > 0 && <Tag>{t('fallRisk.items.ambulatoryAid')}: {rec.ambulatoryAid}</Tag>}
          {rec.ivTherapy > 0 && <Tag>{t('fallRisk.items.ivTherapy')}: {rec.ivTherapy}</Tag>}
          {rec.gait > 0 && <Tag>{t('fallRisk.items.gait')}: {rec.gait}</Tag>}
          {rec.mentalStatus > 0 && <Tag>{t('fallRisk.items.mentalStatus')}: {rec.mentalStatus}</Tag>}
        </Space>
      ),
    },
    {
      title: t('assessment.assessedAt'),
      dataIndex: 'assessedAt',
      key: 'time',
      width: 140,
      render: (time: string) => (
        <Text type="secondary" style={{ fontSize: 12 }}>{formatDateTime(time)}</Text>
      ),
    },
    {
      title: t('assessment.assessedBy'),
      dataIndex: 'assessedByName',
      key: 'assessedBy',
      width: 160,
    },
  ];

  return (
    <Table<FallRiskAssessment>
      columns={columns}
      dataSource={mockFallRiskAssessments}
      pagination={false}
      rowKey="id"
      size="middle"
    />
  );
}

function PainTab() {
  const t = useTranslations('nursing');

  return (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      {mockPainAssessments.map((assessment) => (
        <Card key={assessment.id} size="small">
          <Row gutter={24}>
            {/* Patient Info */}
            <Col xs={24} md={8}>
              <Text strong>{assessment.patientName}</Text>
              <div><Text type="secondary">{assessment.patientMrn} — {assessment.bedNumber}</Text></div>
              <div><Text type="secondary">{t('assessment.assessedAt')}: {formatDateTime(assessment.assessedAt)}</Text></div>
              <div><Text type="secondary">{t('assessment.assessedBy')}: {assessment.assessedByName}</Text></div>
            </Col>

            {/* Pain Scale */}
            <Col xs={24} md={8}>
              <PainScaleSlider
                value={assessment.painScore}
                onChange={() => { /* read only in this view */ }}
                disabled
              />
            </Col>

            {/* Details */}
            <Col xs={24} md={8}>
              <Space direction="vertical" size={4} style={{ width: '100%' }}>
                <div>
                  <Text type="secondary">{t('pain.location')}:</Text>{' '}
                  <Text>{assessment.location}</Text>
                </div>
                <div>
                  <Text type="secondary">{t('pain.character')}:</Text>{' '}
                  <Text>{t(`pain.characters.${assessment.character}`)}</Text>
                </div>
                <div>
                  <Text type="secondary">{t('pain.aggravating')}:</Text>{' '}
                  <Text>{assessment.aggravatingFactors}</Text>
                </div>
                <div>
                  <Text type="secondary">{t('pain.relieving')}:</Text>{' '}
                  <Text>{assessment.relievingFactors}</Text>
                </div>
                <div>
                  <Text type="secondary">{t('pain.interventions')}:</Text>{' '}
                  <Text>{assessment.interventions}</Text>
                </div>
                {assessment.reassessmentScore !== undefined && (
                  <div>
                    <Text type="secondary">{t('pain.reassessment')}:</Text>{' '}
                    <Tag color={assessment.reassessmentScore <= 3 ? 'green' : assessment.reassessmentScore <= 6 ? 'gold' : 'red'}>
                      {assessment.reassessmentScore}/10
                    </Tag>
                  </div>
                )}
              </Space>
            </Col>
          </Row>
        </Card>
      ))}
    </Space>
  );
}

function IOTab() {
  const t = useTranslations('nursing');

  const [selectedPatient, setSelectedPatient] = useState<string>('pat-001');

  const patientRecords = mockIntakeOutputRecords.filter((r) => r.patientId === selectedPatient);
  const balance = mockIOBalances.find((b) => b.patientId === selectedPatient);

  const patientOptions = [
    { label: 'Nguyễn Văn An (BN-001234) — P301-B02', value: 'pat-001' },
    { label: 'Hoàng Văn Em (BN-001238) — P303-B01', value: 'pat-005' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Select
          value={selectedPatient}
          onChange={setSelectedPatient}
          style={{ minWidth: 350, minHeight: 48 }}
          options={patientOptions}
          aria-label={t('io.selectPatient')}
        />
      </div>
      {balance ? (
        <IOTracker records={patientRecords} balance={balance} />
      ) : (
        <Empty description={t('io.noData')} />
      )}
    </div>
  );
}

export default function NursingAssessmentPage() {
  const t = useTranslations('nursing');

  return (
    <div>
      <PageHeader
        title={t('assessment.title')}
        breadcrumbs={[
          { title: t('module') },
          { title: t('assessment.title') },
        ]}
      />

      <Card>
        <Tabs
          defaultActiveKey="fallRisk"
          items={[
            {
              key: 'fallRisk',
              label: t('assessment.tabs.fallRisk'),
              children: <FallRiskTab />,
            },
            {
              key: 'pain',
              label: t('assessment.tabs.pain'),
              children: <PainTab />,
            },
            {
              key: 'io',
              label: t('assessment.tabs.io'),
              children: <IOTab />,
            },
          ]}
        />
      </Card>
    </div>
  );
}
