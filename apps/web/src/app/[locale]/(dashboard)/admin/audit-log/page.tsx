'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { AuditLogTable } from '@/components/admin/AuditLogTable';

export default function AuditLogPage() {
  const t = useTranslations('admin.auditLog');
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
      <AuditLogTable />
    </div>
  );
}
