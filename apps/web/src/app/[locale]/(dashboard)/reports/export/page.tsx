'use client';

import React, { useState } from 'react';
import {
  Row,
  Col,
  Card,
  Typography,
  Tag,
  Button,
  Space,
  Select,
  Switch,
  message,
  Badge,
} from 'antd';
import {
  FilePdfOutlined,
  FileExcelOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  PauseCircleOutlined,
  DownloadOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '@/components/common/PageHeader';
import { ReportTable, DateRangeSelector } from '@/components/reports';
import { availableReports, scheduledReports } from '@/mocks/reportData';
import type {
  AvailableReport,
  ScheduledReport,
  ExportFormat,
} from '@/types/reports';

const { Title, Text } = Typography;

const formatIconMap: Record<ExportFormat, React.ReactNode> = {
  pdf: <FilePdfOutlined style={{ color: '#ff4d4f' }} />,
  excel: <FileExcelOutlined style={{ color: '#52c41a' }} />,
  csv: <FileTextOutlined style={{ color: '#1677ff' }} />,
};

const categoryColorMap: Record<string, string> = {
  byt: 'red',
  internal: 'blue',
  bhxh: 'green',
};

export default function ExportReportPage() {
  const t = useTranslations('reports');
  const [selectedReport, setSelectedReport] = useState<AvailableReport | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('pdf');

  const reportColumns: ColumnsType<AvailableReport & { key: string }> = [
    {
      title: t('export.reportName'),
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record) => (
        <div>
          <Text strong>{name}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.description}
          </Text>
        </div>
      ),
    },
    {
      title: t('export.category'),
      dataIndex: 'category',
      key: 'category',
      width: 120,
      filters: [
        { text: t('export.categoryBYT'), value: 'byt' },
        { text: t('export.categoryInternal'), value: 'internal' },
        { text: t('export.categoryBHXH'), value: 'bhxh' },
      ],
      onFilter: (value, record) => record.category === value,
      render: (category: string) => {
        const labelMap: Record<string, string> = {
          byt: t('export.categoryBYT'),
          internal: t('export.categoryInternal'),
          bhxh: t('export.categoryBHXH'),
        };
        return <Tag color={categoryColorMap[category]}>{labelMap[category]}</Tag>;
      },
    },
    {
      title: t('export.formats'),
      dataIndex: 'formats',
      key: 'formats',
      width: 120,
      render: (formats: ExportFormat[]) => (
        <Space>
          {formats.map((fmt) => (
            <span key={fmt}>{formatIconMap[fmt]}</span>
          ))}
        </Space>
      ),
    },
    {
      title: t('export.actions'),
      key: 'actions',
      width: 200,
      render: (_: unknown, record: AvailableReport) => (
        <Space>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedReport(record);
              setSelectedFormat(record.formats[0] ?? 'pdf');
            }}
          >
            {t('export.preview')}
          </Button>
          <Button
            size="small"
            type="primary"
            icon={<DownloadOutlined />}
            onClick={() => message.success(t('export.success'))}
          >
            {t('export.download')}
          </Button>
        </Space>
      ),
    },
  ];

  const scheduleColumns: ColumnsType<ScheduledReport & { key: string }> = [
    {
      title: t('export.scheduleName'),
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: t('export.frequency'),
      dataIndex: 'frequency',
      key: 'frequency',
      width: 120,
      render: (freq: string) => {
        const freqLabelMap: Record<string, string> = {
          daily: t('export.daily'),
          weekly: t('export.weekly'),
          monthly: t('export.monthly'),
          quarterly: t('export.quarterly'),
        };
        return <Tag>{freqLabelMap[freq]}</Tag>;
      },
    },
    {
      title: t('export.format'),
      dataIndex: 'format',
      key: 'format',
      width: 80,
      render: (fmt: ExportFormat) => formatIconMap[fmt],
    },
    {
      title: t('export.recipients'),
      dataIndex: 'recipients',
      key: 'recipients',
      render: (recipients: string[]) => (
        <span style={{ fontSize: 12 }}>{recipients.join(', ')}</span>
      ),
    },
    {
      title: t('export.nextRun'),
      dataIndex: 'nextRunAt',
      key: 'nextRunAt',
      width: 160,
      render: (v: string) => {
        const d = new Date(v);
        return (
          <Space>
            <ClockCircleOutlined />
            {d.toLocaleDateString('vi-VN')} {d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
          </Space>
        );
      },
    },
    {
      title: t('export.status'),
      dataIndex: 'isActive',
      key: 'isActive',
      width: 120,
      render: (isActive: boolean) =>
        isActive ? (
          <Badge status="success" text={t('export.active')} />
        ) : (
          <Badge status="default" text={t('export.inactive')} />
        ),
    },
    {
      title: t('export.toggle'),
      key: 'toggle',
      width: 80,
      render: (_: unknown, record: ScheduledReport) => (
        <Switch
          checked={record.isActive}
          size="small"
          onChange={() => message.info(t('export.toggleMessage'))}
        />
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('export.title')}
        breadcrumbs={[
          { title: t('title'), href: '/reports' },
          { title: t('export.title') },
        ]}
      />

      {/* Available reports */}
      <Card
        title={<Title level={5} style={{ margin: 0 }}>{t('export.availableReports')}</Title>}
        style={{ marginBottom: 16 }}
      >
        <ReportTable
          columns={reportColumns}
          dataSource={availableReports.map((r) => ({ ...r, key: r.id }))}
          showExport={false}
          pagination
        />
      </Card>

      {/* Selected report preview area */}
      {selectedReport && (
        <Card
          title={
            <Title level={5} style={{ margin: 0 }}>
              {t('export.previewTitle')}: {selectedReport.name}
            </Title>
          }
          style={{ marginBottom: 16 }}
          extra={
            <Space>
              <Select
                value={selectedFormat}
                onChange={(v) => setSelectedFormat(v)}
                options={selectedReport.formats.map((f) => ({
                  value: f,
                  label: f.toUpperCase(),
                }))}
                style={{ width: 100 }}
              />
              <DateRangeSelector />
              <Button
                type="primary"
                icon={<DownloadOutlined />}
                onClick={() => message.success(t('export.success'))}
              >
                {t('export.download')}
              </Button>
            </Space>
          }
        >
          <div
            style={{
              border: '2px dashed #d9d9d9',
              borderRadius: 8,
              padding: 48,
              textAlign: 'center',
              color: '#8c8c8c',
              minHeight: 200,
            }}
          >
            <FilePdfOutlined style={{ fontSize: 48, marginBottom: 16 }} />
            <br />
            <Text type="secondary">{t('export.previewPlaceholder')}</Text>
          </div>
        </Card>
      )}

      {/* Scheduled reports */}
      <Card
        title={<Title level={5} style={{ margin: 0 }}>{t('export.scheduledReports')}</Title>}
      >
        <ReportTable
          columns={scheduleColumns}
          dataSource={scheduledReports.map((r) => ({ ...r, key: r.id }))}
          showExport={false}
        />
      </Card>
    </div>
  );
}
