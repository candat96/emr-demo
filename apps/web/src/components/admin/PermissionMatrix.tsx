'use client';

import React, { useState } from 'react';
import { Table, Checkbox, Typography, Button, Space, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SaveOutlined, UndoOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { RoleTag } from './RoleTag';
import type { RoleType, PermissionGroup, RolePermissionMap } from '@/types/admin';
import { mockPermissionGroups, mockRolePermissions } from '@/mocks/adminData';

const ALL_ROLES: RoleType[] = ['doctor', 'nurse', 'pharmacist', 'lab_tech', 'radiologist', 'admin', 'manager', 'director'];

interface MatrixRow {
  key: string;
  permissionName: string;
  permissionCode: string;
  groupName: string;
  isGroupHeader: boolean;
}

export function PermissionMatrix() {
  const t = useTranslations('admin.roles');
  const tCommon = useTranslations('common');
  const [permissions, setPermissions] = useState<RolePermissionMap>(() => JSON.parse(JSON.stringify(mockRolePermissions)));

  const handleToggle = (role: RoleType, permCode: string, checked: boolean) => {
    setPermissions((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [permCode]: checked,
      },
    }));
  };

  const handleSave = () => {
    message.success(tCommon('savedSuccessfully'));
  };

  const handleReset = () => {
    setPermissions(JSON.parse(JSON.stringify(mockRolePermissions)));
    message.info(t('resetDefault'));
  };

  // Build flat rows with group headers
  const dataSource: MatrixRow[] = [];
  mockPermissionGroups.forEach((group: PermissionGroup) => {
    dataSource.push({
      key: `group-${group.code}`,
      permissionName: group.name,
      permissionCode: '',
      groupName: group.name,
      isGroupHeader: true,
    });
    group.permissions.forEach((perm) => {
      dataSource.push({
        key: perm.id,
        permissionName: perm.name,
        permissionCode: perm.code,
        groupName: group.name,
        isGroupHeader: false,
      });
    });
  });

  const columns: ColumnsType<MatrixRow> = [
    {
      title: t('permission'),
      dataIndex: 'permissionName',
      key: 'permissionName',
      width: 200,
      fixed: 'left',
      render: (text: string, record: MatrixRow) =>
        record.isGroupHeader ? (
          <Typography.Text strong style={{ fontSize: 13, textTransform: 'uppercase', color: '#1677ff' }}>
            {text}
          </Typography.Text>
        ) : (
          <span style={{ paddingLeft: 16 }}>{text}</span>
        ),
    },
    ...ALL_ROLES.map((role): ColumnsType<MatrixRow>[number] => ({
      title: <RoleTag role={role} />,
      key: role,
      width: 110,
      align: 'center' as const,
      render: (_: unknown, record: MatrixRow) => {
        if (record.isGroupHeader) return null;
        const checked = permissions[role]?.[record.permissionCode] ?? false;
        return (
          <Checkbox
            checked={checked}
            onChange={(e) => handleToggle(role, record.permissionCode, e.target.checked)}
            aria-label={`${record.permissionName} - ${t(role)}`}
          />
        );
      },
    })),
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
        <Space>
          <Button icon={<UndoOutlined />} onClick={handleReset}>
            {t('resetDefault')}
          </Button>
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
            {t('saveChanges')}
          </Button>
        </Space>
      </div>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        scroll={{ x: 1200 }}
        size="small"
        bordered
        rowClassName={(record) => (record.isGroupHeader ? 'bg-gray-50' : '')}
      />
    </div>
  );
}
