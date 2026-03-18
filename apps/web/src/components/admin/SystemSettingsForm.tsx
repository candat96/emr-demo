'use client';

import React, { useState } from 'react';
import { Tabs, Form, Input, InputNumber, Switch, Select, Button, ColorPicker, message, Card, Space } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { SettingCategory, SystemSetting } from '@/types/admin';
import { mockSystemSettings } from '@/mocks/adminData';

const CATEGORIES: SettingCategory[] = ['general', 'email', 'notification', 'security', 'backup'];

function SettingField({ setting }: { setting: SystemSetting }) {
  switch (setting.type) {
    case 'boolean':
      return (
        <Form.Item name={setting.key} label={setting.label} valuePropName="checked" help={setting.description}>
          <Switch />
        </Form.Item>
      );
    case 'number':
      return (
        <Form.Item name={setting.key} label={setting.label} help={setting.description}>
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
      );
    case 'select':
      return (
        <Form.Item name={setting.key} label={setting.label} help={setting.description}>
          <Select options={setting.options} />
        </Form.Item>
      );
    case 'color':
      return (
        <Form.Item name={setting.key} label={setting.label} help={setting.description}>
          <Input type="color" style={{ width: 80, padding: 2 }} />
        </Form.Item>
      );
    case 'textarea':
      return (
        <Form.Item name={setting.key} label={setting.label} help={setting.description}>
          <Input.TextArea rows={3} />
        </Form.Item>
      );
    default:
      return (
        <Form.Item name={setting.key} label={setting.label} help={setting.description}>
          <Input />
        </Form.Item>
      );
  }
}

export function SystemSettingsForm() {
  const t = useTranslations('admin.settings');
  const tCommon = useTranslations('common');

  const getInitialValues = () => {
    const values: Record<string, string | number | boolean> = {};
    mockSystemSettings.forEach((s) => {
      if (s.type === 'boolean') {
        values[s.key] = s.value === 'true';
      } else if (s.type === 'number') {
        values[s.key] = parseInt(s.value, 10);
      } else {
        values[s.key] = s.value;
      }
    });
    return values;
  };

  const handleSave = () => {
    message.success(t('saveSuccess'));
  };

  const tabItems = CATEGORIES.map((category) => {
    const settings = mockSystemSettings.filter((s) => s.category === category);
    return {
      key: category,
      label: t(`tabs.${category}`),
      children: (
        <Form layout="vertical" initialValues={getInitialValues()} onFinish={handleSave}>
          {settings.map((setting) => (
            <SettingField key={setting.key} setting={setting} />
          ))}
          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
              {tCommon('save')}
            </Button>
          </Form.Item>
        </Form>
      ),
    };
  });

  return <Tabs items={tabItems} />;
}
