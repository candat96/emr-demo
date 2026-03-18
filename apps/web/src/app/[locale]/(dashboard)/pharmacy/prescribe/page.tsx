'use client';

import React, { useState, useCallback } from 'react';
import { Card, Row, Col, AutoComplete, Input, Typography, Button, Space, Alert, Divider, message, Modal, Empty } from 'antd';
import { SearchOutlined, UserOutlined, SaveOutlined, SendOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { DrugSearchAutocomplete } from '@/components/pharmacy/DrugSearchAutocomplete';
import { PrescriptionItemForm } from '@/components/pharmacy/PrescriptionItemForm';
import { PrescriptionTable } from '@/components/pharmacy/PrescriptionTable';
import { InteractionAlertList } from '@/components/pharmacy/InteractionAlert';
import { AllergyAlertCard } from '@/components/pharmacy/AllergyAlert';
import { mockPatientsFull } from '@/mocks/patientsFull';
import { checkDrugInteractions, checkDrugAllergy } from '@/mocks/drugs';
import type { Drug, PrescriptionItem, DrugInteraction, DrugAllergyAlert } from '@/types/pharmacy';
import type { Patient } from '@/types/patient';

const { Text, Title } = Typography;

export default function PrescribePage() {
  const router = useRouter();
  const t = useTranslations('pharmacy');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  // State
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [prescriptionItems, setPrescriptionItems] = useState<PrescriptionItem[]>([]);
  const [interactions, setInteractions] = useState<DrugInteraction[]>([]);
  const [allergyAlerts, setAllergyAlerts] = useState<DrugAllergyAlert[]>([]);
  const [notes, setNotes] = useState('');

  // Patient search options
  const patientOptions = patientSearch.length >= 1
    ? mockPatientsFull
      .filter(
        (p) =>
          p.fullName.toLowerCase().includes(patientSearch.toLowerCase()) ||
          p.mrn.toLowerCase().includes(patientSearch.toLowerCase()) ||
          p.phone.includes(patientSearch)
      )
      .slice(0, 8)
      .map((p) => ({
        value: p.id,
        label: (
          <Space>
            <UserOutlined />
            <Text strong>{p.fullName}</Text>
            <Text type="secondary">({p.mrn})</Text>
            <Text type="secondary">{p.phone}</Text>
          </Space>
        ),
        patient: p,
      }))
    : [];

  // Drug selection handler
  const handleDrugSelect = useCallback(
    (drug: Drug) => {
      // Check interactions with existing drugs
      const existingDrugIds = prescriptionItems.map((item) => item.drugId);
      const newInteractions = checkDrugInteractions(drug.id, existingDrugIds);

      // Check allergies
      const patientAllergens = selectedPatient?.allergies
        ?.filter((a) => a.type === 'drug')
        .map((a) => a.substance) ?? [];
      const newAllergyAlerts = checkDrugAllergy(drug.id, patientAllergens);

      if (newInteractions.length > 0) {
        setInteractions((prev) => [...prev, ...newInteractions]);
      }
      if (newAllergyAlerts.length > 0) {
        setAllergyAlerts((prev) => [...prev, ...newAllergyAlerts]);
      }

      // Block if contraindicated or severe allergy
      const hasContraindicated = newInteractions.some((i) => i.severity === 'contraindicated');
      const hasSevereAllergy = newAllergyAlerts.some((a) => a.allergySeverity === 'severe');

      if (hasContraindicated) {
        Modal.error({
          title: t('interaction.title'),
          content: (
            <div>
              {newInteractions
                .filter((i) => i.severity === 'contraindicated')
                .map((i) => (
                  <Alert
                    key={i.id}
                    type="error"
                    message={`${i.drugAName} ↔ ${i.drugBName}`}
                    description={i.description}
                    style={{ marginBottom: 8 }}
                  />
                ))}
              <Text strong type="danger">{t('interaction.blockMessage')}</Text>
            </div>
          ),
          okText: t('interaction.backToEdit'),
          width: 600,
        });
        return;
      }

      if (hasSevereAllergy) {
        Modal.error({
          title: t('allergy.title'),
          content: (
            <div>
              {newAllergyAlerts
                .filter((a) => a.allergySeverity === 'severe')
                .map((a) => (
                  <Alert
                    key={a.id}
                    type="error"
                    message={`${a.drugName} — ${a.allergenName}`}
                    description={a.description}
                    style={{ marginBottom: 8 }}
                  />
                ))}
              <Text strong type="danger">{t('allergy.blockMessage')}</Text>
            </div>
          ),
          okText: t('allergy.backToSelectOther'),
          width: 600,
        });
        return;
      }

      setSelectedDrug(drug);
    },
    [prescriptionItems, selectedPatient, t]
  );

  // Add item to prescription
  const handleAddItem = useCallback((item: PrescriptionItem) => {
    setPrescriptionItems((prev) => [...prev, item]);
    setSelectedDrug(null);
  }, []);

  // Remove item
  const handleRemoveItem = useCallback((itemId: string) => {
    setPrescriptionItems((prev) => prev.filter((i) => i.id !== itemId));
    // Recalculate interactions
    const remaining = prescriptionItems.filter((i) => i.id !== itemId);
    const allDrugIds = remaining.map((i) => i.drugId);
    const newInteractions: DrugInteraction[] = [];
    allDrugIds.forEach((drugId, idx) => {
      const others = allDrugIds.filter((_, i) => i !== idx);
      const found = checkDrugInteractions(drugId, others);
      found.forEach((f) => {
        if (!newInteractions.some((ni) => ni.id === f.id)) {
          newInteractions.push(f);
        }
      });
    });
    setInteractions(newInteractions);
  }, [prescriptionItems]);

  // Submit
  const handleSubmit = () => {
    if (!selectedPatient) {
      message.warning(t('prescribeForm.noPatientSelected'));
      return;
    }
    if (prescriptionItems.length === 0) {
      message.warning(t('prescribeForm.noDrugsAdded'));
      return;
    }

    // Check for major interactions that need reason
    const majorInteractions = interactions.filter((i) => i.severity === 'major');
    if (majorInteractions.length > 0) {
      Modal.confirm({
        title: t('interaction.title'),
        content: (
          <div>
            {majorInteractions.map((i) => (
              <Alert
                key={i.id}
                type="warning"
                message={`${t('interaction.major')}: ${i.drugAName} ↔ ${i.drugBName}`}
                description={i.management}
                style={{ marginBottom: 8 }}
              />
            ))}
            <Text>{t('interaction.majorRequireReason')}</Text>
          </div>
        ),
        okText: t('interaction.continueWithReason'),
        cancelText: t('interaction.backToEdit'),
        width: 600,
        onOk: () => {
          message.success(tCommon('savedSuccessfully'));
          router.push('/pharmacy');
        },
      });
      return;
    }

    Modal.confirm({
      title: t('prescribeForm.confirmSubmit'),
      content: t('prescribeForm.confirmSubmitDesc'),
      okText: t('actions.submitPrescription'),
      cancelText: tCommon('cancel'),
      onOk: () => {
        message.success(tCommon('savedSuccessfully'));
        router.push('/pharmacy');
      },
    });
  };

  return (
    <div>
      <PageHeader
        title={t('prescribe')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('pharmacy'), href: '/pharmacy' },
          { title: t('prescribe') },
        ]}
      />

      <Row gutter={16}>
        {/* Left column — Prescription form */}
        <Col span={16}>
          {/* Patient selection */}
          <Card size="small" title={t('prescribeForm.selectPatient')} style={{ marginBottom: 16 }}>
            {selectedPatient ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                  <UserOutlined style={{ fontSize: 20 }} />
                  <div>
                    <Text strong style={{ fontSize: 16 }}>{selectedPatient.fullName}</Text>
                    <br />
                    <Text type="secondary">
                      {selectedPatient.mrn} | {selectedPatient.genderLabel} |{' '}
                      {selectedPatient.phone}
                    </Text>
                  </div>
                </Space>
                <Space>
                  {selectedPatient.allergies.filter((a) => a.type === 'drug').length > 0 ? (
                    <Alert
                      type="error"
                      message={`${t('allergy.title')}: ${selectedPatient.allergies.filter((a) => a.type === 'drug').map((a) => a.substance).join(', ')}`}
                      banner
                      style={{ padding: '4px 12px' }}
                    />
                  ) : (
                    <Alert type="info" message="NKDA" banner style={{ padding: '4px 12px' }} />
                  )}
                  <Button size="small" onClick={() => { setSelectedPatient(null); setPatientSearch(''); }}>
                    {tCommon('reset')}
                  </Button>
                </Space>
              </div>
            ) : (
              <AutoComplete
                options={patientOptions}
                onSelect={(_value: string, option: { patient?: Patient }) => {
                  if (option.patient) {
                    setSelectedPatient(option.patient);
                    setPatientSearch('');
                  }
                }}
                onSearch={setPatientSearch}
                value={patientSearch}
                style={{ width: '100%' }}
                popupMatchSelectWidth={500}
              >
                <Input
                  prefix={<SearchOutlined />}
                  placeholder={t('prescribeForm.searchPatient')}
                  size="large"
                />
              </AutoComplete>
            )}
          </Card>

          {/* Drug search */}
          <Card size="small" title={t('prescribeForm.drugSearch')} style={{ marginBottom: 16 }}>
            <DrugSearchAutocomplete
              onSelect={handleDrugSelect}
              excludeDrugIds={prescriptionItems.map((i) => i.drugId)}
            />
          </Card>

          {/* Drug form (when a drug is selected) */}
          {selectedDrug && (
            <PrescriptionItemForm
              drug={selectedDrug}
              onAdd={handleAddItem}
              onCancel={() => setSelectedDrug(null)}
            />
          )}

          {/* Current prescription items */}
          <Card
            size="small"
            title={t('detail.drugList')}
            style={{ marginBottom: 16 }}
          >
            {prescriptionItems.length === 0 ? (
              <Empty description={t('prescribeForm.noDrugsAdded')} />
            ) : (
              <PrescriptionTable
                items={prescriptionItems}
                onRemove={handleRemoveItem}
                editable
              />
            )}
          </Card>

          {/* Notes */}
          <Card size="small" title={t('prescribeForm.prescriptionNotes')} style={{ marginBottom: 16 }}>
            <Input.TextArea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('prescribeForm.notesPlaceholder')}
            />
          </Card>

          {/* Action bar */}
          <Card size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button icon={<SaveOutlined />} onClick={() => message.info(t('status.draft'))}>
                {t('actions.saveDraft')}
              </Button>
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={handleSubmit}
                disabled={!selectedPatient || prescriptionItems.length === 0}
              >
                {t('actions.submitPrescription')}
              </Button>
            </div>
          </Card>
        </Col>

        {/* Right column — Safety alerts & context */}
        <Col span={8}>
          {/* Allergy alerts */}
          {allergyAlerts.length > 0 && (
            <Card size="small" title={t('allergy.title')} style={{ marginBottom: 16, borderColor: '#ff4d4f' }}>
              {allergyAlerts.map((alert) => (
                <AllergyAlertCard key={alert.id} alert={alert} />
              ))}
            </Card>
          )}

          {/* Drug interactions */}
          {interactions.length > 0 && (
            <Card size="small" style={{ marginBottom: 16, borderColor: '#ff4d4f' }}>
              <InteractionAlertList interactions={interactions} />
            </Card>
          )}

          {/* Patient info card */}
          {selectedPatient && (
            <Card size="small" title={t('detail.patientInfo')} style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>
                <Text type="secondary">MRN:</Text> <Text strong>{selectedPatient.mrn}</Text>
              </div>
              <div style={{ marginBottom: 8 }}>
                <Text type="secondary">{t('prescribeForm.selectPatient')}:</Text>{' '}
                <Text>{selectedPatient.fullName}</Text>
              </div>
              <div style={{ marginBottom: 8 }}>
                <Text type="secondary">DOB:</Text>{' '}
                <Text>{selectedPatient.dateOfBirth}</Text>
              </div>
              {selectedPatient.bloodType && (
                <div style={{ marginBottom: 8 }}>
                  <Text type="secondary">{tCommon('info')}:</Text>{' '}
                  <Text>{selectedPatient.bloodType}</Text>
                </div>
              )}
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
}
