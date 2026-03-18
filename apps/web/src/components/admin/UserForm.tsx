'use client';

import React from 'react';
import { Form, Input, Select, Checkbox, Row, Col, message } from 'antd';
import type { FormInstance } from 'antd';
import { useTranslations } from 'next-intl';
import type { RoleType, UserFormInput } from '@/types/admin';
import { mockDepartments } from '@/mocks/adminData';

const ALL_ROLES: RoleType[] = ['doctor', 'nurse', 'pharmacist', 'lab_tech', 'radiologist', 'admin', 'manager', 'director'];

interface UserFormProps {
  initialValues?: Partial<UserFormInput>;
  onSubmit: (values: UserFormInput) => void;
  form: FormInstance;
}

export function UserForm({ initialValues, onSubmit, form }: UserFormProps) {
  const t = useTranslations('admin.users');
  const tRoles = useTranslations('admin.roles');
  const tValidation = useTranslations('validation');

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onSubmit}
    >
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="fullName"
            label={t('fullName')}
            rules={[{ required: true, message: tValidation('required') }]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="email"
            label={t('email')}
            rules={[
              { required: true, message: tValidation('required') },
              { type: 'email', message: tValidation('invalidEmail') },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="phone"
            label={t('phone')}
            rules={[{ required: true, message: tValidation('required') }]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="title_field" label={t('title_field')}>
            <Input />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item
        name="roles"
        label={t('roles')}
        rules={[{ required: true, message: tValidation('required') }]}
      >
        <Checkbox.Group>
          <Row gutter={[16, 8]}>
            {ALL_ROLES.map((role) => (
              <Col span={8} key={role}>
                <Checkbox value={role}>{tRoles(role)}</Checkbox>
              </Col>
            ))}
          </Row>
        </Checkbox.Group>
      </Form.Item>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="departmentId"
            label={t('department')}
            rules={[{ required: true, message: tValidation('required') }]}
          >
            <Select
              showSearch
              optionFilterProp="label"
              options={mockDepartments
                .filter((d) => d.status === 'active')
                .map((d) => ({ label: d.name, value: d.id }))}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="licenseNumber" label={t('licenseNumber')}>
            <Input />
          </Form.Item>
        </Col>
      </Row>
      {!initialValues && (
        <Form.Item name="tempPassword" label={t('tempPassword')}>
          <Input.Password />
        </Form.Item>
      )}
    </Form>
  );
}
