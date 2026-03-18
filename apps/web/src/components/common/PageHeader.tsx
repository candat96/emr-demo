'use client';

import React from 'react';
import { Breadcrumb, Button, Space, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const { Title } = Typography;

interface BreadcrumbItem {
  title: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  onAdd?: () => void;
  addLabel?: string;
  extra?: React.ReactNode;
}

export function PageHeader({ title, breadcrumbs, onAdd, addLabel, extra }: PageHeaderProps) {
  return (
    <div className="mb-4">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumb
          className="mb-2"
          items={breadcrumbs.map((item) => ({
            title: item.href ? <a href={item.href}>{item.title}</a> : item.title,
          }))}
        />
      )}
      <div className="flex items-center justify-between">
        <Title level={4} className="!mb-0">
          {title}
        </Title>
        <Space>
          {extra}
          {onAdd && (
            <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
              {addLabel ?? 'Tao moi'}
            </Button>
          )}
        </Space>
      </div>
    </div>
  );
}
