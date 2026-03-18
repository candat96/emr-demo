'use client';

import React from 'react';
import { Typography, Space } from 'antd';
import { PictureOutlined, ExpandOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';

const { Text, Title } = Typography;

interface DicomViewerPlaceholderProps {
  studyInstanceUid?: string;
  height?: number | string;
}

export function DicomViewerPlaceholder({ studyInstanceUid, height = 500 }: DicomViewerPlaceholderProps) {
  const t = useTranslations('imaging');

  return (
    <div
      style={{
        height,
        backgroundColor: '#000000',
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #333',
        position: 'relative',
      }}
      role="img"
      aria-label={t('viewer.title')}
    >
      <PictureOutlined style={{ fontSize: 64, color: '#555' }} />
      <Title level={4} style={{ color: '#888', marginTop: 16 }}>
        {t('viewer.title')}
      </Title>
      <Text style={{ color: '#666' }}>
        {t('viewer.placeholder')}
      </Text>
      {studyInstanceUid && (
        <Text style={{ color: '#555', fontSize: 11, marginTop: 8 }} copyable>
          Study UID: {studyInstanceUid}
        </Text>
      )}
      {/* Corner overlays simulation */}
      <div style={{ position: 'absolute', top: 12, left: 12 }}>
        <Text style={{ color: '#ccc', fontSize: 11 }}>W: 400 L: 40</Text>
      </div>
      <div style={{ position: 'absolute', top: 12, right: 12 }}>
        <ExpandOutlined style={{ color: '#888', fontSize: 20, cursor: 'pointer' }} />
      </div>
      <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
        <Text style={{ color: '#ccc', fontSize: 11 }}>Im: 1/1 | Zoom: 100%</Text>
      </div>
    </div>
  );
}
