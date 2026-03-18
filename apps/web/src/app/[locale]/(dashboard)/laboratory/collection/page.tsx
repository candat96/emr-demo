'use client';

import React, { useState, useMemo } from 'react';
import {
  Card, Button, Space, Typography, Tag, Input, Select, Row, Col, Modal, Checkbox, message, Divider, Alert,
} from 'antd';
import {
  SearchOutlined,
  BarcodeOutlined,
  CheckCircleOutlined,
  PrinterOutlined,
  WarningOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { TubeColorBadge } from '@/components/laboratory/TubeColorBadge';
import { getPendingSpecimens, mockLabOrders } from '@/mocks/labOrders';
import { formatDateTime } from '@/lib/utils';
import type { Specimen, LabOrderPriority } from '@/types/laboratory';

const { Text, Title } = Typography;

const priorityColors: Record<LabOrderPriority, string> = {
  stat: 'red',
  urgent: 'orange',
  routine: 'blue',
};

interface CollectionGroup {
  patientId: string;
  patientName: string;
  patientMrn: string;
  department?: string;
  room?: string;
  bed?: string;
  priority: LabOrderPriority;
  specimens: Specimen[];
  orderId: string;
  orderCode: string;
  orderedAt: string;
  doctorName: string;
  requiresFasting: boolean;
}

export default function SpecimenCollectionPage() {
  const t = useTranslations('laboratory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<LabOrderPriority | 'all'>('all');
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<CollectionGroup | null>(null);
  const [identityChecked, setIdentityChecked] = useState({ name: false, dob: false });
  const [collectedTubes, setCollectedTubes] = useState<Record<string, boolean>>({});
  const [collectionSite, setCollectionSite] = useState('left_arm');

  // Group pending specimens by patient + order
  const collectionGroups = useMemo<CollectionGroup[]>(() => {
    const groups: CollectionGroup[] = [];
    const ordersWithPending = mockLabOrders.filter((o) =>
      o.specimens.some((s) => s.status === 'pending'),
    );

    for (const order of ordersWithPending) {
      const pending = order.specimens.filter((s) => s.status === 'pending');
      if (pending.length === 0) continue;

      const hasFastingTest = order.tests.some((te) =>
        ['GLU', 'LIPID'].includes(te.testCode),
      );

      const firstPending = pending[0]!;
      groups.push({
        patientId: order.patientId,
        patientName: order.patientName,
        patientMrn: order.patientMrn,
        department: firstPending.department,
        room: firstPending.room,
        bed: firstPending.bed,
        priority: order.priority,
        specimens: pending,
        orderId: order.id,
        orderCode: order.orderCode,
        orderedAt: order.orderedAt,
        doctorName: order.orderingDoctorName,
        requiresFasting: hasFastingTest,
      });
    }

    // Sort by priority
    const priorityOrder: Record<LabOrderPriority, number> = { stat: 0, urgent: 1, routine: 2 };
    return groups.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  }, []);

  const filteredGroups = useMemo(() => {
    let result = [...collectionGroups];
    if (priorityFilter !== 'all') {
      result = result.filter((g) => g.priority === priorityFilter);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (g) =>
          g.patientName.toLowerCase().includes(q) ||
          g.patientMrn.toLowerCase().includes(q) ||
          g.orderCode.toLowerCase().includes(q),
      );
    }
    return result;
  }, [collectionGroups, priorityFilter, searchText]);

  const openConfirmModal = (group: CollectionGroup) => {
    setSelectedGroup(group);
    setIdentityChecked({ name: false, dob: false });
    const tubes: Record<string, boolean> = {};
    group.specimens.forEach((sp) => { tubes[sp.id] = false; });
    setCollectedTubes(tubes);
    setConfirmModalOpen(true);
  };

  const canConfirmCollection =
    identityChecked.name &&
    identityChecked.dob &&
    Object.values(collectedTubes).some((v) => v);

  const handleConfirmCollection = () => {
    message.success(t('collection.collectionSuccess'));
    setConfirmModalOpen(false);
    setSelectedGroup(null);
  };

  return (
    <div>
      <PageHeader
        title={t('collection.title')}
        breadcrumbs={[
          { title: tMenu('laboratory'), href: '/laboratory' },
          { title: t('collection.title') },
        ]}
      />

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input
            placeholder={t('collection.searchPlaceholder')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 280 }}
            allowClear
          />
          <Button icon={<BarcodeOutlined />}>{t('collection.scanBarcode')}</Button>
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: tCommon('all') },
              { value: 'stat', label: t('priority.stat') },
              { value: 'urgent', label: t('priority.urgent') },
              { value: 'routine', label: t('priority.routine') },
            ]}
          />
        </Space>
      </Card>

      {/* Collection Cards */}
      <Row gutter={[16, 16]}>
        {filteredGroups.map((group) => (
          <Col key={group.orderId} xs={24} md={12} xl={8}>
            <Card
              style={{
                borderLeft: `4px solid ${group.priority === 'stat' ? '#DC2626' : group.priority === 'urgent' ? '#EA580C' : '#2563EB'}`,
                background: group.priority === 'stat' ? '#FEF2F2' : group.priority === 'urgent' ? '#FFF7ED' : undefined,
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <Tag color={priorityColors[group.priority]} style={{ fontWeight: 700 }}>
                  {t(`priority.${group.priority}`)}
                </Tag>
                <Text code>{group.orderCode}</Text>
              </div>

              {/* Patient Info */}
              <Title level={5} style={{ margin: '0 0 4px 0' }}>{group.patientName}</Title>
              <Text type="secondary">{group.patientMrn}</Text>
              {(group.department || group.room) && (
                <div style={{ marginTop: 4 }}>
                  <Text type="secondary">
                    <EnvironmentOutlined style={{ marginRight: 4 }} />
                    {[group.department, group.room, group.bed].filter(Boolean).join(' | ')}
                  </Text>
                </div>
              )}

              <Divider style={{ margin: '8px 0' }} />

              {/* Fasting Warning */}
              {group.requiresFasting && (
                <Alert
                  type="warning"
                  showIcon
                  icon={<WarningOutlined />}
                  message={t('collection.fastingRequired')}
                  style={{ marginBottom: 8, padding: '4px 12px' }}
                />
              )}

              {/* Tubes */}
              <Text strong style={{ display: 'block', marginBottom: 4 }}>{t('collection.tubesNeeded')}:</Text>
              {group.specimens.map((sp) => (
                <div key={sp.id} style={{ marginBottom: 6 }}>
                  <Space>
                    <TubeColorBadge tubeType={sp.tubeType} count={sp.tubeCount} />
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {sp.testNames.join(', ')}
                    </Text>
                  </Space>
                </div>
              ))}

              <Divider style={{ margin: '8px 0' }} />

              <Text type="secondary" style={{ fontSize: 12 }}>
                {t('collection.orderedBy')}: {group.doctorName} | {formatDateTime(group.orderedAt)}
              </Text>

              {/* Actions */}
              <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                <Button icon={<PrinterOutlined />} size="small">
                  {t('collection.printBarcode')}
                </Button>
                <Button
                  type="primary"
                  icon={<CheckCircleOutlined />}
                  size="middle"
                  style={{ flex: 1, height: 44, fontWeight: 600 }}
                  onClick={() => openConfirmModal(group)}
                >
                  {t('collection.collectSpecimen')}
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredGroups.length === 0 && (
        <Card>
          <Text type="secondary">{t('collection.noSpecimens')}</Text>
        </Card>
      )}

      {/* Collection Confirm Modal */}
      <Modal
        open={confirmModalOpen}
        onCancel={() => setConfirmModalOpen(false)}
        title={t('collection.confirmTitle')}
        width={560}
        footer={
          <Space style={{ width: '100%', justifyContent: 'space-between' }}>
            <Button type="link" danger>{t('collection.collectionFailed')}</Button>
            <Space>
              <Button onClick={() => setConfirmModalOpen(false)}>{tCommon('cancel')}</Button>
              <Button
                type="primary"
                size="large"
                disabled={!canConfirmCollection}
                onClick={handleConfirmCollection}
                style={{ minWidth: 200, height: 48 }}
                icon={<CheckCircleOutlined />}
              >
                {t('collection.confirmCollection')}
              </Button>
            </Space>
          </Space>
        }
      >
        {selectedGroup && (
          <>
            {/* Patient Identity */}
            <Card size="small" style={{ marginBottom: 12 }}>
              <Title level={5} style={{ margin: 0 }}>{selectedGroup.patientName}</Title>
              <Text type="secondary">{selectedGroup.patientMrn}</Text>
            </Card>

            {/* Identity Checklist */}
            <Card size="small" title={t('collection.identityChecklist')} style={{ marginBottom: 12 }}>
              <Space direction="vertical">
                <Checkbox
                  checked={identityChecked.name}
                  onChange={(e) => setIdentityChecked((prev) => ({ ...prev, name: e.target.checked }))}
                >
                  {t('collection.confirmName')}
                </Checkbox>
                <Checkbox
                  checked={identityChecked.dob}
                  onChange={(e) => setIdentityChecked((prev) => ({ ...prev, dob: e.target.checked }))}
                >
                  {t('collection.confirmDOB')}
                </Checkbox>
              </Space>
            </Card>

            {/* Tubes */}
            <Card size="small" title={t('collection.tubesNeeded')} style={{ marginBottom: 12 }}>
              {selectedGroup.specimens.map((sp) => (
                <div key={sp.id} style={{ marginBottom: 8, padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Space>
                      <TubeColorBadge tubeType={sp.tubeType} count={sp.tubeCount} />
                      <Text style={{ fontSize: 13 }}>{sp.testNames.join(', ')}</Text>
                    </Space>
                    <Checkbox
                      checked={collectedTubes[sp.id] ?? false}
                      onChange={(e) => setCollectedTubes((prev) => ({ ...prev, [sp.id]: e.target.checked }))}
                    >
                      {t('collection.collected')}
                    </Checkbox>
                  </Space>
                  <Text code style={{ fontSize: 11, marginTop: 2, display: 'block' }}>
                    {sp.barcode}
                  </Text>
                </div>
              ))}
            </Card>

            {/* Collection Site */}
            <Space style={{ marginBottom: 12 }}>
              <Text>{t('collection.collectionSite')}:</Text>
              <Select
                value={collectionSite}
                onChange={setCollectionSite}
                style={{ width: 200 }}
                options={[
                  { value: 'left_arm', label: t('collection.sites.leftArm') },
                  { value: 'right_arm', label: t('collection.sites.rightArm') },
                  { value: 'hand', label: t('collection.sites.hand') },
                  { value: 'other', label: t('collection.sites.other') },
                ]}
              />
            </Space>
          </>
        )}
      </Modal>
    </div>
  );
}
