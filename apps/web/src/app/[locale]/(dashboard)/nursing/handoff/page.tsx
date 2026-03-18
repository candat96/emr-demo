'use client';

import React, { useState, useMemo } from 'react';
import { Select, Space, Typography, Tabs, Empty } from 'antd';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ShiftHandoffForm } from '@/components/nursing/ShiftHandoffForm';
import { mockShiftHandoffs, mockWards } from '@/mocks/nursingData';
import type { ShiftType } from '@/types/nursing';

const { Text } = Typography;

export default function ShiftHandoffPage() {
  const t = useTranslations('nursing');
  const tCommon = useTranslations('common');

  const [selectedWard, setSelectedWard] = useState('ward-01');

  const filteredHandoffs = useMemo(() => {
    return mockShiftHandoffs.filter((h) => h.wardId === selectedWard);
  }, [selectedWard]);

  return (
    <div>
      <PageHeader
        title={t('handoff.title')}
        breadcrumbs={[
          { title: t('module') },
          { title: t('handoff.title') },
        ]}
      />

      {/* Ward selector */}
      <div style={{ marginBottom: 16 }}>
        <Select
          value={selectedWard}
          onChange={setSelectedWard}
          style={{ minWidth: 200, minHeight: 48 }}
          options={mockWards.map((w) => ({ label: w.name, value: w.id }))}
          aria-label={t('handoff.selectWard')}
        />
      </div>

      {/* Handoffs */}
      <Space direction="vertical" style={{ width: '100%' }} size={16}>
        {filteredHandoffs.length === 0 && (
          <Empty description={tCommon('noData')} />
        )}
        {filteredHandoffs.map((handoff) => (
          <ShiftHandoffForm key={handoff.id} handoff={handoff} />
        ))}
      </Space>
    </div>
  );
}
