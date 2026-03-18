'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Select, Timeline, Typography, Row, Col, Tag, Button, Space, Empty, Badge, Divider,
} from 'antd';
import {
  ArrowLeftOutlined,
  PictureOutlined,
  EyeOutlined,
  FileTextOutlined,
  WarningOutlined,
  SwapOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ModalityBadge } from '@/components/imaging/ModalityBadge';
import { ImagingStatusTag } from '@/components/imaging/ImagingStatusTag';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { getImagingOrdersByPatientId } from '@/mocks/imagingOrders';
import { formatDateTime, formatDate } from '@/lib/utils';
import type { ImagingOrder } from '@/types/imaging';
import { MODALITY_CONFIG } from '@/types/imaging';

const { Text, Title, Paragraph } = Typography;

export default function ImagingHistoryPage() {
  const router = useRouter();
  const t = useTranslations('imaging');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const patientOptions = mockPatientsFull.map((p) => ({
    value: p.id,
    label: `${p.fullName} - ${p.mrn}`,
  }));

  const orders = useMemo(() => {
    if (!selectedPatientId) return [];
    return getImagingOrdersByPatientId(selectedPatientId)
      .filter((o) => o.status !== 'cancelled')
      .sort((a, b) => new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime());
  }, [selectedPatientId]);

  const toggleCompare = (orderId: string) => {
    setCompareIds((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : prev.length < 2
          ? [...prev, orderId]
          : prev,
    );
  };

  const getTimelineDotColor = (order: ImagingOrder): string => {
    if (order.criticalFindings && order.criticalFindings.length > 0) return 'red';
    const config = MODALITY_CONFIG[order.modality];
    return config?.color ?? '#1677ff';
  };

  return (
    <div>
      <PageHeader
        title={t('history.title')}
        breadcrumbs={[
          { title: tMenu('imaging'), href: '/imaging' },
          { title: t('history.title') },
        ]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/imaging')}>
            {tCommon('back')}
          </Button>
        }
      />

      {/* Patient Selection */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space style={{ width: '100%' }}>
          <Text strong>{t('history.selectPatient')}:</Text>
          <Select
            showSearch
            placeholder={t('history.selectPatientPlaceholder')}
            filterOption={(input, option) =>
              (option?.label?.toString() ?? '').toLowerCase().includes(input.toLowerCase())
            }
            options={patientOptions}
            onChange={(val) => {
              setSelectedPatientId(val as string);
              setCompareIds([]);
            }}
            style={{ width: 400 }}
          />
        </Space>
      </Card>

      {!selectedPatientId && (
        <Card>
          <Empty description={t('history.selectPatientFirst')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
        </Card>
      )}

      {selectedPatientId && orders.length === 0 && (
        <Card>
          <Empty description={t('history.noOrders')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
        </Card>
      )}

      {/* Compare Bar */}
      {compareIds.length > 0 && (
        <Card size="small" style={{ marginBottom: 16, backgroundColor: '#F0F5FF', borderColor: '#1677ff' }}>
          <Space>
            <SwapOutlined />
            <Text strong>{t('history.comparing', { count: compareIds.length })}</Text>
            <Button
              type="primary"
              size="small"
              disabled={compareIds.length < 2}
            >
              {t('history.openCompare')}
            </Button>
            <Button size="small" onClick={() => setCompareIds([])}>
              {t('history.clearCompare')}
            </Button>
          </Space>
        </Card>
      )}

      {selectedPatientId && orders.length > 0 && (
        <Row gutter={16}>
          {/* Timeline */}
          <Col xs={24} lg={14}>
            <Card title={t('history.timeline')} size="small">
              <Timeline
                items={orders.map((order) => ({
                  color: getTimelineDotColor(order),
                  children: (
                    <Card
                      size="small"
                      style={{
                        marginBottom: 8,
                        borderLeft: order.criticalFindings && order.criticalFindings.length > 0
                          ? '4px solid #DC2626'
                          : `4px solid ${MODALITY_CONFIG[order.modality]?.color ?? '#1677ff'}`,
                      }}
                      hoverable
                    >
                      <Row justify="space-between" align="top">
                        <Col>
                          <Space direction="vertical" size={4}>
                            <Space>
                              <ModalityBadge modality={order.modality} />
                              <Text strong>{order.examName}</Text>
                            </Space>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              {formatDateTime(order.orderedAt)} | {order.orderingDoctorName}
                            </Text>
                          </Space>
                        </Col>
                        <Col>
                          <Space>
                            <ImagingStatusTag status={order.status} />
                            {order.criticalFindings && order.criticalFindings.length > 0 && (
                              <Tag color="red" icon={<WarningOutlined />}>
                                {t('history.critical')}
                              </Tag>
                            )}
                          </Space>
                        </Col>
                      </Row>

                      {order.report?.impression && (
                        <div style={{ marginTop: 8 }}>
                          <Text type="secondary" style={{ fontSize: 12 }}>{t('report.impression')}:</Text>
                          <Paragraph style={{ fontSize: 13, marginBottom: 4 }} ellipsis={{ rows: 2 }}>
                            {order.report.impression}
                          </Paragraph>
                        </div>
                      )}

                      {/* Thumbnail placeholders */}
                      {order.studyInstanceUid && (
                        <div style={{ marginTop: 8 }}>
                          <Space>
                            {[1, 2, 3].map((i) => (
                              <div
                                key={i}
                                style={{
                                  width: 80,
                                  height: 60,
                                  backgroundColor: '#1a1a1a',
                                  borderRadius: 4,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <PictureOutlined style={{ color: '#555', fontSize: 20 }} />
                              </div>
                            ))}
                          </Space>
                        </div>
                      )}

                      <Divider style={{ margin: '8px 0' }} />
                      <Space>
                        <Button
                          size="small"
                          icon={<EyeOutlined />}
                          onClick={() => router.push(`/imaging/${order.id}`)}
                        >
                          {t('history.viewDetail')}
                        </Button>
                        <Button
                          size="small"
                          icon={<SwapOutlined />}
                          type={compareIds.includes(order.id) ? 'primary' : 'default'}
                          onClick={() => toggleCompare(order.id)}
                          disabled={compareIds.length >= 2 && !compareIds.includes(order.id)}
                        >
                          {t('history.compare')}
                        </Button>
                      </Space>
                    </Card>
                  ),
                }))}
              />
            </Card>
          </Col>

          {/* Side-by-side compare placeholder */}
          <Col xs={24} lg={10}>
            {compareIds.length === 2 ? (
              <Card title={t('history.compareView')} size="small">
                <Row gutter={8}>
                  {compareIds.map((cid) => {
                    const o = orders.find((ord) => ord.id === cid);
                    if (!o) return null;
                    return (
                      <Col key={cid} span={12}>
                        <Card size="small" style={{ marginBottom: 8 }}>
                          <Text strong style={{ fontSize: 12 }}>{formatDate(o.orderedAt)}</Text>
                          <br />
                          <ModalityBadge modality={o.modality} />
                          <div
                            style={{
                              width: '100%',
                              height: 200,
                              backgroundColor: '#1a1a1a',
                              borderRadius: 4,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginTop: 8,
                            }}
                          >
                            <PictureOutlined style={{ color: '#555', fontSize: 40 }} />
                          </div>
                          {o.report?.impression && (
                            <Paragraph style={{ fontSize: 12, marginTop: 8 }} ellipsis={{ rows: 3 }}>
                              {o.report.impression}
                            </Paragraph>
                          )}
                        </Card>
                      </Col>
                    );
                  })}
                </Row>
              </Card>
            ) : (
              <Card size="small">
                <Empty
                  description={t('history.selectTwoToCompare')}
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              </Card>
            )}
          </Col>
        </Row>
      )}
    </div>
  );
}
