'use client';

import React from 'react';
import { Tag } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { MessageDirection } from '@/types/integration';

interface MessageDirectionTagProps {
  direction: MessageDirection;
}

export function MessageDirectionTag({ direction }: MessageDirectionTagProps) {
  const t = useTranslations('integration');

  if (direction === 'outbound') {
    return (
      <Tag icon={<ArrowUpOutlined />} color="blue">
        {t('messageDirection.outbound')}
      </Tag>
    );
  }

  return (
    <Tag icon={<ArrowDownOutlined />} color="green">
      {t('messageDirection.inbound')}
    </Tag>
  );
}
