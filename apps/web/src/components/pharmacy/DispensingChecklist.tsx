'use client';

import React, { useState } from 'react';
import { Card, Checkbox, List, Typography, Tag, Button, Space, Alert, message } from 'antd';
import {
  CheckCircleOutlined,
  ScanOutlined,
  UserOutlined,
  MedicineBoxOutlined,
  ExperimentOutlined,
  SendOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { PrescriptionItem } from '@/types/pharmacy';

const { Text, Title } = Typography;

interface DispensingChecklistProps {
  patientName: string;
  items: PrescriptionItem[];
  onConfirm: () => void;
}

export function DispensingChecklist({ patientName, items, onConfirm }: DispensingChecklistProps) {
  const t = useTranslations('pharmacy');
  const [fiveRights, setFiveRights] = useState({
    rightPatient: false,
    rightDrug: false,
    rightDose: false,
    rightRoute: false,
    rightTime: false,
  });
  const [scannedItems, setScannedItems] = useState<Record<string, boolean>>({});

  const allRightsChecked = Object.values(fiveRights).every(Boolean);
  const allScanned = items.every((item) => scannedItems[item.id]);
  const canDispense = allRightsChecked && allScanned;

  const handleScan = (itemId: string) => {
    // Simulate barcode scan
    setTimeout(() => {
      setScannedItems((prev) => ({ ...prev, [itemId]: true }));
      message.success(t('dispensingPage.barcodeVerified'));
    }, 500);
  };

  return (
    <div>
      {/* 5 Rights Checklist */}
      <Card
        title={
          <Space>
            <CheckCircleOutlined style={{ color: allRightsChecked ? '#52c41a' : '#faad14' }} />
            <span>{t('dispensingPage.fiveRights')}</span>
          </Space>
        }
        size="small"
        style={{ marginBottom: 16 }}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <Checkbox
            checked={fiveRights.rightPatient}
            onChange={(e) => setFiveRights((prev) => ({ ...prev, rightPatient: e.target.checked }))}
          >
            <Space>
              <UserOutlined />
              <Text strong>{t('dispensingPage.rightPatient')}:</Text>
              <Text>{patientName}</Text>
            </Space>
          </Checkbox>
          <Checkbox
            checked={fiveRights.rightDrug}
            onChange={(e) => setFiveRights((prev) => ({ ...prev, rightDrug: e.target.checked }))}
          >
            <Space>
              <MedicineBoxOutlined />
              <Text strong>{t('dispensingPage.rightDrug')}</Text>
            </Space>
          </Checkbox>
          <Checkbox
            checked={fiveRights.rightDose}
            onChange={(e) => setFiveRights((prev) => ({ ...prev, rightDose: e.target.checked }))}
          >
            <Space>
              <ExperimentOutlined />
              <Text strong>{t('dispensingPage.rightDose')}</Text>
            </Space>
          </Checkbox>
          <Checkbox
            checked={fiveRights.rightRoute}
            onChange={(e) => setFiveRights((prev) => ({ ...prev, rightRoute: e.target.checked }))}
          >
            <Space>
              <SendOutlined />
              <Text strong>{t('dispensingPage.rightRoute')}</Text>
            </Space>
          </Checkbox>
          <Checkbox
            checked={fiveRights.rightTime}
            onChange={(e) => setFiveRights((prev) => ({ ...prev, rightTime: e.target.checked }))}
          >
            <Space>
              <ClockCircleOutlined />
              <Text strong>{t('dispensingPage.rightTime')}</Text>
            </Space>
          </Checkbox>
        </Space>
      </Card>

      {/* Drug verification list */}
      <Card
        title={
          <Space>
            <ScanOutlined />
            <span>{t('dispensingPage.scanBarcode')}</span>
          </Space>
        }
        size="small"
        style={{ marginBottom: 16 }}
      >
        <List
          dataSource={items}
          renderItem={(item) => (
            <List.Item
              key={item.id}
              actions={[
                scannedItems[item.id] ? (
                  <Tag key="verified" color="success" icon={<CheckCircleOutlined />}>
                    {t('dispensingPage.barcodeVerified')}
                  </Tag>
                ) : (
                  <Button
                    key="scan"
                    size="small"
                    icon={<ScanOutlined />}
                    onClick={() => handleScan(item.id)}
                  >
                    {t('dispensingPage.simulateScan')}
                  </Button>
                ),
              ]}
            >
              <List.Item.Meta
                title={
                  <Text strong>
                    {item.drug.innName} {item.drug.strength}
                  </Text>
                }
                description={
                  <Space>
                    <Text type="secondary">{item.drug.tradeName}</Text>
                    <Text>
                      {t('dispensingPage.prescribed')}: {item.quantity} {item.drug.unitLabel}
                    </Text>
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Card>

      {/* Confirm */}
      {canDispense ? (
        <Alert
          type="success"
          message={t('dispensingPage.allVerified')}
          style={{ marginBottom: 16 }}
        />
      ) : (
        <Alert
          type="warning"
          message={
            !allRightsChecked
              ? t('dispensingPage.fiveRights')
              : t('dispensingPage.scanBarcode')
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <Button
        type="primary"
        size="large"
        block
        disabled={!canDispense}
        icon={<CheckCircleOutlined />}
        onClick={onConfirm}
      >
        {t('dispensingPage.confirmDispense')}
      </Button>
    </div>
  );
}
