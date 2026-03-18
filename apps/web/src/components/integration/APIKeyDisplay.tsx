'use client';

import React, { useState } from 'react';
import { Typography, Button, Space, Tooltip, message } from 'antd';
import { CopyOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';

const { Text } = Typography;

interface APIKeyDisplayProps {
  keyPrefix: string;
  fullKey?: string;
}

export function APIKeyDisplay({ keyPrefix, fullKey }: APIKeyDisplayProps) {
  const t = useTranslations('integration');
  const [visible, setVisible] = useState(false);

  const displayValue = visible && fullKey ? fullKey : `${keyPrefix}${'*'.repeat(32)}`;

  const handleCopy = async () => {
    const valueToCopy = fullKey ?? keyPrefix;
    await navigator.clipboard.writeText(valueToCopy);
    message.success(t('apiKeys.copiedToClipboard'));
  };

  return (
    <Space size={4}>
      <Text
        code
        style={{
          fontSize: 12,
          fontFamily: '"JetBrains Mono", monospace',
          maxWidth: 240,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: 'inline-block',
          whiteSpace: 'nowrap',
        }}
      >
        {displayValue}
      </Text>
      {fullKey && (
        <Tooltip title={visible ? t('apiKeys.hideKey') : t('apiKeys.showKey')}>
          <Button
            type="text"
            size="small"
            icon={visible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            onClick={() => setVisible(!visible)}
          />
        </Tooltip>
      )}
      <Tooltip title={t('apiKeys.copyKey')}>
        <Button
          type="text"
          size="small"
          icon={<CopyOutlined />}
          onClick={handleCopy}
        />
      </Tooltip>
    </Space>
  );
}
