'use client';

import React, { useState } from 'react';
import { Card, List, Tag, Typography, Space, Badge, Row, Col, Button, message, Empty } from 'antd';
import {
  ClockCircleOutlined,
  MedicineBoxOutlined,
  UserOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  LockOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { DispensingChecklist } from '@/components/pharmacy/DispensingChecklist';
import { PrescriptionTable } from '@/components/pharmacy/PrescriptionTable';
import { mockPharmacyQueue, mockPrescriptions } from '@/mocks/prescriptions';
import type { PharmacyQueueItem, QueueStatus } from '@/types/pharmacy';

const { Text, Title } = Typography;

const queueStatusConfig: Record<QueueStatus, { color: string; icon: React.ReactNode }> = {
  waiting: { color: 'gold', icon: <ClockCircleOutlined /> },
  reviewing: { color: 'processing', icon: <ExclamationCircleOutlined /> },
  approved: { color: 'blue', icon: <CheckCircleOutlined /> },
  dispensing: { color: 'orange', icon: <MedicineBoxOutlined /> },
  ready: { color: 'green', icon: <CheckCircleOutlined /> },
  completed: { color: 'default', icon: <CheckCircleOutlined /> },
};

export default function DispensingPage() {
  const t = useTranslations('pharmacy');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [selectedQueueItem, setSelectedQueueItem] = useState<PharmacyQueueItem | null>(null);

  // Filter queue to show only active items (not completed)
  const activeQueue = mockPharmacyQueue.filter((q) => q.status !== 'completed');

  // Get prescription for selected queue item
  const selectedPrescription = selectedQueueItem
    ? mockPrescriptions.find((rx) => rx.id === selectedQueueItem.prescriptionId)
    : null;

  const handleConfirmDispense = () => {
    message.success(tCommon('savedSuccessfully'));
    setSelectedQueueItem(null);
  };

  return (
    <div>
      <PageHeader
        title={t('dispensingPage.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('pharmacy'), href: '/pharmacy' },
          { title: t('dispensingPage.title') },
        ]}
      />

      <Row gutter={16}>
        {/* Left: Queue */}
        <Col span={8}>
          <Card
            title={
              <Space>
                <ClockCircleOutlined />
                <span>{t('dispensingPage.queue')}</span>
                <Badge count={activeQueue.length} style={{ backgroundColor: '#1677ff' }} />
              </Space>
            }
            size="small"
          >
            <List
              dataSource={activeQueue}
              renderItem={(item) => {
                const config = queueStatusConfig[item.status];
                const isSelected = selectedQueueItem?.id === item.id;
                return (
                  <List.Item
                    key={item.id}
                    onClick={() => setSelectedQueueItem(item)}
                    style={{
                      cursor: 'pointer',
                      background: isSelected ? '#e6f4ff' : undefined,
                      padding: '12px',
                      borderRadius: 6,
                      marginBottom: 4,
                      border: isSelected ? '1px solid #1677ff' : '1px solid #f0f0f0',
                    }}
                  >
                    <div style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Space>
                          {item.priority === 'stat' && (
                            <Tag color="red">{t('priority.stat')}</Tag>
                          )}
                          {item.priority === 'urgent' && (
                            <Tag color="orange">{t('priority.urgent')}</Tag>
                          )}
                          <Text strong style={{ fontFamily: 'monospace' }}>
                            {item.prescriptionCode.split('-').pop()}
                          </Text>
                        </Space>
                        <Tag color={config.color} icon={config.icon}>
                          {t(`queueStatus.${item.status}`)}
                        </Tag>
                      </div>
                      <div style={{ marginTop: 4 }}>
                        <Space>
                          <UserOutlined />
                          <Text>{item.patientName}</Text>
                        </Space>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {item.itemCount} {t('table.itemCount').toLowerCase()} | {item.doctorName}
                        </Text>
                        <Space size={4}>
                          {item.prescriptionType !== 'normal' && (
                            <LockOutlined style={{ color: item.prescriptionType === 'narcotic' ? '#cf1322' : '#722ed1' }} />
                          )}
                          {item.waitingMinutes > 0 && (
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              <ClockCircleOutlined /> {item.waitingMinutes} {t('dispensingPage.minutes')}
                            </Text>
                          )}
                        </Space>
                      </div>
                    </div>
                  </List.Item>
                );
              }}
            />
          </Card>
        </Col>

        {/* Right: Dispensing workspace */}
        <Col span={16}>
          {selectedQueueItem && selectedPrescription ? (
            <div>
              {/* Prescription info */}
              <Card
                size="small"
                title={
                  <Space>
                    <MedicineBoxOutlined />
                    <Text strong>{selectedPrescription.code}</Text>
                    <Text type="secondary">&mdash; {selectedPrescription.patientName}</Text>
                  </Space>
                }
                style={{ marginBottom: 16 }}
              >
                <Row gutter={16}>
                  <Col span={8}>
                    <Text type="secondary">{t('table.patient')}:</Text>
                    <br />
                    <Text strong>{selectedPrescription.patientName}</Text>
                    <br />
                    <Text type="secondary">{selectedPrescription.patientMrn}</Text>
                  </Col>
                  <Col span={8}>
                    <Text type="secondary">{t('table.doctor')}:</Text>
                    <br />
                    <Text>{selectedPrescription.doctorName}</Text>
                    <br />
                    <Text type="secondary">{selectedPrescription.departmentName}</Text>
                  </Col>
                  <Col span={8}>
                    <Text type="secondary">{t('detail.diagnosis')}:</Text>
                    <br />
                    <Text code>{selectedPrescription.diagnosisCode}</Text>
                    <br />
                    <Text>{selectedPrescription.diagnosisName}</Text>
                  </Col>
                </Row>
              </Card>

              {/* Drug list */}
              <Card size="small" title={t('detail.drugList')} style={{ marginBottom: 16 }}>
                <PrescriptionTable items={selectedPrescription.items} />
              </Card>

              {/* Dispensing checklist */}
              <Card size="small" style={{ marginBottom: 16 }}>
                <DispensingChecklist
                  patientName={selectedPrescription.patientName}
                  items={selectedPrescription.items}
                  onConfirm={handleConfirmDispense}
                />
              </Card>
            </div>
          ) : (
            <Card style={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Empty description={t('prescribeForm.noDrugsAdded')} />
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
}
