'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { DepartmentTree } from '@/components/admin/DepartmentTree';

export default function DepartmentsPage() {
  const t = useTranslations('admin.departments');
  const tMenu = useTranslations('menu');

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('admin'), href: '/admin' },
          { title: t('title') },
        ]}
      />
      <DepartmentTree />
    </div>
  );
}
