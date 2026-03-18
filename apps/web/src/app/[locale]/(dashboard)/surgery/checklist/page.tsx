'use client';

import React, { useState } from 'react';
import {
  Card, Select, Alert, Typography, Space, Descriptions, Tag, message,
} from 'antd';
import {
  FileProtectOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { WHOChecklistForm } from '@/components/surgery/WHOChecklistForm';
import { SurgeryStatusTag } from '@/components/surgery/SurgeryStatusTag';
import { SurgeryPriorityTag } from '@/components/surgery/SurgeryPriorityTag';
import { mockSurgeryCases, mockWHOChecklists } from '@/mocks/surgeryData';
import type { ChecklistPhase } from '@/types/surgery';

const { Text } = Typography;

export default function WHOChecklistStandalonePage() {
  const t = useTranslations('surgery');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const selectedCase = selectedCaseId
    ? mockSurgeryCases.find((c) => c.id === selectedCaseId)
    : null;
  const checklist = selectedCaseId ? mockWHOChecklists[selectedCaseId] : null;

  const casesWithChecklist = mockSurgeryCases.filter(
    (c) => mockWHOChecklists[c.id] !== undefined,
  );

  const handleToggle = (phase: ChecklistPhase, itemId: string) => {
    message.success(`Toggled item ${itemId} in ${phase}`);
  };

  return (
    <div>
      <PageHeader
        title={t('checklist.title')}
        breadcrumbs={[
          { title: tMenu('surgery'), href: '/surgery' },
          { title: t('checklist.title') },
        ]}
      />

      <Card size="small" style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Text strong>{t('checklist.selectCase')}</Text>
          <Select
            value={selectedCaseId}
            onChange={setSelectedCaseId}
            placeholder={t('checklist.selectCase')}
            style={{ width: '100%', maxWidth: 600 }}
            allowClear
            showSearch
            optionFilterProp="label"
            options={casesWithChecklist.map((c) => ({
              value: c.id,
              label: `${c.caseNumber} — ${c.patientName} — ${c.procedureName}`,
            }))}
          />
        </Space>
      </Card>

      {selectedCase && (
        <>
          {/* Patient info card */}
          <Card size="small" style={{ marginBottom: 16 }}>
            <Descriptions size="small" column={{ xs: 1, sm: 3 }}>
              <Descriptions.Item label={t('case.patient')}>
                <Text strong>{selectedCase.patientName}</Text>{' '}
                <Text type="secondary">({selectedCase.patientMrn})</Text>
              </Descriptions.Item>
              <Descriptions.Item label={t('case.procedureName')}>
                {selectedCase.procedureName}
              </Descriptions.Item>
              <Descriptions.Item label={t('case.operatingRoom')}>
                <Tag>{selectedCase.operatingRoomName}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label={tCommon('status')}>
                <SurgeryStatusTag status={selectedCase.status} />
              </Descriptions.Item>
              <Descriptions.Item label={t('schedule.filterPriority')}>
                <SurgeryPriorityTag priority={selectedCase.priority} />
              </Descriptions.Item>
              <Descriptions.Item label={t('case.allergies')}>
                {selectedCase.allergies.length > 0 ? (
                  selectedCase.allergies.map((a) => (
                    <Tag key={a} color="red"><AlertOutlined /> {a}</Tag>
                  ))
                ) : (
                  <Tag color="green">{t('case.noAllergies')}</Tag>
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Allergy warning */}
          {selectedCase.allergies.length > 0 && (
            <Alert
              type="error"
              showIcon
              icon={<AlertOutlined />}
              message={
                <span>
                  <strong>{t('case.allergies')}:</strong> {selectedCase.allergies.join(', ')}
                </span>
              }
              style={{ marginBottom: 16, borderWidth: 2 }}
              banner
            />
          )}

          {/* Checklist */}
          {checklist ? (
            <Card>
              <WHOChecklistForm
                checklist={checklist}
                onToggleItem={handleToggle}
              />
            </Card>
          ) : (
            <Card>
              <Alert type="info" message={tCommon('noData')} showIcon />
            </Card>
          )}
        </>
      )}

      {!selectedCase && (
        <Card style={{ textAlign: 'center', padding: 48 }}>
          <FileProtectOutlined style={{ fontSize: 48, color: '#d9d9d9', marginBottom: 16 }} />
          <div>
            <Text type="secondary">{t('checklist.selectCase')}</Text>
          </div>
        </Card>
      )}
    </div>
  );
}
