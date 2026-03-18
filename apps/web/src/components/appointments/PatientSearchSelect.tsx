'use client';

import React, { useState, useMemo } from 'react';
import { Select, Typography, Space } from 'antd';
import { UserOutlined, PhoneOutlined, IdcardOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { AppointmentPatient } from '@/types/appointment';
import { mockPatients } from '@/mocks/patients';
import { calculateAge } from '@/lib/utils';

const { Text } = Typography;

interface PatientSearchSelectProps {
  value?: string;
  onChange?: (patientId: string, patient: AppointmentPatient) => void;
  placeholder?: string;
}

export function PatientSearchSelect({ value, onChange, placeholder }: PatientSearchSelectProps) {
  const t = useTranslations();
  const [searchText, setSearchText] = useState('');

  const filteredPatients = useMemo(() => {
    if (!searchText) return mockPatients;
    const s = searchText.toLowerCase();
    return mockPatients.filter(
      (p) =>
        p.fullName.toLowerCase().includes(s) ||
        p.mrn.toLowerCase().includes(s) ||
        p.phone.includes(s),
    );
  }, [searchText]);

  return (
    <Select
      showSearch
      value={value}
      placeholder={placeholder ?? t('appointments.patientSearch.placeholder')}
      onSearch={setSearchText}
      onChange={(val) => {
        const patient = mockPatients.find((p) => p.id === val);
        if (patient) onChange?.(val, patient);
      }}
      filterOption={false}
      style={{ width: '100%' }}
      size="large"
      suffixIcon={<UserOutlined />}
      optionLabelProp="label"
      notFoundContent={<Text type="secondary">{t('appointments.patientSearch.notFound')}</Text>}
    >
      {filteredPatients.map((p) => (
        <Select.Option key={p.id} value={p.id} label={p.fullName}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 500 }}>{p.fullName}</div>
              <Space size="middle" style={{ fontSize: 12, color: '#8c8c8c' }}>
                <span><IdcardOutlined /> {p.mrn}</span>
                <span><PhoneOutlined /> {p.phone}</span>
                <span>{calculateAge(p.dateOfBirth)} {t('appointments.age')}</span>
                <span>{p.gender === 'male' ? t('common.male') : t('common.female')}</span>
              </Space>
            </div>
            {p.insuranceNumber && (
              <Text type="success" style={{ fontSize: 11 }}>BHYT</Text>
            )}
          </div>
        </Select.Option>
      ))}
    </Select>
  );
}
