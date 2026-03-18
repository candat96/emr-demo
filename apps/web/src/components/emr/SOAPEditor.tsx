'use client';

import React, { useState } from 'react';
import { Tabs, Input, Form, Badge, Typography, Space, Divider, Radio, Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { SOAPNote, ReviewOfSystemsItem } from '@/types/emr';

const { TextArea } = Input;

// SOAP Color tokens
const SOAP_COLORS = {
  S: { primary: '#1677ff', bg: '#eff6ff', border: '#bfdbfe' },
  O: { primary: '#52c41a', bg: '#f0fdf4', border: '#bbf7d0' },
  A: { primary: '#722ed1', bg: '#f5f3ff', border: '#c4b5fd' },
  P: { primary: '#fa8c16', bg: '#fff7ed', border: '#fed7aa' },
};

interface SOAPEditorProps {
  soapNote?: SOAPNote;
  onSubjectiveChange?: (field: string, value: string) => void;
  onObjectiveChange?: (field: string, value: string) => void;
  onAssessmentChange?: (field: string, value: string) => void;
  onPlanChange?: (field: string, value: string) => void;
  readOnly?: boolean;
}

function SectionHeader({ letter, label, color }: { letter: string; label: string; color: string }) {
  return (
    <Space>
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: color,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: 14,
        }}
      >
        {letter}
      </div>
      <Typography.Title level={5} style={{ margin: 0, color }}>
        {label}
      </Typography.Title>
    </Space>
  );
}

// ROS items component
const DEFAULT_ROS_SYSTEMS = [
  'general', 'eyes', 'entSystem', 'cardiovascular', 'respiratory',
  'gi', 'genitourinary', 'musculoskeletal', 'neurological',
  'psychiatric', 'endocrine', 'hematologic', 'dermatologic',
];

