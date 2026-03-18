'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { PermissionMatrix } from '@/components/admin/PermissionMatrix';

export default function RolesPage() {
  const t = useTranslations('admin.roles');
  const tMenu = useTranslations('menu');

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('admin'), href: '/admin' },
          { title: tMenu('roles') },
        ]}
      />
      <PermissionMatrix />
    </div>
  );
}
