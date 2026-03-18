'use client';

import React, { useState, useMemo } from 'react';
import { Table, Input, Tag, Button, Space, Tooltip, Select, Switch, Card, Row, Col, Statistic, Avatar } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import {
  EyeOutlined,
  EditOutlined,
  SearchOutlined,
  ManOutlined,
  WomanOutlined,
  UserOutlined,
  TeamOutlined,
  WarningOutlined,
  SafetyCertificateOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { AllergyTagList } from '@/components/patients/AllergyTag';
import { formatDate, calculateAge } from '@/lib/utils';
import { mockPatientsFull, searchPatients } from '@/mocks/patientsFull';
import type { Patient, Gender, PatientStatus } from '@/types/patient';

// -------------------------------------------------------
// Component
// -------------------------------------------------------
export default function PatientsPage() {
  const router = useRouter();
  const t = useTranslations('patients');
  const tCommon = useTranslations('common');
  const tMenu = useTranslations('menu');

  const [searchText, setSearchText] = useState('');
  const [genderFilter, setGenderFilter] = useState<Gender | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PatientStatus | 'all'>('all');
  const [hasInsurance, setHasInsurance] = useState(false);
  const [hasAllergy, setHasAllergy] = useState(false);
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
  });

  // Config maps (using translations)
  const genderConfig: Record<Gender, { label: string; color: string; icon: React.ReactNode }> = {
    male: { label: t('genderOptions.male'), color: 'blue', icon: <ManOutlined /> },
    female: { label: t('genderOptions.female'), color: 'pink', icon: <WomanOutlined /> },
    other: { label: t('genderOptions.other'), color: 'default', icon: <UserOutlined /> },
  };

  const statusConfig: Record<PatientStatus, { color: string; label: string }> = {
    active: { color: 'green', label: t('banner.statusActive') },
    inactive: { color: 'default', label: t('banner.statusInactive') },
    deceased: { color: '#1e293b', label: t('banner.statusDeceased') },
  };

  // Filter logic
  const filteredPatients = useMemo(() => {
    let results = searchText ? searchPatients(searchText) : [...mockPatientsFull];

    if (genderFilter !== 'all') {
      results = results.filter((p) => p.gender === genderFilter);
    }
    if (statusFilter !== 'all') {
      results = results.filter((p) => p.status === statusFilter);
    }
    if (hasInsurance) {
      results = results.filter((p) => p.insurance.length > 0);
    }
    if (hasAllergy) {
      results = results.filter((p) => p.allergies.length > 0);
    }

    return results;
  }, [searchText, genderFilter, statusFilter, hasInsurance, hasAllergy]);

  // Stats
  const stats = useMemo(() => ({
    total: mockPatientsFull.length,
    active: mockPatientsFull.filter((p) => p.status === 'active').length,
    withAllergy: mockPatientsFull.filter((p) => p.allergies.length > 0).length,
    withInsurance: mockPatientsFull.filter((p) => p.insurance.length > 0).length,
  }), []);

  const resetFilters = () => {
    setSearchText('');
    setGenderFilter('all');
    setStatusFilter('all');
    setHasInsurance(false);
    setHasAllergy(false);
  };

  const hasActiveFilters = searchText || genderFilter !== 'all' || statusFilter !== 'all' || hasInsurance || hasAllergy;

  // -------------------------------------------------------
  // Table columns
  // -------------------------------------------------------
  const columns: ColumnsType<Patient> = [
    {
      title: t('table.mrnColumn'),
      dataIndex: 'mrn',
      key: 'mrn',
      width: 180,
      fixed: 'left',
      render: (mrn: string) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#1677ff', fontSize: 13 }}>{mrn}</span>
      ),
      sorter: (a, b) => a.mrn.localeCompare(b.mrn),
    },
    {
      title: t('table.fullNameColumn'),
      dataIndex: 'fullName',
      key: 'fullName',
      width: 200,
      fixed: 'left',
      render: (name: string, record: Patient) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar
            size="small"
            icon={<UserOutlined />}
            style={{ backgroundColor: record.gender === 'female' ? '#eb2f96' : '#1677ff', flexShrink: 0 }}
          />
          <span style={{ fontWeight: 500 }}>{name}</span>
        </div>
      ),
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: t('table.dobAgeColumn'),
      dataIndex: 'dateOfBirth',
      key: 'dateOfBirth',
      width: 160,
      render: (dob: string) => (
        <span>
          {formatDate(dob)} <span style={{ color: '#8c8c8c' }}>({calculateAge(dob)} {t('table.ageUnit')})</span>
        </span>
      ),
      sorter: (a, b) => a.dateOfBirth.localeCompare(b.dateOfBirth),
    },
    {
      title: t('table.genderColumn'),
      dataIndex: 'gender',
      key: 'gender',
      width: 100,
      render: (gender: Gender) => {
        const config = genderConfig[gender];
        return (
          <Tag color={config.color} icon={config.icon}>
            {config.label}
          </Tag>
        );
      },
    },
    {
      title: t('table.phoneColumn'),
      dataIndex: 'phone',
      key: 'phone',
      width: 130,
      render: (phone: string) => <span style={{ fontFamily: 'monospace' }}>{phone}</span>,
    },
    {
      title: t('table.insuranceColumn'),
      key: 'insurance',
      width: 170,
      render: (_: unknown, record: Patient) => {
        const bhyt = record.insurance.find((i) => i.type === 'bhyt');
        if (!bhyt) return <span style={{ color: '#bfbfbf' }}>{t('table.noInsurance')}</span>;
        const isExpired = bhyt.status === 'expired';
        const isExpiring = bhyt.status === 'expiring_soon';
        return (
          <Tooltip title={`${bhyt.registeredHospitalName} - ${bhyt.status === 'active' ? t('table.insuranceActive') : bhyt.status === 'expired' ? t('table.insuranceExpired') : t('table.insuranceExpiringSoon')}`}>
            <span style={{
              fontFamily: 'monospace',
              fontSize: 12,
              color: isExpired ? '#ff4d4f' : isExpiring ? '#faad14' : undefined,
            }}>
              {bhyt.cardNumber}
              {isExpired && <Tag color="red" style={{ marginLeft: 4, fontSize: 10 }}>{t('table.insuranceExpired')}</Tag>}
              {isExpiring && <Tag color="orange" style={{ marginLeft: 4, fontSize: 10 }}>{t('table.insuranceExpiringSoon')}</Tag>}
            </span>
          </Tooltip>
        );
      },
    },
    {
      title: t('table.allergyColumn'),
      key: 'allergies',
      width: 220,
      render: (_: unknown, record: Patient) => (
        <AllergyTagList allergies={record.allergies} maxDisplay={2} />
      ),
    },
    {
      title: t('table.statusColumn'),
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: PatientStatus) => {
        const config = statusConfig[status];
        return <Tag color={config.color}>{config.label}</Tag>;
      },
    },
    {
      title: t('table.actionsColumn'),
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_: unknown, record: Patient) => (
        <Space>
          <Tooltip title={t('table.viewDetail')}>
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/patients/${record.id}`);
              }}
              aria-label={t('table.viewPatient', { name: record.fullName })}
            />
          </Tooltip>
          <Tooltip title={t('table.editRecord')}>
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/patients/${record.id}/edit`);
              }}
              aria-label={t('table.editPatient', { name: record.fullName })}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('title')}
        breadcrumbs={[
          { title: tMenu('dashboard'), href: '/' },
          { title: tMenu('patients') },
        ]}
        onAdd={() => router.push('/patients/new')}
        addLabel={t('addPatient')}
      />

      {/* Statistics */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('stats.total')} value={stats.total} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('stats.active')} value={stats.active} prefix={<UserOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('stats.withAllergy')} value={stats.withAllergy} prefix={<WarningOutlined />} valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic title={t('stats.withInsurance')} value={stats.withInsurance} prefix={<SafetyCertificateOutlined />} valueStyle={{ color: '#1677ff' }} />
          </Card>
        </Col>
      </Row>

      {/* Search & Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 12]} align="middle">
          <Col xs={24} md={8}>
            <Input
              placeholder={t('filters.searchPlaceholder')}
              prefix={<SearchOutlined />}
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              aria-label={tCommon('search')}
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder={t('table.genderColumn')}
              value={genderFilter}
              onChange={setGenderFilter}
              options={[
                { label: t('filters.allGenders'), value: 'all' },
                { label: t('genderOptions.male'), value: 'male' },
                { label: t('genderOptions.female'), value: 'female' },
                { label: t('genderOptions.other'), value: 'other' },
              ]}
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              style={{ width: '100%' }}
              placeholder={t('table.statusColumn')}
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: t('filters.allStatuses'), value: 'all' },
                { label: t('banner.statusActive'), value: 'active' },
                { label: t('banner.statusInactive'), value: 'inactive' },
                { label: t('banner.statusDeceased'), value: 'deceased' },
              ]}
            />
          </Col>
          <Col>
            <Space>
              <span>{t('filters.hasInsurance')}:</span>
              <Switch size="small" checked={hasInsurance} onChange={setHasInsurance} />
            </Space>
          </Col>
          <Col>
            <Space>
              <span>{t('filters.hasAllergy')}:</span>
              <Switch size="small" checked={hasAllergy} onChange={setHasAllergy} />
            </Space>
          </Col>
          {hasActiveFilters && (
            <Col>
              <Button size="small" icon={<ReloadOutlined />} onClick={resetFilters}>
                {t('filters.clearFilters')}
              </Button>
            </Col>
          )}
        </Row>
      </Card>

      {/* Data Table */}
      <Table
        columns={columns}
        dataSource={filteredPatients}
        rowKey="id"
        pagination={{
          ...pagination,
          total: filteredPatients.length,
          showSizeChanger: true,
          showTotal: (total, range) => t('table.paginationTotal', { start: range[0], end: range[1], total }),
          pageSizeOptions: ['10', '20', '50'],
        }}
        onChange={(pag) => setPagination(pag)}
        scroll={{ x: 1400 }}
        size="middle"
        className="bg-white rounded-lg"
        onRow={(record) => ({
          onClick: () => router.push(`/patients/${record.id}`),
          style: { cursor: 'pointer' },
        })}
        rowClassName={(record) =>
          record.allergies.some((a) => a.severity === 'life_threatening')
            ? 'bg-red-50'
            : ''
        }
      />
    </div>
  );
}
