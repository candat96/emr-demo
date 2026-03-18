'use client';

import React from 'react';
import { Button, Tooltip, Popconfirm } from 'antd';
import {
  AudioOutlined,
  AudioMutedOutlined,
  VideoCameraOutlined,
  VideoCameraAddOutlined,
  DesktopOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';

interface VideoControlsProps {
  isMicOn: boolean;
  isCameraOn: boolean;
  isScreenSharing: boolean;
  onToggleMic: () => void;
  onToggleCamera: () => void;
  onToggleScreenShare: () => void;
  onEndCall: () => void;
}

export function VideoControls({
  isMicOn,
  isCameraOn,
  isScreenSharing,
  onToggleMic,
  onToggleCamera,
  onToggleScreenShare,
  onEndCall,
}: VideoControlsProps) {
  const t = useTranslations('telemedicine.video');

  const btnStyle: React.CSSProperties = {
    width: 48,
    height: 48,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    fontSize: 20,
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '12px 24px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        borderRadius: 32,
      }}
    >
      {/* Mic toggle */}
      <Tooltip title={isMicOn ? t('micOff') : t('micOn')}>
        <Button
          shape="circle"
          style={{
            ...btnStyle,
            backgroundColor: isMicOn ? 'rgba(255,255,255,0.1)' : '#DC2626',
            color: '#fff',
          }}
          icon={isMicOn ? <AudioOutlined /> : <AudioMutedOutlined />}
          onClick={onToggleMic}
        />
      </Tooltip>

      {/* Camera toggle */}
      <Tooltip title={isCameraOn ? t('cameraOff') : t('cameraOn')}>
        <Button
          shape="circle"
          style={{
            ...btnStyle,
            backgroundColor: isCameraOn ? 'rgba(255,255,255,0.1)' : '#DC2626',
            color: '#fff',
          }}
          icon={isCameraOn ? <VideoCameraOutlined /> : <VideoCameraAddOutlined />}
          onClick={onToggleCamera}
        />
      </Tooltip>

      {/* Screen share */}
      <Tooltip title={isScreenSharing ? t('stopScreenShare') : t('screenShare')}>
        <Button
          shape="circle"
          style={{
            ...btnStyle,
            backgroundColor: isScreenSharing ? '#2563EB' : 'rgba(255,255,255,0.1)',
            color: '#fff',
          }}
          icon={<DesktopOutlined />}
          onClick={onToggleScreenShare}
        />
      </Tooltip>

      {/* End call */}
      <Popconfirm
        title={t('endCallConfirm')}
        onConfirm={onEndCall}
        okText={t('endCall')}
        okButtonProps={{ danger: true }}
      >
        <Tooltip title={t('endCall')}>
          <Button
            shape="circle"
            danger
            style={{
              ...btnStyle,
              backgroundColor: '#DC2626',
              color: '#fff',
              marginLeft: 12,
            }}
            icon={<PhoneOutlined style={{ transform: 'rotate(135deg)' }} />}
          />
        </Tooltip>
      </Popconfirm>
    </div>
  );
}
