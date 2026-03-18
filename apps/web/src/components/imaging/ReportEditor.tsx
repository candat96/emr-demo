'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Select, Button, Space, Typography, Divider, Switch, Alert } from 'antd';
import { SaveOutlined, SendOutlined, FileTextOutlined, WarningOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { RadiologyReport, ReportTemplate, CriticalFindingType } from '@/types/imaging';
import { CRITICAL_FINDING_TYPES } from '@/types/imaging';
import { mockReportTemplates } from '@/mocks/imagingOrders';

const { TextArea } = Input;
const { Title, Text } = Typography;

interface ReportEditorProps {
  report?: RadiologyReport;
  modality: string;
  onSaveDraft?: () => void;
  onSubmitPreliminary?: () => void;
  onSignAndComplete?: () => void;
}

export function ReportEditor({ report, modality, onSaveDraft, onSubmitPreliminary, onSignAndComplete }: ReportEditorProps) {
  const t = useTranslations('imaging');
  const [form] = Form.useForm();
  const [isCritical, setIsCritical] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | undefined>(undefined);

  const filteredTemplates = mockReportTemplates.filter((tmpl) => tmpl.modality === modality);

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    const tmpl = mockReportTemplates.find((t) => t.id === templateId);
    if (tmpl) {
      form.setFieldsValue({
        findings: tmpl.findingsTemplate,
        impression: tmpl.impressionTemplate,
      });
    }
  };

  const criticalFindingOptions = Object.entries(CRITICAL_FINDING_TYPES).map(([key, val]) => ({
    value: key,
    label: val.labelVi,
  }));

  return (
    <Card
      title={
        <Space>
          <FileTextOutlined />
          <span>{t('report.title')}</span>
        </Space>
      }
      size="small"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          findings: report?.findings ?? '',
          impression: report?.impression ?? '',
          recommendations: report?.recommendations ?? '',
        }}
      >
        {/* Template selector */}
        <Form.Item label={t('report.template')}>
          <Select
            placeholder={t('report.selectTemplate')}
            value={selectedTemplate}
            onChange={handleTemplateSelect}
            allowClear
            options={filteredTemplates.map((tmpl) => ({
              value: tmpl.id,
              label: tmpl.name,
            }))}
          />
        </Form.Item>

        <Divider style={{ margin: '12px 0' }} />

        {/* Findings */}
        <Form.Item
          name="findings"
          label={<Text strong>{t('report.findings')}</Text>}
          rules={[{ required: true, message: t('report.findingsRequired') }]}
        >
          <TextArea
            rows={6}
            placeholder={t('report.findingsPlaceholder')}
          />
        </Form.Item>

        {/* Impression */}
        <Form.Item
          name="impression"
          label={<Text strong>{t('report.impression')}</Text>}
          rules={[{ required: true, message: t('report.impressionRequired') }]}
        >
          <TextArea
            rows={3}
            placeholder={t('report.impressionPlaceholder')}
          />
        </Form.Item>

        {/* Recommendations */}
        <Form.Item
          name="recommendations"
          label={t('report.recommendations')}
        >
          <TextArea
            rows={2}
            placeholder={t('report.recommendationsPlaceholder')}
          />
        </Form.Item>

        <Divider style={{ margin: '12px 0' }} />

        {/* Critical Finding toggle */}
        <div style={{ marginBottom: 16 }}>
          <Space>
            <Switch
              checked={isCritical}
              onChange={setIsCritical}
              style={{ backgroundColor: isCritical ? '#DC2626' : undefined }}
            />
            <Text strong style={{ color: isCritical ? '#DC2626' : undefined }}>
              {t('report.criticalFindingToggle')}
            </Text>
          </Space>
          {isCritical && (
            <div style={{ marginTop: 8 }}>
              <Alert
                type="warning"
                message={t('report.criticalFindingWarning')}
                showIcon
                icon={<WarningOutlined />}
                style={{ marginBottom: 8 }}
              />
              <Form.Item name="criticalFindingType" label={t('report.criticalFindingType')}>
                <Select
                  placeholder={t('report.selectCriticalType')}
                  options={criticalFindingOptions}
                />
              </Form.Item>
            </div>
          )}
        </div>

        <Divider style={{ margin: '12px 0' }} />

        {/* Actions */}
        <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
          <Button icon={<SaveOutlined />} onClick={onSaveDraft}>
            {t('report.saveDraft')}
          </Button>
          <Button icon={<SendOutlined />} onClick={onSubmitPreliminary}>
            {t('report.submitPreliminary')}
          </Button>
          <Button type="primary" icon={<FileTextOutlined />} onClick={onSignAndComplete} style={{ backgroundColor: '#16A34A' }}>
            {t('report.signAndComplete')}
          </Button>
        </Space>
      </Form>
    </Card>
  );
}
