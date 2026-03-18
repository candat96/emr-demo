'use client';

import React from 'react';
import { Tag } from 'antd';
import { useTranslations } from 'next-intl';
import type { RoleType } from '@/types/admin';

const ROLE_COLORS: Record<RoleType, string> = {
  doctor: '#2563EB',
  nurse: '#16A34A',
  pharmacist: '#7C3AED',
  lab_tech: '#EA580C',
  radiologist: '#0891B2',
  admin: '#DC2626',
  manager: '#CA8A04',
  director: '#1E293B',
};

interface RoleTagProps {
  role: RoleType;
}

export function RoleTag({ role }: RoleTagProps) {
  const t = useTranslations('admin.roles');
  return (
    <Tag color={ROLE_COLORS[role]} style={{ marginRight: 4 }}>
      {t(role)}
    </Tag>
  );
}

interface RoleTagListProps {
  roles: RoleType[];
}

export function RoleTagList({ roles }: RoleTagListProps) {
  return (
    <>
      {roles.map((role) => (
        <RoleTag key={role} role={role} />
      ))}
    </>
  );
}
