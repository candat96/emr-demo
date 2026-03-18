'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Empty, Button } from 'antd';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PatientForm } from '@/components/patients/PatientForm';
import { findPatientById } from '@/mocks/patientsFull';

export default function EditPatientPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('patients');
  const tMenu = useTranslations('menu');
  const patientId = params.id as string;
  const patient = findPatientById(patientId);

  if (!patient) {
    return (
      <div style={{ padding: 48, textAlign: 'center' }}>
        <Empty description={t('detail.notFound')} />
        <Button type="primary" onClick={() => router.push('/patients')} style={{ marginTop: 16 }}>
          {t('detail.backToList')}
        </Button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={`${t('editPatient')} - ${patient.fullName}`}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('patients'), href: '/patients' },
          { title: patient.fullName, href: `/patients/${patient.id}` },
          { title: t('detail.editInfo') },
        ]}
      />
      <PatientForm patient={patient} mode="edit" />
    </div>
  );
}
