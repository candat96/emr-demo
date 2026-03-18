'use client';

import React, { useState, useMemo } from 'react';
import { Table, Tag, Input, Select, DatePicker, Space, Button, Drawer, Descriptions, Typography, Row, Col, Card } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import { SearchOutlined, ReloadOutlined, EyeOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { RoleTag } from './RoleTag';
import { formatDateTime } from '@/lib/utils';
import { mockAuditLogs } from '@/mocks/adminData';
import type { AuditLogEntry, AuditAction } from '@/types/admin';
import dayjs from 'dayjs';

const ACTION_COLORS: Record<AuditAction, string> = {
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

interface AuditLogTableProps {
  maxEntries?: number;
  showFilters?: boolean;
}

export function AuditLogTable({ maxEntries, showFilters = true }: AuditLogTableProps) {
  const t = useTranslations('admin.auditLog');
  const tCommon = useTranslations('common');

  const [searchText, setSearchText] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [selectedEntry, setSelectedEntry] = useState<AuditLogEntry | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pagination, setPagination] = useState<TablePaginationConfig>({ current: 1, pageSize: 20 });

  const modules = useMemo(() => {
    const set = new Set(mockAuditLogs.map((l) => l.module));
    return Array.from(set);
  }, []);

  const filteredLogs = useMemo(() => {
    let results = [...mockAuditLogs];
    if (searchText) {
      const q = searchText.toLowerCase();
      results = results.filter(
        (l) => l.description.toLowerCase().includes(q) || l.userName.toLowerCase().includes(q)
      );
    }
    if (moduleFilter !== 'all') {
      results = results.filter((l) => l.module === moduleFilter);
    }
    if (actionFilter !== 'all') {
      results = results.filter((l) => l.action === actionFilter);
    }
    if (maxEntries) {
      results = results.slice(0, maxEntries);
    }
    return results;
  }, [searchText, moduleFilter, actionFilter, maxEntries]);

  const resetFilters = () => {
    setSearchText('');
    setModuleFilter('all');
    setActionFilter('all');
  };

  const showDetail = (record: AuditLogEntry) => {
    setSelectedEntry(record);
    setDrawerOpen(true);
  };

  const columns: ColumnsType<AuditLogEntry> = [
    {
      title: t('timestamp'),
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 160,
      render: (ts: string) => (
        <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{formatDateTime(ts)}</span>
      ),
      sorter: (a, b) => a.timestamp.localeCompare(b.timestamp),
      defaultSortOrder: 'descend',
    },
    {
      title: t('user'),
      key: 'user',
      width: 180,
      render: (_: unknown, record: AuditLogEntry) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.userName}</div>
          <RoleTag role={record.userRole} />
        </div>
      ),
    },
    {
      title: t('action'),
      dataIndex: 'action',
      key: 'action',
      width: 120,
      render: (action: AuditAction) => (
        <Tag color={ACTION_COLORS[action]} style={{ fontWeight: 600, textTransform: 'uppercase', fontSize: 11 }}>
          {t(`actions.${action}`)}
        </Tag>
      ),
    },
    {
      title: t('module'),
      dataIndex: 'module',
      key: 'module',
      width: 120,
    },
    {
      title: t('description'),
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: t('ipAddress'),
      dataIndex: 'ipAddress',
      key: 'ipAddress',
      width: 130,
      render: (ip: string) => <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{ip}</span>,
    },
    {
      title: t('result'),
      dataIndex: 'result',
      key: 'result',
      width: 100,
      render: (result: string) => (
        <Tag color={result === 'success' ? 'green' : 'red'}>
          {result === 'success' ? t('resultSuccess') : t('resultFailure')}
        </Tag>
      ),
    },
    {
      title: tCommon('actions'),
      key: 'actions',
      width: 70,
      render: (_: unknown, record: AuditLogEntry) => (
        <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => showDetail(record)} />
      ),
    },
  ];

  return (
    <div>
      {showFilters && (
        <Card size="small" style={{ marginBottom: 16 }}>
          <Row gutter={[16, 12]} align="middle">
            <Col xs={24} md={8}>
              <Input
                placeholder={t('description')}
                prefix={<SearchOutlined />}
                allowClear
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
            <Col xs={12} sm={6} md={4}>
              <Select
                style={{ width: '100%' }}
                value={moduleFilter}
                onChange={setModuleFilter}
                options={[
                  { label: t('allModules'), value: 'all' },
                  ...modules.map((m) => ({ label: m, value: m })),
                ]}
              />
            </Col>
            <Col xs={12} sm={6} md={4}>
              <Select
                style={{ width: '100%' }}
                value={actionFilter}
                onChange={setActionFilter}
                options={[
                  { label: t('allActions'), value: 'all' },
                  ...(['login', 'logout', 'create', 'read', 'update', 'delete', 'config', 'export', 'denied'] as AuditAction[]).map((a) => ({
                    label: t(`actions.${a}`),
                    value: a,
                  })),
                ]}
              />
            </Col>
            <Col>
              <Button size="small" icon={<ReloadOutlined />} onClick={resetFilters}>
                {tCommon('reset')}
              </Button>
            </Col>
          </Row>
        </Card>
      )}

      <Table
        columns={columns}
        dataSource={filteredLogs}
        rowKey="id"
        pagination={
          maxEntries
            ? false
            : {
                ...pagination,
                total: filteredLogs.length,
                showSizeChanger: true,
                showTotal: (total, range) => t('paginationTotal', { start: range[0], end: range[1], total }),
                pageSizeOptions: ['10', '20', '50'],
              }
        }
        onChange={(pag) => setPagination(pag)}
        scroll={{ x: 1100 }}
        size="small"
      />

      <Drawer
        title={t('detailDrawer')}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={500}
      >
        {selectedEntry && (
          <div>
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label={t('timestamp')}>
                {formatDateTime(selectedEntry.timestamp)}
              </Descriptions.Item>
              <Descriptions.Item label={t('user')}>
                {selectedEntry.userName}
              </Descriptions.Item>
              <Descriptions.Item label={t('action')}>
                <Tag color={ACTION_COLORS[selectedEntry.action]}>
                  {t(`actions.${selectedEntry.action}`)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label={t('module')}>{selectedEntry.module}</Descriptions.Item>
              <Descriptions.Item label={t('resource')}>{selectedEntry.resource}</Descriptions.Item>
              <Descriptions.Item label={t('description')}>{selectedEntry.description}</Descriptions.Item>
              <Descriptions.Item label={t('ipAddress')}>{selectedEntry.ipAddress}</Descriptions.Item>
              <Descriptions.Item label={t('result')}>
                <Tag color={selectedEntry.result === 'success' ? 'green' : 'red'}>
                  {selectedEntry.result === 'success' ? t('resultSuccess') : t('resultFailure')}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            {selectedEntry.details && (
              <div style={{ marginTop: 24 }}>
                {selectedEntry.details.before && (
                  <>
                    <Typography.Text strong>{t('beforeChange')}</Typography.Text>
                    <pre style={{ background: '#fef2f2', padding: 12, borderRadius: 6, fontSize: 12, marginTop: 8 }}>
                      {JSON.stringify(selectedEntry.details.before, null, 2)}
                    </pre>
                  </>
                )}
                {selectedEntry.details.after && (
                  <>
                    <Typography.Text strong>{t('afterChange')}</Typography.Text>
                    <pre style={{ background: '#f0fdf4', padding: 12, borderRadius: 6, fontSize: 12, marginTop: 8 }}>
                      {JSON.stringify(selectedEntry.details.after, null, 2)}
                    </pre>
                  </>
                )}
              </div>
            )}

            {!selectedEntry.details && (
              <Typography.Text type="secondary" style={{ display: 'block', marginTop: 16 }}>
                {t('noChanges')}
              </Typography.Text>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
