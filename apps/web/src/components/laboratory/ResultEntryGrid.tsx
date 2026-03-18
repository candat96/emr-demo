'use client';

import React, { useState, useCallback } from 'react';
import { Table, InputNumber, Input, Tag, Typography, Space, Tooltip } from 'antd';
import { WarningOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { LabResult, ResultInterpretation } from '@/types/laboratory';
import { calculateInterpretation, INTERPRETATION_COLORS } from '@/types/laboratory';
import { ResultInterpretationBadge } from './ResultInterpretationBadge';

const { Text } = Typography;

interface ResultEntryRow extends LabResult {
  key: string;
}

interface ResultEntryGridProps {
  results: LabResult[];
  editable?: boolean;
  onResultChange?: (resultId: string, value: number | string) => void;
}

export function ResultEntryGrid({ results, editable = false, onResultChange }: ResultEntryGridProps) {
  const t = useTranslations('laboratory');
  const [editedValues, setEditedValues] = useState<Record<string, number | string>>({});

  const handleValueChange = useCallback(
    (resultId: string, value: number | string | null) => {
      if (value === null) return;
      setEditedValues((prev) => ({ ...prev, [resultId]: value }));
      onResultChange?.(resultId, value);
    },
    [onResultChange],
  );

  const getInterpretation = (row: LabResult): ResultInterpretation | null => {
    const val = editedValues[row.id] ?? row.value;
    if (val === null || val === '' || typeof val === 'string') return row.interpretation;
    return calculateInterpretation(Number(val), row.referenceRange);
  };

  const getRowStyle = (interp: ResultInterpretation | null): React.CSSProperties => {
    if (!interp) return {};
    const config = INTERPRETATION_COLORS[interp];
    return { backgroundColor: config.bgColor };
  };

  const dataSource: ResultEntryRow[] = results.map((r) => ({ ...r, key: r.id }));

  const columns = [
    {
      title: t('resultGrid.testName'),
      dataIndex: 'testName',
      key: 'testName',
      width: 200,
      render: (name: string, record: ResultEntryRow) => {
        const interp = getInterpretation(record);
        const isCritical = interp === 'LL' || interp === 'HH';
        return (
          <Space>
            {isCritical && <WarningOutlined style={{ color: '#DC2626' }} />}
            <Text strong={isCritical} style={{ color: isCritical ? '#DC2626' : undefined }}>
              {name}
            </Text>
          </Space>
        );
      },
    },
    {
      title: t('resultGrid.result'),
      dataIndex: 'value',
      key: 'value',
      width: 140,
      render: (_: unknown, record: ResultEntryRow) => {
        const currentValue = editedValues[record.id] ?? record.value;
        const interp = getInterpretation(record);
        const isCritical = interp === 'LL' || interp === 'HH';

        if (editable) {
          return (
            <InputNumber
              value={typeof currentValue === 'number' ? currentValue : undefined}
              onChange={(val) => handleValueChange(record.id, val ?? 0)}
              style={{
                width: '100%',
                borderColor: isCritical ? '#DC2626' : interp === 'H' || interp === 'L' ? '#EA580C' : undefined,
              }}
              status={isCritical ? 'error' : interp === 'H' || interp === 'L' ? 'warning' : undefined}
            />
          );
        }

        return (
          <Text
            strong
            style={{
              color: isCritical
                ? '#DC2626'
                : interp === 'H' || interp === 'L'
                  ? '#EA580C'
                  : undefined,
              fontSize: isCritical ? 15 : 14,
            }}
          >
            {currentValue ?? '-'}
          </Text>
        );
      },
    },
    {
      title: t('resultGrid.unit'),
      dataIndex: 'unit',
      key: 'unit',
      width: 90,
      render: (unit: string) => <Text type="secondary">{unit}</Text>,
    },
    {
      title: t('resultGrid.refRange'),
      key: 'referenceRange',
      width: 150,
      render: (_: unknown, record: ResultEntryRow) => {
        const { low, high } = record.referenceRange;
        if (low === null && high === null) return '-';
        return (
          <Text type="secondary">
            {low ?? ''} - {high ?? ''} {record.unit}
          </Text>
        );
      },
    },
    {
      title: t('resultGrid.flag'),
      key: 'flag',
      width: 120,
      render: (_: unknown, record: ResultEntryRow) => {
        const interp = getInterpretation(record);
        return <ResultInterpretationBadge interpretation={interp} />;
      },
    },
    {
      title: t('resultGrid.previous'),
      key: 'previous',
      width: 130,
      render: (_: unknown, record: ResultEntryRow) => {
        if (record.previousValue === null || record.previousValue === undefined) {
          return <Text type="secondary">-</Text>;
        }
        const delta = record.deltaPercent;
        return (
          <Space direction="vertical" size={0}>
            <Text>{record.previousValue} {record.unit}</Text>
            {delta !== null && delta !== undefined && (
              <Tooltip title={record.previousDate ?? ''}>
                <Text
                  type={delta > 0 ? 'danger' : 'success'}
                  style={{ fontSize: 12 }}
                >
                  {delta > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                  {Math.abs(delta).toFixed(1)}%
                </Text>
              </Tooltip>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <Table
      dataSource={dataSource}
      columns={columns}
      pagination={false}
      size="small"
      bordered
      rowClassName={(record) => {
        const interp = getInterpretation(record);
        if (interp === 'LL' || interp === 'HH') return 'lab-row-critical';
        if (interp === 'H' || interp === 'L') return 'lab-row-abnormal';
        return '';
      }}
      onRow={(record) => ({
        style: getRowStyle(getInterpretation(record)),
      })}
    />
  );
}
