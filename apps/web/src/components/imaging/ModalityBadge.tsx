'use client';

import React from 'react';
import { Tag } from 'antd';
import {
  ScanOutlined,
  AppstoreOutlined,
  AimOutlined,
  RadarChartOutlined,
  HeartOutlined,
  ExperimentOutlined,
  VideoCameraOutlined,
  BranchesOutlined,
} from '@ant-design/icons';
import type { Modality } from '@/types/imaging';
import { MODALITY_CONFIG } from '@/types/imaging';

const modalityIcons: Record<Modality, React.ReactNode> = {
  xray: <ScanOutlined />,
  ct: <AppstoreOutlined />,
  mri: <AimOutlined />,
  ultrasound: <RadarChartOutlined />,
  mammography: <HeartOutlined />,
  pet_ct: <ExperimentOutlined />,
  fluoroscopy: <VideoCameraOutlined />,
  angiography: <BranchesOutlined />,
};

interface ModalityBadgeProps {
  modality: Modality;
  showLabel?: boolean;
}

export function ModalityBadge({ modality, showLabel = true }: ModalityBadgeProps) {
  const config = MODALITY_CONFIG[modality];
  const icon = modalityIcons[modality];

  return (
    <Tag
      icon={icon}
      style={{
        color: config.color,
        backgroundColor: config.bgColor,
        borderColor: config.color,
        fontWeight: 600,
      }}
    >
      {showLabel ? config.labelVi : null}
    </Tag>
  );
}
