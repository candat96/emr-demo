'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Button, Space, Typography, Divider, Input, message, Alert,
} from 'antd';
import {
  ArrowLeftOutlined,
  SaveOutlined,
  SendOutlined,
  PrinterOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { LabOrderPanel } from '@/components/laboratory/LabOrderPanel';
import { ResultEntryGrid } from '@/components/laboratory/ResultEntryGrid';
import { CriticalValueAlert } from '@/components/laboratory/CriticalValueAlert';
import { getLabOrderById } from '@/mocks/labOrders';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface PageParams {
  id: string;
}

export default function LabResultEntryPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const t = useTranslations('laboratory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const order = useMemo(() => getLabOrderById(id), [id]);

  const [techNote, setTechNote] = useState('');
  const [criticalAlertOpen, setCriticalAlertOpen] = useState(false);
  const [criticalAcknowledged, setCriticalAcknowledged] = useState(false);

  if (!order) {
    return (
      <div>
        <PageHeader
          title={t('resultEntry.title')}
          breadcrumbs={[
            { title: tMenu('laboratory'), href: '/laboratory' },
            { title: t('resultEntry.title') },
          ]}
        />
        <Card>
          <Text type="danger">{t('resultEntry.orderNotFound')}</Text>
        </Card>
      </div>
    );
  }

  const allResults = order.tests.flatMap((te) => te.results ?? []);
  const criticalResults = allResults.filter((r) => r.isCritical);
  const hasCritical = criticalResults.length > 0;
  const isEditable = ['received', 'processing'].includes(order.status);
  const canSubmit = ['received', 'processing', 'resulted'].includes(order.status);

  const handleSaveDraft = () => {
    message.success(t('resultEntry.savedDraft'));
  };

  const handleSubmit = () => {
    if (hasCritical && !criticalAcknowledged) {
      setCriticalAlertOpen(true);
      return;
    }
    message.success(t('resultEntry.submitted'));
  };

  const handleCriticalAcknowledge = () => {
    setCriticalAcknowledged(true);
    setCriticalAlertOpen(false);
    message.success(t('resultEntry.submitted'));
  };

  return (
    <div>
      <PageHeader
        title={t('resultEntry.title')}
        breadcrumbs={[
          { title: tMenu('laboratory'), href: '/laboratory' },
          { title: t('resultEntry.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/laboratory')}>
            {tCommon('back')}
          </Button>
        }
      />

      {/* Order Info Panel */}
      <LabOrderPanel order={order} />

      {/* Critical Warning Banner */}
      {hasCritical && (
        <Alert
          type="error"
          showIcon
          icon={<WarningOutlined />}
          message={t('resultEntry.criticalBanner')}
          description={
            criticalResults.map((r) => `${r.testName}: ${r.value} ${r.unit} (${r.interpretation})`).join('; ')
          }
          style={{ marginTop: 16, borderLeft: '4px solid #DC2626' }}
        />
      )}

      {/* Results Grid per test group */}
      {order.tests.map((testGroup) => (
        <Card key={testGroup.testId} style={{ marginTop: 16 }}>
          <Title level={5} style={{ margin: 0 }}>
            {testGroup.testName}
            {testGroup.testNameEn && (
              <Text type="secondary" style={{ fontSize: 13, marginLeft: 8 }}>
                ({testGroup.testNameEn})
              </Text>
            )}
          </Title>
          <Divider style={{ margin: '8px 0' }} />

          {testGroup.results && testGroup.results.length > 0 ? (
            <ResultEntryGrid
              results={testGroup.results}
              editable={isEditable}
              onResultChange={(resultId, value) => {
                // Mock: would update state here
              }}
            />
          ) : (
            <Text type="secondary">{t('resultEntry.noResultsYet')}</Text>
          )}
        </Card>
      ))}

      {/* Tech Notes */}
      <Card style={{ marginTop: 16 }}>
        <Text strong>{t('resultEntry.techNote')}</Text>
        <TextArea
          value={techNote}
          onChange={(e) => setTechNote(e.target.value)}
          placeholder={t('resultEntry.techNotePlaceholder')}
          rows={3}
          style={{ marginTop: 8 }}
        />
      </Card>

      {/* Actions */}
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Button onClick={() => router.push('/laboratory')}>
          {tCommon('cancel')}
        </Button>
        <Space>
          {canSubmit && (
            <Button icon={<SaveOutlined />} onClick={handleSaveDraft}>
              {t('resultEntry.saveDraft')}
            </Button>
          )}
          {canSubmit && (
            <Button type="primary" icon={<SendOutlined />} onClick={handleSubmit}>
              {t('resultEntry.submitForVerification')}
            </Button>
          )}
          {order.status === 'approved' && (
            <Button type="primary" icon={<PrinterOutlined />}>
              {t('resultEntry.printReport')}
            </Button>
          )}
        </Space>
      </div>

      {/* Critical Value Alert Modal */}
      <CriticalValueAlert
        results={allResults}
        patientName={order.patientName}
        orderCode={order.orderCode}
        open={criticalAlertOpen}
        onAcknowledge={handleCriticalAcknowledge}
      />
    </div>
  );
}
