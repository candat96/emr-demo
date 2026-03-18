'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Tag, Button, Space, Select, Card, Row, Col, Statistic, Avatar, Tooltip, Drawer, Descriptions, Modal, Form, message, Dropdown } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { MenuProps } from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  TeamOutlined,
  LockOutlined,
  ReloadOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  LockFilled,
  UnlockOutlined,
  KeyOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { RoleTagList } from '@/components/admin/RoleTag';
import { UserForm } from '@/components/admin/UserForm';
import { formatDateTime } from '@/lib/utils';
import { mockUsers, mockDepartments, searchUsers, mockAuditLogs } from '@/mocks/adminData';
import type { SystemUser, UserStatus, RoleType, UserFormInput } from '@/types/admin';

const STATUS_CONFIG: Record<UserStatus, { color: string }> = {
  active: { color: 'green' },
  inactive: { color: 'default' },
  locked: { color: 'red' },
  pending: { color: 'orange' },
};

export default function UsersPage() {
  const t = useTranslations('admin.users');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');
  const tAdmin = useTranslations('admin');
  const tRoles = useTranslations('admin.roles');

  const [searchText, setSearchText] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 20 });

  // Drawer state
  const [detailDrawerOpen, setDetailDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<SystemUser | null>(null);

  // Create user modal
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filteredUsers = useMemo(() => {
    let results = searchText ? searchUsers(searchText) : [...mockUsers];
    if (roleFilter !== 'all') {
      results = results.filter((u) => u.roles.includes(roleFilter as RoleType));
    }
    if (statusFilter !== 'all') {
      results = results.filter((u) => u.status === statusFilter);
    }
    if (deptFilter !== 'all') {
      results = results.filter((u) => u.departmentId === deptFilter);
    }
    return results;
  }, [searchText, roleFilter, statusFilter, deptFilter]);

  const stats = useMemo(() => ({
    total: mockUsers.length,
    active: mockUsers.filter((u) => u.status === 'active').length,
    locked: mockUsers.filter((u) => u.status === 'locked').length,
    pending: mockUsers.filter((u) => u.status === 'pending').length,
  }), []);

  const resetFilters = () => {
    setSearchText('');
    setRoleFilter('all');
    setStatusFilter('all');
    setDeptFilter('all');
  };

  const hasActiveFilters = searchText || roleFilter !== 'all' || statusFilter !== 'all' || deptFilter !== 'all';

  const showDetail = (user: SystemUser) => {
    setSelectedUser(user);
    setDetailDrawerOpen(true);
  };

  const handleCreateUser = (values: UserFormInput) => {
    message.success(t('createSuccess'));
    setCreateModalOpen(false);
    form.resetFields();
  };

  const getActionMenu = (record: SystemUser): MenuProps['items'] => [
    { key: 'view', icon: <EyeOutlined />, label: t('viewDetail'), onClick: () => showDetail(record) },
    { key: 'edit', icon: <EditOutlined />, label: t('editInfo') },
    { key: 'password', icon: <KeyOutlined />, label: t('resetPassword') },
    { type: 'divider' },
    record.status === 'locked'
      ? { key: 'unlock', icon: <UnlockOutlined />, label: t('unlockAccount') }
      : { key: 'lock', icon: <LockFilled />, label: t('lockAccount'), danger: true },
  ];

  const ALL_ROLES: RoleType[] = ['doctor', 'nurse', 'pharmacist', 'lab_tech', 'radiologist', 'admin', 'manager', 'director'];

  const columns: ColumnsType<SystemUser> = [
    {
      title: t('fullName'),
      key: 'fullName',
      width: 220,
      fixed: 'left',
      render: (_: unknown, record: SystemUser) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: '#1677ff', flexShrink: 0 }} />
          <span style={{ fontWeight: 500 }}>{record.fullName}</span>
        </div>
      ),
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: t('email'),
      dataIndex: 'email',
      key: 'email',
      width: 200,
      render: (email: string) => <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{email}</span>,
    },
    {
      title: t('roles'),
      key: 'roles',
      width: 200,
      render: (_: unknown, record: SystemUser) => <RoleTagList roles={record.roles} />,
    },
    {
      title: t('department'),
      dataIndex: 'departmentName',
      key: 'departmentName',
      width: 180,
    },
    {
      title: t('status'),
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status: UserStatus) => (
        <Tag color={STATUS_CONFIG[status].color}>
          {t(`status${status.charAt(0).toUpperCase() + status.slice(1)}` as
            'statusActive' | 'statusInactive' | 'statusLocked' | 'statusPending')}
        </Tag>
      ),
    },
    {
      title: t('lastLogin'),
      dataIndex: 'lastLoginAt',
      key: 'lastLoginAt',
      width: 160,
      render: (date: string | undefined) =>
        date ? (
          <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{formatDateTime(date)}</span>
        ) : (
          <span style={{ color: '#bfbfbf' }}>{t('noLoginYet')}</span>
        ),
      sorter: (a, b) => (a.lastLoginAt ?? '').localeCompare(b.lastLoginAt ?? ''),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 70,
      fixed: 'right',
      render: (_: unknown, record: SystemUser) => (
        <Dropdown menu={{ items: getActionMenu(record) }} trigger={['click']}>
          <Button type="text" size="small" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  // Audit logs for selected user
  const userLogs = selectedUser
    ? mockAuditLogs.filter((l) => l.userId === selectedUser.id).slice(0, 10)
    : [];

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('admin'), href: '/admin' },
          { title: tMenu('users') },
        ]}
        onAdd={() => setCreateModalOpen(true)}
        addLabel={t('addUser')}
      />

      {/* Stats */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={tAdmin('dashboard.totalUsers')} value={stats.total} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('statusActive')} value={stats.active} prefix={<UserOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('statusLocked')} value={stats.locked} prefix={<LockOutlined />} valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('statusPending')} value={stats.pending} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
      </Row>

      {/* Search & Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 12]} align="middle">
          <Col xs={24} md={7}>
            <Input
              placeholder={t('searchPlaceholder')}
              prefix={<SearchOutlined />}
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder={t('filterByRole')}
              value={roleFilter}
              onChange={setRoleFilter}
              options={[
                { label: t('allRoles'), value: 'all' },
                ...ALL_ROLES.map((r) => ({ label: tRoles(r), value: r })),
              ]}
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder={t('filterByStatus')}
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: t('allStatuses'), value: 'all' },
                { label: t('statusActive'), value: 'active' },
                { label: t('statusInactive'), value: 'inactive' },
                { label: t('statusLocked'), value: 'locked' },
                { label: t('statusPending'), value: 'pending' },
              ]}
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder={t('filterByDepartment')}
              value={deptFilter}
              onChange={setDeptFilter}
              showSearch
              optionFilterProp="label"
              options={[
                { label: t('allDepartments'), value: 'all' },
                ...mockDepartments.map((d) => ({ label: d.name, value: d.id })),
              ]}
            />
          </Col>
          {hasActiveFilters && (
            <Col>
              <Button size="small" icon={<ReloadOutlined />} onClick={resetFilters}>
                {tCommon('reset')}
              </Button>
            </Col>
          )}
        </Row>
      </Card>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={filteredUsers}
        rowKey="id"
        pagination={{
          ...pagination,
          total: filteredUsers.length,
          showSizeChanger: true,
          showTotal: (total, range) => t('paginationTotal', { start: range[0], end: range[1], total }),
          pageSizeOptions: ['10', '20', '50'],
        }}
        onChange={(pag) => setPagination(pag)}
        scroll={{ x: 1200 }}
        size="middle"
        onRow={(record) => ({
          onClick: () => showDetail(record),
          style: { cursor: 'pointer' },
        })}
      />

      {/* User Detail Drawer */}
      <Drawer
        title={t('userDetail')}
        open={detailDrawerOpen}
        onClose={() => setDetailDrawerOpen(false)}
        width={560}
      >
        {selectedUser && (
          <div>
            {/* User header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <Avatar size={64} icon={<UserOutlined />} style={{ backgroundColor: '#1677ff' }} />
              <div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>{selectedUser.fullName}</div>
                <div style={{ color: '#8c8c8c' }}>{selectedUser.email}</div>
                <div style={{ marginTop: 4 }}>
                  <RoleTagList roles={selectedUser.roles} />
                </div>
              </div>
            </div>

            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label={t('phone')}>{selectedUser.phone}</Descriptions.Item>
              <Descriptions.Item label={t('department')}>{selectedUser.departmentName}</Descriptions.Item>
              <Descriptions.Item label={t('title_field')}>{selectedUser.title ?? '-'}</Descriptions.Item>
              <Descriptions.Item label={t('licenseNumber')}>{selectedUser.licenseNumber ?? '-'}</Descriptions.Item>
              <Descriptions.Item label={t('status')}>
                <Tag color={STATUS_CONFIG[selectedUser.status].color}>
                  {t(`status${selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}` as
                    'statusActive' | 'statusInactive' | 'statusLocked' | 'statusPending')}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label={t('lastLogin')}>
                {selectedUser.lastLoginAt ? formatDateTime(selectedUser.lastLoginAt) : t('noLoginYet')}
              </Descriptions.Item>
              <Descriptions.Item label={t('loginCount')}>{selectedUser.loginCount}</Descriptions.Item>
              <Descriptions.Item label={t('createdAt')}>{formatDateTime(selectedUser.createdAt)}</Descriptions.Item>
            </Descriptions>

            {/* Activity history */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>{t('activityHistory')}</div>
              {userLogs.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {userLogs.map((log) => (
                    <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0' }}>
                      <div>
                        <Tag color={log.result === 'success' ? 'green' : 'red'} style={{ fontSize: 10 }}>
                          {log.action.toUpperCase()}
                        </Tag>
                        <span style={{ fontSize: 13 }}>{log.description}</span>
                      </div>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#8c8c8c', flexShrink: 0, marginLeft: 8 }}>
                        {formatDateTime(log.timestamp)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <span style={{ color: '#bfbfbf' }}>{tCommon('noData')}</span>
              )}
            </div>
          </div>
        )}
      </Drawer>

      {/* Create User Modal */}
      <Modal
        title={t('addUser')}
        open={createModalOpen}
        onOk={() => form.submit()}
        onCancel={() => { setCreateModalOpen(false); form.resetFields(); }}
        okText={tCommon('save')}
        cancelText={tCommon('cancel')}
        width={640}
      >
        <UserForm form={form} onSubmit={handleCreateUser} />
      </Modal>
    </div>
  );
}
