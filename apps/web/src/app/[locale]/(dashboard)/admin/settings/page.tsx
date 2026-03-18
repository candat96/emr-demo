'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { SystemSettingsForm } from '@/components/admin/SystemSettingsForm';

export default function SettingsPage() {
  const t = useTranslations('admin.settings');
  const tMenu = useTranslations('menu');

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('admin'), href: '/admin' },
          { title: tMenu('settings') },
        ]}
      />
      <SystemSettingsForm />
    </div>
  );
}
