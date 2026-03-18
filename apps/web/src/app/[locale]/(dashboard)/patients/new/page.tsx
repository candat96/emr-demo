'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PatientForm } from '@/components/patients/PatientForm';

export default function NewPatientPage() {
  const t = useTranslations('patients');
  const tMenu = useTranslations('menu');

  return (
    <div>
      <PageHeader
        title={t('addPatient')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('patients'), href: '/patients' },
          { title: t('addPatient') },
        ]}
      />
      <PatientForm mode="create" />
    </div>
  );
}
