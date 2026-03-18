'use client';

import React, { useState } from 'react';
import { Table, Tag, Button, Space, Modal, Form, Input, Select, message, Tooltip, InputNumber } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined, PhoneOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { mockDepartments, mockUsers } from '@/mocks/adminData';
import type { Department, DepartmentFormInput } from '@/types/admin';

export function DepartmentTree() {
  const t = useTranslations('admin.departments');
  const tCommon = useTranslations('common');
  const tValidation = useTranslations('validation');

  const [departments, setDepartments] = useState<Department[]>(mockDepartments);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [form] = Form.useForm<DepartmentFormInput>();

  const handleAdd = () => {
    setEditingDept(null);
    form.resetFields();
    form.setFieldsValue({ status: 'active' });
    setModalOpen(true);
  };

  const handleEdit = (dept: Department) => {
    setEditingDept(dept);
    form.setFieldsValue({
      name: dept.name,
      code: dept.code,
      headOfDepartmentId: dept.headOfDepartmentId,
      phone: dept.phone,
      status: dept.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingDept) {
        setDepartments((prev) =>
          prev.map((d) =>
            d.id === editingDept.id
              ? { ...d, ...values, headOfDepartment: mockUsers.find((u) => u.id === values.headOfDepartmentId)?.fullName }
              : d
          )
        );
        message.success(t('updateSuccess'));
      } else {
        const newDept: Department = {
          id: `dept-${Date.now()}`,
          name: values.name,
          code: values.code,
          headOfDepartmentId: values.headOfDepartmentId,
          headOfDepartment: mockUsers.find((u) => u.id === values.headOfDepartmentId)?.fullName,
          phone: values.phone,
          staffCount: 0,
          status: values.status,
          createdAt: new Date().toISOString(),
        };
        setDepartments((prev) => [...prev, newDept]);
        message.success(t('createSuccess'));
      }
      setModalOpen(false);
    });
  };

  const columns: ColumnsType<Department> = [
    {
      title: t('code'),
      dataIndex: 'code',
      key: 'code',
      width: 100,
      render: (code: string) => <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{code}</span>,
    },
    {
      title: t('name'),
      dataIndex: 'name',
      key: 'name',
      width: 220,
      render: (name: string) => <span style={{ fontWeight: 500 }}>{name}</span>,
    },
    {
      title: t('headOfDepartment'),
      dataIndex: 'headOfDepartment',
      key: 'headOfDepartment',
      width: 200,
      render: (head: string | undefined) =>
        head ? (
          <Space>
            <UserOutlined />
            {head}
          </Space>
        ) : (
          <span style={{ color: '#bfbfbf' }}>{t('noHead')}</span>
        ),
    },
    {
      title: t('staffCount'),
      dataIndex: 'staffCount',
      key: 'staffCount',
      width: 120,
      render: (count: number) => `${count} ${t('staff')}`,
      sorter: (a, b) => a.staffCount - b.staffCount,
    },
    {
      title: t('phone'),
      dataIndex: 'phone',
      key: 'phone',
      width: 150,
      render: (phone: string | undefined) =>
        phone ? (
          <Space>
            <PhoneOutlined />
            <span style={{ fontFamily: 'monospace' }}>{phone}</span>
          </Space>
        ) : (
          '-'
        ),
    },
    {
      title: t('status'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {status === 'active' ? t('statusActive') : t('statusInactive')}
        </Tag>
      ),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 100,
      render: (_: unknown, record: Department) => (
        <Space>
          <Tooltip title={tCommon('edit')}>
            <Button type="text" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={departments}
        rowKey="id"
        pagination={false}
        size="middle"
      />

      <Modal
        title={editingDept ? t('editDepartment') : t('addDepartment')}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        okText={tCommon('save')}
        cancelText={tCommon('cancel')}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            name="name"
            label={t('name')}
            rules={[{ required: true, message: tValidation('required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="code"
            label={t('code')}
            rules={[{ required: true, message: tValidation('required') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="headOfDepartmentId" label={t('headOfDepartment')}>
            <Select
              allowClear
              showSearch
              optionFilterProp="label"
              options={mockUsers
                .filter((u) => u.status === 'active')
                .map((u) => ({ label: u.fullName, value: u.id }))}
            />
          </Form.Item>
          <Form.Item name="phone" label={t('phone')}>
            <Input />
          </Form.Item>
          <Form.Item name="status" label={t('status')}>
            <Select
              options={[
                { label: t('statusActive'), value: 'active' },
                { label: t('statusInactive'), value: 'inactive' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
