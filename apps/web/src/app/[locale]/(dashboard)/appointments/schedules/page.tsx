'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Card, Select, Space, Row, Col, Statistic, Tag, Typography } from 'antd';
import {
  ScheduleOutlined,
  UserOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/components/common/PageHeader';
import { DoctorScheduleGrid } from '@/components/appointments/DoctorScheduleGrid';
import { mockDoctorSchedules } from '@/mocks/doctors';
import { mockDepartments, mockDoctors } from '@/mocks/doctors';
import { doctorStatusConfig } from '@/types/appointment';

const { Text } = Typography;

export default function SchedulesPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedDeptId, setSelectedDeptId] = useState<string | undefined>();

  const filteredSchedules = selectedDeptId
    ? mockDoctorSchedules.filter((s) => {
        const doc = mockDoctors.find((d) => d.id === s.doctorId);
        return doc?.departmentId === selectedDeptId;
      })
    : mockDoctorSchedules;

  // Stats
  const totalDoctors = mockDoctors.length;
  const workingToday = mockDoctors.filter(
    (d) => d.status !== 'off_duty' && d.status !== 'on_leave',
  ).length;
  const onLeave = mockDoctors.filter((d) => d.status === 'on_leave').length;

  return (
    <div>
      <PageHeader
        title={t('appointments.schedule.doctorSchedule')}
        breadcrumbs={[
          { title: 'Dashboard', href: '/' },
          { title: t('appointments.title'), href: `/${locale}/appointments` },
          { title: t('appointments.schedules') },
        ]}
      />

      {/* Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={8}>
          <Card size="small">
            <Statistic
              title={t('appointments.schedule.totalDoctors')}
              value={totalDoctors}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col xs={8}>
          <Card size="small">
            <Statistic
              title={t('appointments.schedule.workingToday')}
              value={workingToday}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={8}>
          <Card size="small">
            <Statistic
              title={t('appointments.schedule.onLeave')}
              value={onLeave}
              prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: onLeave > 0 ? '#ff4d4f' : undefined }}
            />
          </Card>
        </Col>
      </Row>

      {/* Doctor status overview */}
      <Card title={t('appointments.schedule.doctorStatusToday')} size="small" style={{ marginBottom: 16 }}>
        <Row gutter={[12, 12]}>
          {mockDoctors.map((doc) => {
            const statusCfg = doctorStatusConfig[doc.status];
            return (
              <Col key={doc.id} xs={12} sm={8} md={6}>
                <div
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #f0f0f0',
                    borderRadius: 8,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{doc.fullName}</div>
                    <Text type="secondary" style={{ fontSize: 11 }}>{doc.specialty}</Text>
                  </div>
                  <Tag color={statusCfg.color} style={{ margin: 0, fontSize: 11 }}>
                    {t(statusCfg.label)}
                  </Tag>
                </div>
              </Col>
            );
          })}
        </Row>
      </Card>

      {/* Schedule Grid */}
      <Card
        title={
          <Space>
            <ScheduleOutlined />
            <span>{t('appointments.schedule.weekSchedule')}</span>
          </Space>
        }
        extra={
          <Select
            placeholder={t('appointments.queue_detail.allDepartments')}
            allowClear
            style={{ width: 200 }}
            value={selectedDeptId}
            onChange={setSelectedDeptId}
            options={mockDepartments.map((d) => ({ label: d.name, value: d.id }))}
          />
        }
      >
        <DoctorScheduleGrid schedules={filteredSchedules} />
      </Card>
    </div>
  );
}
