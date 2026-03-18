'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Row, Col, Statistic, Select, Input, Space, Typography, Drawer, Tag, Divider, Button, Badge,
} from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  HomeOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ToolOutlined,
  UserOutlined,
  WarningOutlined,
  ExperimentOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import dayjs from 'dayjs';
import { PageHeader } from '@/components/common/PageHeader';
import { BedBoard } from '@/components/nursing/BedBoard';
import { FallRiskBadge } from '@/components/nursing/FallRiskBadge';
import { mockWards, mockBedsNoiA, mockBedsNgoaiB, mockWardStats } from '@/mocks/nursingData';
import { formatDateTime } from '@/lib/utils';
import type { Bed, BedStatus } from '@/types/nursing';

const { Text, Title } = Typography;

export default function NursingBedBoardPage() {
  const t = useTranslations('nursing');
  const tCommon = useTranslations('common');

  const [selectedWard, setSelectedWard] = useState('ward-01');
  const [statusFilter, setStatusFilter] = useState<BedStatus | 'all'>('all');
  const [searchText, setSearchText] = useState('');
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const beds = selectedWard === 'ward-01' ? mockBedsNoiA : mockBedsNgoaiB;
  const stats = mockWardStats.find((s) => s.wardId === selectedWard);

  const filteredBeds = useMemo(() => {
    let result = [...beds];
    if (statusFilter !== 'all') {
      result = result.filter((b) => b.status === statusFilter);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (b) =>
          b.bedNumber.toLowerCase().includes(q) ||
          (b.patientName?.toLowerCase().includes(q) ?? false) ||
          (b.patientMrn?.toLowerCase().includes(q) ?? false),
      );
    }
    return result;
  }, [beds, statusFilter, searchText]);

  const handleBedClick = (bed: Bed) => {
    setSelectedBed(bed);
    setDrawerOpen(true);
  };

  return (
    <div>
      <PageHeader
        title={t('bedBoard.title')}
        breadcrumbs={[
          { title: t('module') },
          { title: t('bedBoard.title') },
        ]}
      />

      {/* Stats Row */}
      {stats && (
        <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
          <Col xs={8} sm={4}>
            <Card size="small">
              <Statistic
                title={t('bedBoard.stats.total')}
                value={stats.totalBeds}
                prefix={<HomeOutlined />}
                valueStyle={{ fontSize: 20 }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={4}>
            <Card size="small">
              <Statistic
                title={t('bedBoard.stats.available')}
                value={stats.availableBeds}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ fontSize: 20, color: '#16A34A' }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={4}>
            <Card size="small">
              <Statistic
                title={t('bedBoard.stats.occupied')}
                value={stats.occupiedBeds}
                prefix={<UserOutlined />}
                valueStyle={{ fontSize: 20, color: '#DC2626' }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={4}>
            <Card size="small">
              <Statistic
                title={t('bedBoard.stats.cleaning')}
                value={stats.cleaningBeds}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ fontSize: 20, color: '#2563EB' }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={4}>
            <Card size="small">
              <Statistic
                title={t('bedBoard.stats.occupancyRate')}
                value={stats.occupancyRate}
                suffix="%"
                valueStyle={{ fontSize: 20 }}
              />
            </Card>
          </Col>
          <Col xs={8} sm={4}>
            <Card size="small">
              <Statistic
                title={t('bedBoard.stats.criticalNEWS')}
                value={stats.criticalNEWS}
                prefix={<WarningOutlined />}
                valueStyle={{ fontSize: 20, color: stats.criticalNEWS > 0 ? '#DC2626' : '#16A34A' }}
              />
            </Card>
          </Col>
        </Row>
      )}

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap size={12}>
          <Select
            value={selectedWard}
            onChange={setSelectedWard}
            style={{ minWidth: 200, minHeight: 48 }}
            options={mockWards.map((w) => ({ label: w.name, value: w.id }))}
            aria-label={t('bedBoard.selectWard')}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ minWidth: 150, minHeight: 48 }}
            options={[
              { label: tCommon('all'), value: 'all' },
              { label: t('bedBoard.statuses.available'), value: 'available' },
              { label: t('bedBoard.statuses.occupied'), value: 'occupied' },
              { label: t('bedBoard.statuses.reserved'), value: 'reserved' },
              { label: t('bedBoard.statuses.cleaning'), value: 'cleaning' },
              { label: t('bedBoard.statuses.maintenance'), value: 'maintenance' },
            ]}
            aria-label={t('bedBoard.filterByStatus')}
          />
          <Input
            placeholder={t('bedBoard.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ minWidth: 250, minHeight: 48 }}
            allowClear
            aria-label={t('bedBoard.searchPlaceholder')}
          />
          <Badge dot color="#16A34A">
            <Text type="secondary" style={{ fontSize: 12 }}>Live</Text>
          </Badge>
        </Space>
      </Card>

      {/* Bed Board Grid */}
      <BedBoard beds={filteredBeds} onBedClick={handleBedClick} />

      {/* Quick View Drawer */}
      <Drawer
        title={
          selectedBed ? (
            <Space>
              <Text>{t('bedBoard.quickView')} — {selectedBed.bedNumber}</Text>
            </Space>
          ) : null
        }
        placement="right"
        width={420}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {selectedBed && selectedBed.status === 'occupied' && selectedBed.patientName && (
          <div>
            {/* Patient Info */}
            <div style={{ marginBottom: 16 }}>
              <Title level={5} style={{ margin: 0 }}>{selectedBed.patientName}</Title>
              <Text type="secondary">{selectedBed.patientMrn}</Text>
              <div>
                <Text type="secondary">
                  {selectedBed.patientGender === 'male' ? t('bedBoard.male') : t('bedBoard.female')}, {selectedBed.patientAge}{t('bedBoard.age')} | {t('bedBoard.admissionDate')}: {selectedBed.admissionDate ? dayjs(selectedBed.admissionDate).format('DD/MM/YYYY') : ''}
                </Text>
              </div>
              <div>
                <Text type="secondary">{t('bedBoard.attendingDoctor')}: {selectedBed.attendingDoctorName}</Text>
              </div>
              {selectedBed.primaryDiagnosis && (
                <div>
                  <Text type="secondary">{t('bedBoard.diagnosis')}: {selectedBed.primaryDiagnosis} ({selectedBed.primaryDiagnosisIcd})</Text>
                </div>
              )}
            </div>

            {/* Alerts */}
            <Space wrap size={4} style={{ marginBottom: 12 }}>
              {selectedBed.allergies && selectedBed.allergies.length > 0 && (
                <Tag color="red" icon={<AlertOutlined />}>
                  {t('bedBoard.allergy')}: {selectedBed.allergies.join(', ')}
                </Tag>
              )}
              {selectedBed.fallRiskLevel && (
                <FallRiskBadge level={selectedBed.fallRiskLevel} score={selectedBed.fallRiskScore} />
              )}
              {selectedBed.isolationType && (
                <Tag color="purple" icon={<ExperimentOutlined />}>
                  {t(`bedBoard.isolation.${selectedBed.isolationType}`)}
                </Tag>
              )}
            </Space>

            <Divider style={{ margin: '12px 0' }} />

            {/* Latest Vitals */}
            {selectedBed.latestVitals && (
              <div style={{ marginBottom: 16 }}>
                <Text strong>{t('bedBoard.latestVitals')}</Text>
                {selectedBed.latestVitals.measuredAt && (
                  <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                    ({formatDateTime(selectedBed.latestVitals.measuredAt)})
                  </Text>
                )}
                <Row gutter={[8, 8]} style={{ marginTop: 8 }}>
                  {selectedBed.latestVitals.temperature !== undefined && (
                    <Col span={12}>
                      <Card size="small" styles={{ body: { padding: 8 } }}>
                        <Text type="secondary" style={{ fontSize: 11 }}>{t('vitals.temperature')}</Text>
                        <div>
                          <Text strong style={{ fontSize: 18, color: selectedBed.latestVitals.temperature > 37.5 ? '#DC2626' : undefined }}>
                            {selectedBed.latestVitals.temperature}°C
                          </Text>
                        </div>
                      </Card>
                    </Col>
                  )}
                  {selectedBed.latestVitals.heartRate !== undefined && (
                    <Col span={12}>
                      <Card size="small" styles={{ body: { padding: 8 } }}>
                        <Text type="secondary" style={{ fontSize: 11 }}>{t('vitals.heartRate')}</Text>
                        <div>
                          <Text strong style={{ fontSize: 18 }}>{selectedBed.latestVitals.heartRate} bpm</Text>
                        </div>
                      </Card>
                    </Col>
                  )}
                  {selectedBed.latestVitals.systolic !== undefined && (
                    <Col span={12}>
                      <Card size="small" styles={{ body: { padding: 8 } }}>
                        <Text type="secondary" style={{ fontSize: 11 }}>{t('vitals.bloodPressure')}</Text>
                        <div>
                          <Text strong style={{ fontSize: 18 }}>
                            {selectedBed.latestVitals.systolic}/{selectedBed.latestVitals.diastolic}
                          </Text>
                          <Text type="secondary" style={{ fontSize: 12 }}> mmHg</Text>
                        </div>
                      </Card>
                    </Col>
                  )}
                  {selectedBed.latestVitals.spo2 !== undefined && (
                    <Col span={12}>
                      <Card size="small" styles={{ body: { padding: 8 } }}>
                        <Text type="secondary" style={{ fontSize: 11 }}>SpO2</Text>
                        <div>
                          <Text strong style={{ fontSize: 18, color: selectedBed.latestVitals.spo2 < 95 ? '#DC2626' : undefined }}>
                            {selectedBed.latestVitals.spo2}%
                          </Text>
                        </div>
                      </Card>
                    </Col>
                  )}
                </Row>
                {selectedBed.newsScore !== undefined && selectedBed.newsLevel && (
                  <div style={{ marginTop: 8, textAlign: 'center' }}>
                    <Text strong>NEWS: </Text>
                    <Tag
                      color={selectedBed.newsLevel === 'high' ? 'red' : selectedBed.newsLevel === 'low_medium' || selectedBed.newsLevel === 'medium' ? 'gold' : 'green'}
                      style={{ fontWeight: 700, fontSize: 16, padding: '2px 12px' }}
                    >
                      {selectedBed.newsScore}
                    </Tag>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {selectedBed && selectedBed.status !== 'occupied' && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Text type="secondary">{t(`bedBoard.statuses.${selectedBed.status}`)}</Text>
          </div>
        )}
      </Drawer>
    </div>
  );
}
