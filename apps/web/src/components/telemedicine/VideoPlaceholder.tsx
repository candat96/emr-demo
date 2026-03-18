'use client';

import React from 'react';
import { VideoCameraOutlined, AudioMutedOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar } from 'antd';
import { useTranslations } from 'next-intl';

interface VideoPlaceholderProps {
  name?: string;
  isCameraOff?: boolean;
  isMuted?: boolean;
  isPip?: boolean;
  style?: React.CSSProperties;
}

export function VideoPlaceholder({
  name,
  isCameraOff = false,
  isMuted = false,
  isPip = false,
  style,
}: VideoPlaceholderProps) {
  const t = useTranslations('telemedicine.video');

  const baseStyle: React.CSSProperties = isPip
    ? {
        width: 240,
        height: 135,
        borderRadius: 8,
        border: '2px solid rgba(255,255,255,0.3)',
        position: 'absolute',
        bottom: 16,
        right: 16,
        zIndex: 10,
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
      }
    : {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        minHeight: 300,
      };

  return (
    <div
      style={{
        ...baseStyle,
        backgroundColor: '#0F172A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: isPip ? 'absolute' : 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {isCameraOff ? (
        <>
          <Avatar
            size={isPip ? 40 : 80}
            icon={<UserOutlined />}
            style={{ backgroundColor: 'rgba(255,255,255,0.15)', marginBottom: 8 }}
          />
          {!isPip && (
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
              {t('noVideo')}
            </span>
          )}
        </>
      ) : (
        <VideoCameraOutlined
          style={{
            fontSize: isPip ? 28 : 64,
            color: 'rgba(255,255,255,0.2)',
          }}
        />
      )}

      {/* Name overlay */}
      {name && (
        <div
          style={{
            position: 'absolute',
            bottom: isPip ? 4 : 12,
            left: isPip ? 4 : 12,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: isPip ? '2px 6px' : '4px 10px',
            borderRadius: 4,
            backgroundColor: 'rgba(0,0,0,0.6)',
            color: '#fff',
            fontSize: isPip ? 10 : 13,
          }}
        >
          {isMuted && (
            <AudioMutedOutlined style={{ color: '#DC2626', fontSize: isPip ? 10 : 12 }} />
          )}
          {name}
        </div>
      )}
    </div>
  );
}