function ROSSection({ items, readOnly }: { items?: ReviewOfSystemsItem[]; readOnly?: boolean }) {
  const tRos = useTranslations('emr.ros');
  const tSoap = useTranslations('emr.soap');
  const [rosItems, setRosItems] = useState<Record<string, { status: 'negative' | 'positive'; details: string }>>(
    () => {
      const initial: Record<string, { status: 'negative' | 'positive'; details: string }> = {};
      if (items) {
        items.forEach((item) => {
          initial[item.system] = { status: item.status, details: item.details || '' };
        });
      }
      DEFAULT_ROS_SYSTEMS.forEach((sys) => {
        if (!initial[sys]) {
          initial[sys] = { status: 'negative', details: '' };
        }
      });
      return initial;
    }
  );

  return (
    <div style={{ marginTop: 12 }}>
      <Typography.Text strong>{tSoap('ros')}</Typography.Text>
      <div style={{ marginTop: 8 }}>
        {DEFAULT_ROS_SYSTEMS.map((sys) => {
          const item = rosItems[sys] || { status: 'negative', details: '' };
          return (
            <div
              key={sys}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 0',
                borderBottom: '1px solid #f5f5f5',
              }}
            >
              <Typography.Text style={{ width: 120, fontSize: 12 }}>
                {tRos(sys as Parameters<typeof tRos>[0])}:
              </Typography.Text>
              <Radio.Group
                size="small"
                value={item.status}
                disabled={readOnly}
                onChange={(e) => {
                  setRosItems((prev) => ({
                    ...prev,
                    [sys]: { ...prev[sys]!, status: e.target.value as 'negative' | 'positive' },
                  }));
                }}
              >
                <Radio value="negative">
                  <Typography.Text style={{ fontSize: 12 }}>{tSoap('rosNegative')}</Typography.Text>
                </Radio>
                <Radio value="positive">
                  <Typography.Text style={{ fontSize: 12 }}>{tSoap('rosPositive')}</Typography.Text>
                </Radio>
              </Radio.Group>
              {item.status === 'positive' && (
                <Input
                  size="small"
                  value={item.details}
                  disabled={readOnly}
                  onChange={(e) => {
                    setRosItems((prev) => ({
                      ...prev,
                      [sys]: { ...prev[sys]!, details: e.target.value },
                    }));
                  }}
                  style={{ flex: 1, fontSize: 12 }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SOAPEditor({ soapNote, readOnly = false }: SOAPEditorProps) {
  const t = useTranslations('emr.soap');

  const hasContent = (section: string): boolean => {
    if (!soapNote) return false;
    switch (section) {
      case 'S': return !!(soapNote.subjective.chiefComplaint || soapNote.subjective.historyOfPresentIllness);
      case 'O': return !!(soapNote.objective.physicalExamination);
      case 'A': return !!(soapNote.assessment.clinicalAssessment || soapNote.assessment.diagnoses.length > 0);
      case 'P': return !!(soapNote.plan.treatmentPlan);
      default: return false;
    }
  };

  const tabItems = [
    {
      key: 'S',
      label: (
        <span style={{ color: SOAP_COLORS.S.primary, fontWeight: 600 }}>
          <Badge dot={hasContent('S')} color={hasContent('S') ? 'green' : 'default'} offset={[6, 0]}>
            {t('subjectiveShort')}
          </Badge>
        </span>
      ),
      children: (
        <div style={{ background: SOAP_COLORS.S.bg, padding: 16, borderRadius: 6, border: `1px solid ${SOAP_COLORS.S.border}` }}>
          <SectionHeader letter="S" label={t('subjective')} color={SOAP_COLORS.S.primary} />
          <Divider style={{ margin: '12px 0' }} />
          <Form layout="vertical" size="middle">
            <Form.Item label={<Typography.Text strong>{t('chiefComplaint')}</Typography.Text>}>
              <TextArea
                rows={2}
                placeholder={t('chiefComplaintPlaceholder')}
                defaultValue={soapNote?.subjective.chiefComplaint}
                disabled={readOnly}
              />
            </Form.Item>
            <Form.Item label={<Typography.Text strong>{t('hpi')}</Typography.Text>}>
              <TextArea
                rows={6}
                placeholder={t('hpiPlaceholder')}
                defaultValue={soapNote?.subjective.historyOfPresentIllness}
                disabled={readOnly}
              />
            </Form.Item>
            <ROSSection items={soapNote?.subjective.reviewOfSystems?.items} readOnly={readOnly} />
          </Form>
        </div>
      ),
    },
    {
      key: 'O',
      label: (
        <span style={{ color: SOAP_COLORS.O.primary, fontWeight: 600 }}>
          <Badge dot={hasContent('O')} color={hasContent('O') ? 'green' : 'default'} offset={[6, 0]}>
            {t('objectiveShort')}
          </Badge>
        </span>
      ),
      children: (
        <div style={{ background: SOAP_COLORS.O.bg, padding: 16, borderRadius: 6, border: `1px solid ${SOAP_COLORS.O.border}` }}>
          <SectionHeader letter="O" label={t('objective')} color={SOAP_COLORS.O.primary} />
          <Divider style={{ margin: '12px 0' }} />
          <Form layout="vertical" size="middle">
            <Form.Item label={<Typography.Text strong>{t('physicalExam')}</Typography.Text>}>
              <TextArea
                rows={10}
                placeholder={t('physicalExamPlaceholder')}
                defaultValue={soapNote?.objective.physicalExamination}
                disabled={readOnly}
                style={{ fontFamily: 'monospace', fontSize: 13 }}
              />
            </Form.Item>
            {soapNote?.objective.labResults && (
              <Form.Item label={<Typography.Text strong>{t('labOrders')}</Typography.Text>}>
                <TextArea rows={3} defaultValue={soapNote.objective.labResults} disabled={readOnly} />
              </Form.Item>
            )}
          </Form>
        </div>
      ),
    },
    {
      key: 'A',
      label: (
        <span style={{ color: SOAP_COLORS.A.primary, fontWeight: 600 }}>
          <Badge dot={hasContent('A')} color={hasContent('A') ? 'green' : 'default'} offset={[6, 0]}>
            {t('assessmentShort')}
          </Badge>
        </span>
      ),
      children: (
        <div style={{ background: SOAP_COLORS.A.bg, padding: 16, borderRadius: 6, border: `1px solid ${SOAP_COLORS.A.border}` }}>
          <SectionHeader letter="A" label={t('assessment')} color={SOAP_COLORS.A.primary} />
          <Divider style={{ margin: '12px 0' }} />
          <Form layout="vertical" size="middle">
            <Form.Item label={<Typography.Text strong>{t('clinicalAssessment')}</Typography.Text>}>
              <TextArea
                rows={4}
                placeholder={t('clinicalAssessmentPlaceholder')}
                defaultValue={soapNote?.assessment.clinicalAssessment}
                disabled={readOnly}
              />
            </Form.Item>
            {/* Inline diagnosis display */}
            {soapNote?.assessment.diagnoses && soapNote.assessment.diagnoses.length > 0 && (
              <div>
                <Typography.Text strong style={{ display: 'block', marginBottom: 8 }}>
                  {t('clinicalAssessment')}
                </Typography.Text>
                {soapNote.assessment.diagnoses.map((dx) => (
                  <Tag
                    key={dx.id}
                    color={dx.type === 'primary' ? 'red' : 'blue'}
                    style={{ marginBottom: 4, fontSize: 12 }}
                  >
                    <strong>{dx.icdCode}</strong> — {dx.nameVi}
                    {dx.type === 'primary' && ' (*)'}
                  </Tag>
                ))}
              </div>
            )}
          </Form>
        </div>
      ),
    },
    {
      key: 'P',
      label: (
        <span style={{ color: SOAP_COLORS.P.primary, fontWeight: 600 }}>
          <Badge dot={hasContent('P')} color={hasContent('P') ? 'green' : 'default'} offset={[6, 0]}>
            {t('planShort')}
          </Badge>
        </span>
      ),
      children: (
        <div style={{ background: SOAP_COLORS.P.bg, padding: 16, borderRadius: 6, border: `1px solid ${SOAP_COLORS.P.border}` }}>
          <SectionHeader letter="P" label={t('plan')} color={SOAP_COLORS.P.primary} />
          <Divider style={{ margin: '12px 0' }} />
          <Form layout="vertical" size="middle">
            <Form.Item label={<Typography.Text strong>{t('treatmentPlan')}</Typography.Text>}>
              <TextArea
                rows={4}
                placeholder={t('treatmentPlanPlaceholder')}
                defaultValue={soapNote?.plan.treatmentPlan}
                disabled={readOnly}
              />
            </Form.Item>
            {soapNote?.plan.medications && (
              <Form.Item label={<Typography.Text strong>{t('medications')}</Typography.Text>}>
                <TextArea rows={3} defaultValue={soapNote.plan.medications} disabled={readOnly} style={{ fontFamily: 'monospace', fontSize: 12 }} />
              </Form.Item>
            )}
            {soapNote?.plan.labOrders && (
              <Form.Item label={<Typography.Text strong>{t('labOrders')}</Typography.Text>}>
                <TextArea rows={2} defaultValue={soapNote.plan.labOrders} disabled={readOnly} />
              </Form.Item>
            )}
            {soapNote?.plan.followUp && (
              <Form.Item label={<Typography.Text strong>{t('followUp')}</Typography.Text>}>
                <Input defaultValue={soapNote.plan.followUp} disabled={readOnly} />
              </Form.Item>
            )}
            {soapNote?.plan.patientInstructions && (
              <Form.Item label={<Typography.Text strong>{t('patientInstructions')}</Typography.Text>}>
                <TextArea rows={3} defaultValue={soapNote.plan.patientInstructions} disabled={readOnly} />
              </Form.Item>
            )}
          </Form>
        </div>
      ),
    },
  ];

  // "ALL" tab renders all 4 SOAP sections — must be added after tabItems is initialized
  tabItems.push({
    key: 'ALL',
    label: <span style={{ fontWeight: 600 }}>{t('allSections')}</span>,
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {tabItems
          .filter((item) => ['S', 'O', 'A', 'P'].includes(item.key))
          .map((item) => (
            <div key={item.key}>{item.children}</div>
          ))}
      </div>
    ),
  });

  return (
    <Tabs
      defaultActiveKey="S"
      items={tabItems}
      style={{ flex: 1 }}
      tabBarStyle={{ marginBottom: 0, paddingLeft: 16 }}
    />
  );
}
