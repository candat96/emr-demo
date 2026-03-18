'use client';

import React, { useState, useCallback } from 'react';
import { Card, Button, Space, Typography, Progress, Alert } from 'antd';
import {
  VideoCameraOutlined,
  AudioOutlined,
  SoundOutlined,
  WifiOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  LoadingOutlined,
  QuestionCircleOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { TechCheckResult, TechCheckItemStatus } from '@/types/telemedicine';

const { Title, Text } = Typography;

interface TechCheckPanelProps {
  result: TechCheckResult;
  onRetry?: () => void;
  onContinue?: () => void;
  onStartCheck?: () => void;
}

interface CheckItemConfig {
  key: keyof Pick<TechCheckResult, 'camera' | 'microphone' | 'speaker' | 'internet'>;
  icon: React.ReactNode;
  labelKey: 'camera' | 'microphone' | 'speaker' | 'internet';
}

const checkItems: CheckItemConfig[] = [
  { key: 'camera', icon: <VideoCameraOutlined />, labelKey: 'camera' },
  { key: 'microphone', icon: <AudioOutlined />, labelKey: 'microphone' },
  { key: 'speaker', icon: <SoundOutlined />, labelKey: 'speaker' },
  { key: 'internet', icon: <WifiOutlined />, labelKey: 'internet' },
];

function getStatusIcon(status: TechCheckItemStatus): React.ReactNode {
  switch (status) {
    case 'passed':
      return <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 24 }} />;
    case 'failed':
      return <CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: 24 }} />;
    case 'checking':
      return <LoadingOutlined style={{ color: '#1677ff', fontSize: 24 }} />;
    default:
      return <QuestionCircleOutlined style={{ color: '#d9d9d9', fontSize: 24 }} />;
  }
}

function getStatusColor(status: TechCheckItemStatus): string {
  switch (status) {
    case 'passed':
      return '#f6ffed';
    case 'failed':
      return '#fff2f0';
    case 'checking':
      return '#e6f4ff';
    default:
      return '#fafafa';
  }
}

export function TechCheckPanel({
  result,
  onRetry,
  onContinue,
  onStartCheck,
}: TechCheckPanelProps) {
  const t = useTranslations('telemedicine.techCheckPage');

  const passedCount = checkItems.filter((item) => result[item.key] === 'passed').length;
  const totalCount = checkItems.length;
  const allPassed = passedCount === totalCount;
  const hasFailure = checkItems.some((item) => result[item.key] === 'failed');

  const statusLabelKey = (status: TechCheckItemStatus): string => {
    switch (status) {
      case 'passed':
        return 'passed';
      case 'failed':
        return 'failed';
      case 'checking':
        return 'checking';
      default:
        return 'notChecked';
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Title level={4}>{t('title')}</Title>
        <Text type="secondary">{t('subtitle')}</Text>
      </div>

      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {checkItems.map((item) => {
          const status = result[item.key];
          return (
            <Card
              key={item.key}
              size="small"
              style={{
                backgroundColor: getStatusColor(status),
                borderColor: status === 'failed' ? '#ffccc7' : undefined,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div style={{ fontSize: 28, color: '#595959', width: 36, textAlign: 'center' }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <Text strong>{t(item.labelKey)}</Text>
                  {item.key === 'internet' && result.internetSpeed !== undefined && (
                    <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                      {result.internetSpeed} {t('mbps')}
                    </Text>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Text
                    style={{
                      fontSize: 13,
                      color:
                        status === 'passed'
                          ? '#52c41a'
                          : status === 'failed'
                            ? '#ff4d4f'
                            : '#999',
                    }}
                  >
                    {t(statusLabelKey(status))}
                  </Text>
                  {getStatusIcon(status)}
                </div>
              </div>
            </Card>
          );
        })}
      </Space>

      {/* Progress */}
      <div style={{ marginTop: 24 }}>
        <Progress
          percent={Math.round((passedCount / totalCount) * 100)}
          status={hasFailure ? 'exception' : allPassed ? 'success' : 'active'}
          format={() => `${passedCount}/${totalCount}`}
        />
      </div>

      {/* Overall status message */}
      {result.overallStatus !== 'not_checked' && (
        <Alert
          style={{ marginTop: 16 }}
          type={allPassed ? 'success' : 'warning'}
          message={allPassed ? t('allPassed') : t('hasIssues')}
          description={allPassed ? t('readyMessage') : t('fixIssues')}
          showIcon
        />
      )}

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24 }}>
        {result.overallStatus === 'not_checked' ? (
          <Button type="primary" size="large" onClick={onStartCheck}>
            {t('startCheck')}
          </Button>
        ) : (
          <>
            <Button icon={<ReloadOutlined />} onClick={onRetry}>
              {t('retry')}
            </Button>
            <Button
              type="primary"
              size="large"
              disabled={hasFailure}
              onClick={onContinue}
            >
              {t('continue')}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
