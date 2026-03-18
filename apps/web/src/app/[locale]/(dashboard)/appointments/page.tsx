'use client';

import React, { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Button,
  Space,
  Select,
  Typography,
  Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  PlayCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined,
  LoginOutlined,
  EyeOutlined,
  ScheduleOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/components/common/PageHeader';
import { AppointmentStatusTag } from '@/components/appointments/AppointmentStatusTag';
import { AppointmentModal } from '@/components/appointments/AppointmentModal';
import type { Appointment, AppointmentStatus, AppointmentType } from '@/types/appointment';
import { appointmentTypeConfig } from '@/types/appointment';
import { getTodayAppointments, getTodayStats, getHourlyDistribution, getDepartmentDistribution, todayStr } from '@/mocks/appointments';
import { mockDoctors, mockDepartments } from '@/mocks/doctors';
import { calculateAge } from '@/lib/utils';
import { useLocale } from 'next-intl';

const { Text } = Typography;

export default function AppointmentsPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [filterDoctor, setFilterDoctor] = useState<string | undefined>();
  const [filterDept, setFilterDept] = useState<string | undefined>();
  const [filterStatus, setFilterStatus] = useState<AppointmentStatus | undefined>();
  const [filterType, setFilterType] = useState<AppointmentType | undefined>();

  const stats = getTodayStats();
  const hourlyData = getHourlyDistribution(todayStr);
  const deptData = getDepartmentDistribution(todayStr);

  const todayAppointments = useMemo(() => {
    let result = getTodayAppointments();
    if (filterDoctor) result = result.filter((a) => a.doctor.id === filterDoctor);
    if (filterDept) result = result.filter((a) => a.department.id === filterDept);
    if (filterStatus) result = result.filter((a) => a.status === filterStatus);
    if (filterType) result = result.filter((a) => a.type === filterType);
    // Sort by time
    result.sort((a, b) => a.startTime.localeCompare(b.startTime));
    return result;
  }, [filterDoctor, filterDept, filterStatus, filterType]);

  const handleView = (apt: Appointment) => {
    setSelectedAppointment(apt);
    setModalOpen(true);
  };

  const columns: ColumnsType<Appointment> = [
    {
      title: t('appointments.timeColumn'),
      key: 'time',
      width: 110,
      render: (_, record) => (
        <Text strong>
          <ClockCircleOutlined style={{ marginRight: 4 }} />
          {record.startTime} - {record.endTime}
        </Text>
      ),
      sorter: (a, b) => a.startTime.localeCompare(b.startTime),
    },
    {
      title: t('appointments.queueNumberShort'),
      dataIndex: 'queueNumber',
      key: 'queueNumber',
      width: 70,
      align: 'center',
      render: (num: number | undefined) =>
        num ? (
          <Tag color="blue" style={{ fontWeight: 700, fontSize: 14 }}>
            {num}
          </Tag>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: t('appointments.patient'),
      key: 'patient',
      width: 200,
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.patient.fullName}</div>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.patient.mrn} | {calculateAge(record.patient.dateOfBirth)} {t('appointments.age')}
          </Text>
        </div>
      ),
    },
    {
      title: t('appointments.doctor'),
      key: 'doctor',
      width: 180,
      render: (_, record) => (
        <div>
          <div style={{ fontSize: 13 }}>{record.doctor.fullName}</div>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.doctor.specialty}</Text>
        </div>
      ),
    },
    {
      title: t('appointments.department'),
      dataIndex: ['department', 'name'],
      key: 'department',
      width: 130,
    },
    {
      title: t('appointments.room'),
      key: 'room',
      width: 90,
      render: (_, record) => <Tag>{record.room.code}</Tag>,
    },
    {
      title: t('appointments.type'),
      key: 'type',
      width: 120,
      render: (_, record) => {
        const config = appointmentTypeConfig[record.type];
        return <Tag color={config.color}>{t(config.label)}</Tag>;
      },
    },
    {
      title: t('common.status'),
      key: 'status',
      width: 130,
      render: (_, record) => <AppointmentStatusTag status={record.status} />,
    },
    {
      title: t('common.actions'),
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Tooltip title={t('appointments.viewDetail')}>
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            aria-label={t('appointments.viewAppointment', { name: record.patient.fullName })}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('appointments.todayTitle')}
        breadcrumbs={[
          { title: 'Dashboard', href: '/' },
          { title: t('appointments.title') },
        ]}
        extra={
          <Space size="middle">
            <Button
              type="default"
              size="large"
              icon={<CalendarOutlined />}
              href={`/${locale}/appointments/calendar`}
              style={{ fontWeight: 600, height: 44, paddingInline: 20, fontSize: 15 }}
            >
              {t('appointments.calendar')}
            </Button>
            <Button
              type="default"
              size="large"
              icon={<TeamOutlined />}
              href={`/${locale}/appointments/queue`}
              style={{ fontWeight: 600, height: 44, paddingInline: 20, fontSize: 15 }}
            >
              {t('appointments.queue')}
            </Button>
            <Button
              type="default"
              size="large"
              icon={<ScheduleOutlined />}
              href={`/${locale}/appointments/schedules`}
              style={{ fontWeight: 600, height: 44, paddingInline: 20, fontSize: 15 }}
            >
              {t('appointments.schedulesShort')}
            </Button>
          </Space>
        }
        onAdd={() => {
          if (typeof window !== 'undefined') {
            window.location.href = `/${locale}/appointments/new`;
          }
        }}
        addLabel={t('appointments.newAppointment')}
      />

      {/* Stats Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.totalAppointments')}
              value={stats.total}
              prefix={<CalendarOutlined style={{ color: '#1677ff' }} />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.checkedIn')}
              value={stats.checkedIn}
              prefix={<LoginOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.examining')}
              value={stats.inProgress}
              prefix={<PlayCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.completed')}
              value={stats.completed}
              prefix={<CheckCircleOutlined style={{ color: '#8c8c8c' }} />}
              valueStyle={{ color: '#8c8c8c' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.noShow')}
              value={stats.noShow}
              prefix={<WarningOutlined style={{ color: '#fa8c16' }} />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Card size="small">
            <Statistic
              title={t('appointments.stats.cancelled')}
              value={stats.cancelled}
              prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Charts placeholder */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} md={14}>
          <Card title={t('appointments.byHour')} size="small">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 160, padding: '0 8px' }}>
              {hourlyData.map((item) => {
                const maxCount = Math.max(...hourlyData.map((d) => d.count), 1);
                const height = (item.count / maxCount) * 140;
                return (
                  <Tooltip key={item.hour} title={t('appointments.hourTooltip', { hour: item.hour, count: item.count })}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div
                        style={{
                          width: '100%',
                          height,
                          backgroundColor: item.count > 0 ? '#1677ff' : '#f0f0f0',
                          borderRadius: '4px 4px 0 0',
                          transition: 'height 0.3s',
                          minHeight: 2,
                        }}
                      />
                      <Text style={{ fontSize: 10, color: '#8c8c8c' }}>
                        {item.hour.replace(':00', 'h')}
                      </Text>
                    </div>
                  </Tooltip>
                );
              })}
            </div>
          </Card>
        </Col>
        <Col xs={24} md={10}>
          <Card title={t('appointments.byDepartment')} size="small">
            <div style={{ padding: '8px 0' }}>
              {deptData.length > 0 ? (
                deptData
                  .sort((a, b) => b.count - a.count)
                  .map((item) => {
                    const maxCount = Math.max(...deptData.map((d) => d.count), 1);
                    const width = (item.count / maxCount) * 100;
                    return (
                      <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <Text style={{ width: 120, fontSize: 12, textAlign: 'right', flexShrink: 0 }}>
                          {item.name}
                        </Text>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              width: `${width}%`,
                              height: 20,
                              backgroundColor: '#1677ff',
                              borderRadius: 4,
                              display: 'flex',
                              alignItems: 'center',
                              paddingLeft: 8,
                              minWidth: 30,
                            }}
                          >
                            <Text style={{ color: '#fff', fontSize: 11, fontWeight: 500 }}>{item.count}</Text>
                          </div>
                        </div>
                      </div>
                    );
                  })
              ) : (
                <Text type="secondary">{t('common.noData')}</Text>
              )}
            </div>
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <Select
            placeholder={t('appointments.doctor')}
            allowClear
            style={{ width: 200 }}
            value={filterDoctor}
            onChange={setFilterDoctor}
            options={mockDoctors.map((d) => ({ label: d.fullName, value: d.id }))}
          />
          <Select
            placeholder={t('appointments.department')}
            allowClear
            style={{ width: 160 }}
            value={filterDept}
            onChange={setFilterDept}
            options={mockDepartments.map((d) => ({ label: d.name, value: d.id }))}
          />
          <Select
            placeholder={t('common.status')}
            allowClear
            style={{ width: 140 }}
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { label: t('appointments.status.scheduled'), value: 'scheduled' },
              { label: t('appointments.status.confirmed'), value: 'confirmed' },
              { label: t('appointments.status.checkedIn'), value: 'checked_in' },
              { label: t('appointments.status.inProgress'), value: 'in_progress' },
              { label: t('appointments.status.completed'), value: 'completed' },
              { label: t('appointments.status.cancelled'), value: 'cancelled' },
              { label: t('appointments.status.noShow'), value: 'no_show' },
            ]}
          />
          <Select
            placeholder={t('appointments.type')}
            allowClear
            style={{ width: 140 }}
            value={filterType}
            onChange={setFilterType}
            options={[
              { label: t('appointments.type_detail.newVisit'), value: 'new_visit' },
              { label: t('appointments.type_detail.followUp'), value: 'follow_up' },
              { label: t('appointments.type_detail.insuranceVisit'), value: 'insurance' },
              { label: t('appointments.type_detail.serviceVisit'), value: 'service' },
              { label: t('appointments.type_detail.emergency'), value: 'emergency' },
            ]}
          />
          {(filterDoctor || filterDept || filterStatus || filterType) && (
            <Button
              type="link"
              onClick={() => {
                setFilterDoctor(undefined);
                setFilterDept(undefined);
                setFilterStatus(undefined);
                setFilterType(undefined);
              }}
            >
              {t('appointments.clearFilters')}
            </Button>
          )}
        </Space>
      </Card>

      {/* Appointments Table */}
      <Table
        columns={columns}
        dataSource={todayAppointments}
        rowKey="id"
        pagination={{
          pageSize: 15,
          showSizeChanger: true,
          showTotal: (total, range) => t('appointments.paginationTotal', { range0: range[0], range1: range[1], total }),
          pageSizeOptions: ['10', '15', '25', '50'],
        }}
        scroll={{ x: 1200 }}
        size="middle"
        className="bg-white rounded-lg"
      />

      {/* Appointment Detail Modal */}
      <AppointmentModal
        appointment={selectedAppointment}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedAppointment(null);
        }}
      />
    </div>
  );
}
