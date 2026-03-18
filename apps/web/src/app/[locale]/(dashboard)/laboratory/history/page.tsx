'use client';

import React, { useState, useMemo } from 'react';
import { Card, Select, Space, Typography, Empty, Divider, Row, Col } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { LabReportCard } from '@/components/laboratory/LabReportCard';
import { TrendChart } from '@/components/laboratory/TrendChart';
import { mockLabOrders } from '@/mocks/labOrders';
import type { LabOrder } from '@/types/laboratory';

const { Text, Title } = Typography;

export default function LabHistoryPage() {
  const t = useTranslations('laboratory');
  const tMenu = useTranslations('menu');

  // Get unique patients from orders
  const patients = useMemo(() => {
    const map = new Map<string, { id: string; name: string; mrn: string }>();
    mockLabOrders.forEach((o) => {
      if (!map.has(o.patientId)) {
        map.set(o.patientId, { id: o.patientId, name: o.patientName, mrn: o.patientMrn });
      }
    });
    return Array.from(map.values());
  }, []);

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(patients[0]?.id ?? null);

  const patientOrders = useMemo(() => {
    if (!selectedPatientId) return [];
    return mockLabOrders
      .filter((o) => o.patientId === selectedPatientId && o.status !== 'cancelled')
      .sort((a, b) => new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime());
  }, [selectedPatientId]);

  // Trend data for common tests
  const trendData = useMemo(() => {
    if (!selectedPatientId) return {};
    const trends: Record<string, { date: string; value: number }[]> = {};

    // Gather results across all orders for this patient
    patientOrders.forEach((order) => {
      order.tests.forEach((test) => {
        test.results?.forEach((result) => {
          if (typeof result.value !== 'number') return;
          const key = result.testCode;
          if (!trends[key]) trends[key] = [];
          const trendArr = trends[key]!;
          const dateStr = order.orderedAt.split('T')[0] ?? order.orderedAt;
          trendArr.push({
            date: dateStr.split('-').reverse().slice(0, 2).join('/'),
            value: result.value,
          });

          // Add previous values if available
          if (result.previousValue !== null && result.previousValue !== undefined && typeof result.previousValue === 'number' && result.previousDate) {
            const prevDate = result.previousDate.split('-').reverse().slice(0, 2).join('/');
            const exists = trendArr.some((d) => d.date === prevDate);
            if (!exists) {
              trendArr.push({ date: prevDate, value: result.previousValue });
            }
          }
        });
      });
    });

    // Sort each trend by date
    Object.keys(trends).forEach((key) => {
      trends[key]!.sort((a, b) => a.date.localeCompare(b.date));
    });

    return trends;
  }, [selectedPatientId, patientOrders]);

  // Find reference range for a test
  const getRefRange = (testCode: string) => {
    for (const order of patientOrders) {
      for (const test of order.tests) {
        const result = test.results?.find((r) => r.testCode === testCode);
        if (result) return result.referenceRange;
      }
    }
    return null;
  };

  // Key tests to show trends
  const trendTests = ['HGB', 'GLU', 'HBA1C', 'CRE', 'AST', 'ALT', 'CHOL', 'K', 'CRP'].filter(
    (code) => trendData[code] && trendData[code].length >= 1,
  );

  return (
    <div>
      <PageHeader
        title={t('history.title')}
        breadcrumbs={[
          { title: tMenu('laboratory'), href: '/laboratory' },
          { title: t('history.title') },
        ]}
      />

      {/* Patient Selector */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space>
          <UserOutlined />
          <Text strong>{t('history.selectPatient')}:</Text>
          <Select
            value={selectedPatientId}
            onChange={setSelectedPatientId}
            style={{ width: 320 }}
            showSearch
            optionFilterProp="label"
            placeholder={t('history.selectPatientPlaceholder')}
            options={patients.map((p) => ({
              value: p.id,
              label: `${p.name} (${p.mrn})`,
            }))}
          />
        </Space>
      </Card>

      {!selectedPatientId && (
        <Card>
          <Empty description={t('history.selectPatientFirst')} />
        </Card>
      )}

      {selectedPatientId && (
        <>
          {/* Trend Charts */}
          {trendTests.length > 0 && (
            <Card
              title={t('history.trendCharts')}
              style={{ marginBottom: 16 }}
            >
              <Row gutter={[16, 16]}>
                {trendTests.map((testCode) => {
                  const ref = getRefRange(testCode);
                  const result = patientOrders
                    .flatMap((o) => o.tests)
                    .flatMap((te) => te.results ?? [])
                    .find((r) => r.testCode === testCode);

                  return (
                    <Col key={testCode} xs={24} md={12}>
                      <TrendChart
                        title={result?.testName ?? testCode}
                        data={trendData[testCode] ?? []}
                        unit={result?.unit ?? ''}
                        refLow={ref?.low}
                        refHigh={ref?.high}
                      />
                    </Col>
                  );
                })}
              </Row>
            </Card>
          )}

          {/* Orders Timeline */}
          <Title level={5}>{t('history.orderHistory')}</Title>
          {patientOrders.length === 0 && (
            <Card>
              <Empty description={t('history.noOrders')} />
            </Card>
          )}
          {patientOrders.map((order) => (
            <div key={order.id} style={{ marginBottom: 16 }}>
              <LabReportCard order={order} />
            </div>
          ))}
        </>
      )}
    </div>
  );
}
