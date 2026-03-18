'use client';

import React, { useState, useMemo } from 'react';
import {
  Table, Card, Button, Space, Typography, Tag, Modal, Input, message, Tooltip, Badge,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  WarningOutlined,
  ExclamationCircleFilled,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { LabOrderStatusTag } from '@/components/laboratory/LabStatusTag';
import { ResultEntryGrid } from '@/components/laboratory/ResultEntryGrid';
import { mockLabOrders } from '@/mocks/labOrders';
import { formatDateTime } from '@/lib/utils';
import type { LabOrder } from '@/types/laboratory';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

export default function LabVerifyPage() {
  const router = useRouter();
  const t = useTranslations('laboratory');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [selectedOrder, setSelectedOrder] = useState<LabOrder | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectModalOpen, setRejectModalOpen] = useState(false);

  const pendingVerification = useMemo(() =>
    mockLabOrders.filter((o) => o.status === 'resulted' || o.status === 'verified'),
    [],
  );

  const hasCriticalValues = (order: LabOrder): boolean =>
    order.tests.some((te) => te.results?.some((r) => r.isCritical));

  const hasAbnormalValues = (order: LabOrder): boolean =>
    order.tests.some((te) => te.results?.some((r) => r.interpretation && r.interpretation !== 'N'));

  const handleApprove = (order: LabOrder) => {
    message.success(t('verify.approvedSuccess', { code: order.orderCode }));
  };

  const handleReject = () => {
    if (!selectedOrder) return;
    message.warning(t('verify.rejectedSuccess', { code: selectedOrder.orderCode }));
    setRejectModalOpen(false);
    setRejectReason('');
    setSelectedOrder(null);
  };

  const handleBatchApprove = () => {
    const normalOrders = pendingVerification.filter((o) => !hasAbnormalValues(o));
    message.success(t('verify.batchApproved', { count: normalOrders.length.toString() }));
  };

  const columns: ColumnsType<LabOrder> = [
    {
      title: t('verify.priority'),
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: string) => {
        const colors: Record<string, string> = { stat: 'red', urgent: 'orange', routine: 'blue' };
        return <Tag color={colors[priority]}>{t(`priority.${priority}`)}</Tag>;
      },
    },
    {
      title: t('verify.orderCode'),
      dataIndex: 'orderCode',
      key: 'orderCode',
      width: 150,
      render: (code: string, record) => (
        <Space>
          {hasCriticalValues(record) && <WarningOutlined style={{ color: '#DC2626' }} />}
          <Text strong code>{code}</Text>
        </Space>
      ),
    },
    {
      title: t('verify.patient'),
      key: 'patient',
      width: 180,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text strong>{record.patientName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.patientMrn}</Text>
        </Space>
      ),
    },
    {
      title: t('verify.tests'),
      key: 'tests',
      width: 200,
      render: (_, record) => record.tests.map((te) => (
        <div key={te.testId}>
          <Text style={{ fontSize: 13 }}>{te.testName}</Text>
          {te.results?.some((r) => r.interpretation !== 'N' && r.interpretation !== null) && (
            <Tag color="orange" style={{ marginLeft: 4, fontSize: 10 }}>{t('verify.abnormal')}</Tag>
          )}
        </div>
      )),
    },
    {
      title: t('verify.status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => <LabOrderStatusTag status={status as LabOrder['status']} />,
    },
    {
      title: t('verify.resultedAt'),
      dataIndex: 'resultedAt',
      key: 'resultedAt',
      width: 140,
      render: (date?: string) => date ? <Text type="secondary">{formatDateTime(date)}</Text> : '-',
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 200,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Tooltip title={t('verify.viewDetail')}>
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => { setSelectedOrder(record); setDetailOpen(true); }}
            />
          </Tooltip>
          <Button
            size="small"
            type="primary"
            icon={<CheckCircleOutlined />}
            style={{ backgroundColor: '#16A34A', borderColor: '#16A34A' }}
            onClick={() => handleApprove(record)}
          >
            {t('verify.approve')}
          </Button>
          <Button
            size="small"
            danger
            icon={<CloseCircleOutlined />}
            onClick={() => { setSelectedOrder(record); setRejectModalOpen(true); }}
          >
            {t('verify.reject')}
          </Button>
        </Space>
      ),
    },
  ];

  const normalCount = pendingVerification.filter((o) => !hasAbnormalValues(o)).length;

  return (
    <div>
      <PageHeader
        title={t('verify.title')}
        breadcrumbs={[
          { title: tMenu('laboratory'), href: '/laboratory' },
          { title: t('verify.title') },
        ]}
        extra={
          normalCount > 0 ? (
            <Button
              type="primary"
              icon={<CheckCircleOutlined />}
              onClick={handleBatchApprove}
            >
              {t('verify.batchApproveNormal', { count: normalCount.toString() })}
            </Button>
          ) : undefined
        }
      />

      <Card>
        <Table
          dataSource={pendingVerification}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 20 }}
          scroll={{ x: 1200 }}
          size="middle"
          rowClassName={(record) => {
            if (hasCriticalValues(record)) return 'lab-row-critical';
            if (hasAbnormalValues(record)) return 'lab-row-abnormal';
            return '';
          }}
        />
      </Card>

      {/* Detail Modal */}
      <Modal
        open={detailOpen}
        onCancel={() => setDetailOpen(false)}
        width={900}
        title={selectedOrder ? `${t('verify.detailTitle')} - ${selectedOrder.orderCode}` : ''}
        footer={
          selectedOrder && (
            <Space>
              <Button onClick={() => setDetailOpen(false)}>{tCommon('close')}</Button>
              <Button danger icon={<CloseCircleOutlined />}
                onClick={() => { setDetailOpen(false); setRejectModalOpen(true); }}>
                {t('verify.reject')}
              </Button>
              <Button type="primary" icon={<CheckCircleOutlined />}
                style={{ backgroundColor: '#16A34A', borderColor: '#16A34A' }}
                onClick={() => { handleApprove(selectedOrder); setDetailOpen(false); }}>
                {t('verify.approve')}
              </Button>
            </Space>
          )
        }
      >
        {selectedOrder && (
          <>
            <Space direction="vertical" size={4} style={{ marginBottom: 16 }}>
              <Text><Text strong>{t('verify.patient')}:</Text> {selectedOrder.patientName} ({selectedOrder.patientMrn})</Text>
              <Text><Text strong>{t('verify.doctor')}:</Text> {selectedOrder.orderingDoctorName}</Text>
              <Text><Text strong>{t('verify.diagnosis')}:</Text> {selectedOrder.icdCodes.join(', ')}</Text>
            </Space>

            {selectedOrder.tests.map((testGroup) => (
              <div key={testGroup.testId} style={{ marginBottom: 16 }}>
                <Text strong style={{ fontSize: 15 }}>{testGroup.testName}</Text>
                {testGroup.results && testGroup.results.length > 0 && (
                  <ResultEntryGrid results={testGroup.results} />
                )}
              </div>
            ))}
          </>
        )}
      </Modal>

      {/* Reject Modal */}
      <Modal
        open={rejectModalOpen}
        onCancel={() => { setRejectModalOpen(false); setRejectReason(''); }}
        title={
          <Space>
            <ExclamationCircleFilled style={{ color: '#DC2626' }} />
            {t('verify.rejectTitle')}
          </Space>
        }
        onOk={handleReject}
        okText={t('verify.confirmReject')}
        okButtonProps={{ danger: true, disabled: rejectReason.length < 5 }}
        cancelText={tCommon('cancel')}
      >
        <Paragraph>{t('verify.rejectDescription')}</Paragraph>
        <TextArea
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
          placeholder={t('verify.rejectReasonPlaceholder')}
          rows={3}
        />
      </Modal>

      <style jsx global>{`
        .lab-row-critical { background-color: #FEF2F2 !important; }
        .lab-row-abnormal { background-color: #FFF7ED !important; }
      `}</style>
    </div>
  );
}
