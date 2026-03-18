'use client';

import React from 'react';
import { Row, Col, Card, Typography, Tag, Progress } from 'antd';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '@/components/common/PageHeader';
import {
  SimpleBarChart,
  ReportTable,
  DateRangeSelector,
  ExportButton,
  KPICardComponent,
} from '@/components/reports';
import {
  waitTimeByDepartment,
  bedOccupancy,
  hourlyVisits,
  doctorPerformance,
} from '@/mocks/reportData';
import type {
  WaitTimeByDepartment,
  BedOccupancy,
  DoctorPerformance,
  KPICard,
} from '@/types/reports';

const { Title } = Typography;

const DAY_NAMES = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function HeatmapChart({
  data,
  dayLabels,
}: {
  data: { hour: number; dayOfWeek: number; count: number }[];
  dayLabels: string[];
}) {
  const maxCount = Math.max(...data.map((d) => d.count));
  const hours = Array.from(new Set(data.map((d) => d.hour))).sort((a, b) => a - b);
  const days = Array.from(new Set(data.map((d) => d.dayOfWeek))).sort((a, b) => a - b);

  const getColor = (count: number) => {
    const ratio = maxCount > 0 ? count / maxCount : 0;
    if (ratio < 0.2) return '#f0f5ff';
    if (ratio < 0.4) return '#bae0ff';
    if (ratio < 0.6) return '#69b1ff';
    if (ratio < 0.8) return '#1677ff';
    return '#0958d9';
  };

  const cellSize = 36;

  return (
    <div style={{ overflowX: 'auto' }}>
      <div style={{ display: 'inline-block' }}>
        {/* Header row: hours */}
        <div style={{ display: 'flex', marginLeft: 40, marginBottom: 4 }}>
          {hours.map((h) => (
            <div
              key={h}
              style={{
                width: cellSize,
                textAlign: 'center',
                fontSize: 11,
                color: '#8c8c8c',
              }}
            >
              {h}h
            </div>
          ))}
        </div>

        {/* Rows: days */}
        {days.map((day) => (
          <div key={day} style={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
            <span style={{ width: 36, fontSize: 12, color: '#595959', textAlign: 'right', paddingRight: 4 }}>
              {dayLabels[day]}
            </span>
            {hours.map((hour) => {
              const cell = data.find((d) => d.dayOfWeek === day && d.hour === hour);
              const count = cell?.count ?? 0;
              return (
                <div
                  key={`${day}-${hour}`}
                  style={{
                    width: cellSize,
                    height: 28,
                    background: getColor(count),
                    borderRadius: 3,
                    margin: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    color: count / maxCount > 0.6 ? '#fff' : '#595959',
                    cursor: 'default',
                  }}
                  title={`${dayLabels[day]} ${hour}h: ${count}`}
                >
                  {count}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OperationalReportPage() {
  const t = useTranslations('reports');

  const operationalKPIs: KPICard[] = [
    {
      id: 'avg-wait',
      title: 'operational.avgWaitTime',
      value: 25,
      previousValue: 28,
      suffix: t('operational.minutes'),
      trend: 'down',
      changePercent: -10.7,
      color: '#52c41a',
    },
    {
      id: 'bed-usage',
      title: 'operational.bedUsage',
      value: 85,
      previousValue: 82,
      suffix: '%',
      trend: 'up',
      changePercent: 3.7,
      color: '#fa8c16',
    },
    {
      id: 'total-visits',
      title: 'operational.totalVisitsMonth',
      value: 8650,
      previousValue: 7920,
      trend: 'up',
      changePercent: 9.2,
      color: '#1677ff',
    },
    {
      id: 'doc-avg-visits',
      title: 'operational.avgVisitsPerDoctor',
      value: 148,
      previousValue: 142,
      trend: 'up',
      changePercent: 4.2,
      color: '#722ed1',
    },
  ];

  // Wait time chart data
  const waitTimeChartData = waitTimeByDepartment.map((d) => ({
    label: d.department,
    value: d.avgWaitMinutes,
    color: d.avgWaitMinutes > d.target ? '#ff4d4f' : '#52c41a',
  }));

  // Table columns
  const waitTimeColumns: ColumnsType<WaitTimeByDepartment & { key: string }> = [
    { title: t('operational.department'), dataIndex: 'department', key: 'department' },
    {
      title: t('operational.avgWaitMinutes'),
      dataIndex: 'avgWaitMinutes',
      key: 'avgWaitMinutes',
      align: 'right',
      sorter: (a, b) => a.avgWaitMinutes - b.avgWaitMinutes,
      render: (v: number, record) => {
        const color = v > record.target ? 'red' : 'green';
        return <Tag color={color}>{v} {t('operational.minutes')}</Tag>;
      },
    },
    {
      title: t('operational.target'),
      dataIndex: 'target',
      key: 'target',
      align: 'right',
      render: (v: number) => `${v} ${t('operational.minutes')}`,
    },
  ];

  const bedColumns: ColumnsType<BedOccupancy & { key: string }> = [
    { title: t('operational.department'), dataIndex: 'department', key: 'department' },
    {
      title: t('operational.totalBeds'),
      dataIndex: 'total',
      key: 'total',
      align: 'right',
    },
    {
      title: t('operational.occupied'),
      dataIndex: 'occupied',
      key: 'occupied',
      align: 'right',
    },
    {
      title: t('operational.occupancyRate'),
      dataIndex: 'rate',
      key: 'rate',
      width: 180,
      render: (v: number) => (
        <Progress
          percent={v}
          size="small"
          strokeColor={v > 90 ? '#ff4d4f' : v > 75 ? '#faad14' : '#52c41a'}
          format={(p) => `${p?.toFixed(1)}%`}
        />
      ),
    },
  ];

  const doctorColumns: ColumnsType<DoctorPerformance & { key: string }> = [
    {
      title: '#',
      key: 'index',
      width: 50,
      align: 'center',
      render: (_v, _r, idx) => idx + 1,
    },
    { title: t('operational.doctorName'), dataIndex: 'name', key: 'name' },
    { title: t('operational.department'), dataIndex: 'department', key: 'department' },
    {
      title: t('operational.visits'),
      dataIndex: 'visits',
      key: 'visits',
      align: 'right',
      sorter: (a, b) => a.visits - b.visits,
    },
    {
      title: t('operational.avgConsultMinutes'),
      dataIndex: 'avgConsultTime',
      key: 'avgConsultTime',
      align: 'right',
      render: (v: number) => `${v} ${t('operational.minutes')}`,
    },
    {
      title: t('operational.retentionRate'),
      dataIndex: 'retentionRate',
      key: 'retentionRate',
      align: 'right',
      render: (v: number) => `${v}%`,
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('operational.title')}
        breadcrumbs={[
          { title: t('title'), href: '/reports' },
          { title: t('operational.title') },
        ]}
        extra={<ExportButton />}
      />

      <Card size="small" style={{ marginBottom: 16 }}>
        <DateRangeSelector />
      </Card>

      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {operationalKPIs.map((kpi) => (
          <Col xs={24} sm={12} lg={6} key={kpi.id}>
            <KPICardComponent kpi={kpi} label={t(kpi.title)} />
          </Col>
        ))}
      </Row>

      {/* Wait time + Bed occupancy */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('operational.waitTimeByDept')}</Title>}>
            <SimpleBarChart
              data={waitTimeChartData}
              horizontal
              formatValue={(v) => `${v} ${t('operational.minutes')}`}
            />
            <div style={{ marginTop: 16 }}>
              <ReportTable
                columns={waitTimeColumns}
                dataSource={waitTimeByDepartment.map((d) => ({ ...d, key: d.department }))}
                showExport={false}
                size="small"
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('operational.bedOccupancy')}</Title>}>
            <ReportTable
              columns={bedColumns}
              dataSource={bedOccupancy.map((d) => ({ ...d, key: d.department }))}
              showExport={false}
            />
          </Card>
        </Col>
      </Row>

      {/* Heatmap + Doctor performance */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('operational.visitsByHour')}</Title>}>
            <HeatmapChart
              data={hourlyVisits}
              dayLabels={DAY_NAMES}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title={<Title level={5} style={{ margin: 0 }}>{t('operational.doctorPerformance')}</Title>}>
            <ReportTable
              columns={doctorColumns}
              dataSource={doctorPerformance.map((d) => ({ ...d, key: d.id }))}
              showExport={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
