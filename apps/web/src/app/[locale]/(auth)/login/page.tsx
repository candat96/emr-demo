'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Button, Select, Typography, Alert, Space } from 'antd';
import { UserOutlined, LockOutlined, BankOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/hooks/useAuth';

const { Title, Text } = Typography;

interface LoginFormValues {
  username: string;
  password: string;
  tenantId: string;
}

// Demo tenants for development
const demoTenants = [
  { value: 'clinic-abc', label: 'Phong kham ABC' },
  { value: 'hospital-xyz', label: 'Benh vien XYZ' },
  { value: 'clinic-demo', label: 'Phong kham Demo' },
];

export default function LoginPage() {
  const t = useTranslations('auth');
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await login(values);
    } catch {
      setError(t('loginError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      className="w-full max-w-md shadow-lg"
      styles={{ body: { padding: '40px 32px' } }}
    >
      <div className="text-center mb-8">
        <div className="mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50">
            <BankOutlined className="text-3xl text-blue-500" />
          </div>
        </div>
        <Title level={3} className="!mb-1">
          {t('loginTitle')}
        </Title>
        <Text type="secondary">{t('loginSubtitle')}</Text>
      </div>

      {error && (
        <Alert
          message={error}
          type="error"
          showIcon
          closable
          className="mb-4"
          onClose={() => setError(null)}
        />
      )}

      <Form<LoginFormValues>
        name="login"
        onFinish={onFinish}
        layout="vertical"
        size="large"
        initialValues={{ tenantId: 'clinic-demo' }}
      >
        <Form.Item
          name="tenantId"
          label={t('selectTenant')}
          rules={[{ required: true, message: 'Vui long chon co so y te' }]}
        >
          <Select
            options={demoTenants}
            placeholder={t('selectTenant')}
            suffixIcon={<BankOutlined />}
          />
        </Form.Item>

        <Form.Item
          name="username"
          label={t('username')}
          rules={[{ required: true, message: 'Vui long nhap ten dang nhap' }]}
        >
          <Input prefix={<UserOutlined />} placeholder={t('username')} autoComplete="username" />
        </Form.Item>

        <Form.Item
          name="password"
          label={t('password')}
          rules={[{ required: true, message: 'Vui long nhap mat khau' }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder={t('password')}
            autoComplete="current-password"
          />
        </Form.Item>

        <Form.Item className="mb-2">
          <Space className="w-full justify-between">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">{t('rememberMe')}</span>
              </label>
            </Form.Item>
            <a className="text-sm text-blue-500 hover:text-blue-600" href="/forgot-password">
              {t('forgotPassword')}
            </a>
          </Space>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            {t('login')}
          </Button>
        </Form.Item>
      </Form>

      <div className="text-center">
        <Text type="secondary" className="text-xs">
          EMR SaaS v1.0.0 &mdash; He thong Benh an Dien tu
        </Text>
      </div>
    </Card>
  );
}
