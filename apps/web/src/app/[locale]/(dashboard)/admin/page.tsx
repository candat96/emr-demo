'use client';

import React from 'react';
import { Card, Row, Col, Statistic, Typography, List, Tag, Space } from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  LockOutlined,
  ApartmentOutlined,
  LoginOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/common/PageHeader';
import { RoleTag } from '@/components/admin/RoleTag';
import { formatDateTime } from '@/lib/utils';
import {
  mockDashboardStats,
  mockLoginActivity,
  mockUsersByRole,
  mockAuditLogs,
} from '@/mocks/adminData';
import type { RoleType } from '@/types/admin';

export default function AdminDashboardPage() {
  const t = useTranslations('admin');
  const tMenu = useTranslations('menu');
  const tRoles = useTranslations('admin.roles');
  const router = useRouter();

  const stats = mockDashboardStats;
  const recentLogs = mockAuditLogs.slice(0, 5);

  const ACTION_COLORS: Record<string, string> = {
    login: '#7C3AED',
    logout: '#94A3B8',
    create: '#16A34A',
    read: '#2563EB',
    update: '#CA8A04',
    delete: '#DC2626',
    config: '#0891B2',
    export: '#2563EB',
    denied: '#DC2626',
  };

  return (
    <div>
      <PageHeader
        title={t('dashboard.title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('admin') },
        ]}
      />

      {/* Stats Cards */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" hoverable onClick={() => router.push('/admin/users')}>
            <Statistic title={t('dashboard.totalUsers')} value={stats.totalUsers} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" hoverable onClick={() => router.push('/admin/users')}>
            <Statistic title={t('dashboard.activeUsers')} value={stats.activeUsers} prefix={<UserOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" hoverable onClick={() => router.push('/admin/users')}>
            <Statistic title={t('dashboard.lockedUsers')} value={stats.lockedUsers} prefix={<LockOutlined />} valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small" hoverable onClick={() => router.push('/admin/departments')}>
            <Statistic title={t('dashboard.totalDepartments')} value={stats.totalDepartments} prefix={<ApartmentOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic title={t('dashboard.loginToday')} value={stats.loginToday} prefix={<LoginOutlined />} valueStyle={{ color: '#1677ff' }} />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic title={t('dashboard.pendingAlerts')} value={stats.pendingAlerts} prefix={<BellOutlined />} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        {/* Users by Role */}
        <Col xs={24} md={8}>
          <Card title={t('dashboard.usersByRole')} size="small" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {mockUsersByRole.map((item) => (
                <div key={item.role} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <RoleTag role={item.role} />
                  <span style={{ fontWeight: 600 }}>{item.count}</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* Login Activity Chart - simple bar representation */}
        <Col xs={24} md={8}>
          <Card title={t('dashboard.loginActivity')} size="small" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {mockLoginActivity.map((item) => {
                const maxCount = Math.max(...mockLoginActivity.map((d) => d.count));
                const percent = (item.count / maxCount) * 100;
                return (
                  <div key={item.date} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 12, width: 50, flexShrink: 0 }}>
                      {item.date.slice(5)}
                    </span>
                    <div style={{ flex: 1, background: '#f0f0f0', borderRadius: 4, height: 20 }}>
                      <div
                        style={{
                          width: `${percent}%`,
                          background: '#1677ff',
                          height: '100%',
                          borderRadius: 4,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          paddingRight: 4,
                        }}
                      >
                        <span style={{ color: '#fff', fontSize: 11, fontWeight: 600 }}>{item.count}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>

        {/* Recent Audit Logs */}
        <Col xs={24} md={8}>
          <Card
            title={t('dashboard.recentAuditLogs')}
            size="small"
            style={{ marginBottom: 16 }}
            extra={
              <a onClick={() => router.push('/admin/audit-log')} style={{ fontSize: 12 }}>
                {t('dashboard.viewAllLogs')}
              </a>
            }
          >
            <List
              size="small"
              dataSource={recentLogs}
              renderItem={(log) => (
                <List.Item style={{ padding: '6px 0' }}>
                  <div style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Space size={4}>
                        <Tag color={ACTION_COLORS[log.action]} style={{ fontSize: 10, lineHeight: '18px' }}>
                          {log.action.toUpperCase()}
                        </Tag>
                        <span style={{ fontWeight: 500, fontSize: 13 }}>{log.userName}</span>
                      </Space>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#8c8c8c' }}>
                        {formatDateTime(log.timestamp)}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: '#595959', marginTop: 2 }}>{log.description}</div>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
