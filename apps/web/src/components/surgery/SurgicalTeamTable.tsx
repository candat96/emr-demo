'use client';

import React from 'react';
import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslations } from 'next-intl';
import type { TeamMember, TeamRole } from '@/types/surgery';

const roleColors: Record<TeamRole, string> = {
  surgeon: 'red',
  assistant: 'volcano',
  anesthesiologist: 'purple',
  scrub_nurse: 'blue',
  circulating_nurse: 'cyan',
};

interface SurgicalTeamTableProps {
  members: TeamMember[];
}

export function SurgicalTeamTable({ members }: SurgicalTeamTableProps) {
  const t = useTranslations('surgery');

  const columns: ColumnsType<TeamMember> = [
    {
      title: t('teamRole.surgeon').split(' ')[0] === 'Phẫu' ? 'Vai trò' : 'Role',
      dataIndex: 'role',
      key: 'role',
      width: 200,
      render: (role: TeamRole) => (
        <Tag color={roleColors[role]}>
          {t(`teamRole.${role}`)}
        </Tag>
      ),
    },
    {
      title: t('case.patientName').includes('Tên') ? 'Họ tên' : 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      render: (name: string) => <span style={{ fontWeight: 600 }}>{name}</span>,
    },
    {
      title: t('teamRole.surgeon').includes('Phẫu') ? 'Chuyên khoa' : 'Specialty',
      dataIndex: 'specialty',
      key: 'specialty',
    },
  ];

  return (
    <Table
      dataSource={members}
      columns={columns}
      rowKey="id"
      pagination={false}
      size="small"
    />
  );
}
