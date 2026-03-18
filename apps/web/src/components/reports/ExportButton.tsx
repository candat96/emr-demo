'use client';

import React from 'react';
import { Button, Dropdown, message } from 'antd';
import {
  DownloadOutlined,
  FileExcelOutlined,
  FilePdfOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ExportFormat } from '@/types/reports';

interface ExportButtonProps {
  formats?: ExportFormat[];
  onExport?: (format: ExportFormat) => void;
}

export function ExportButton({
  formats = ['pdf', 'excel', 'csv'],
  onExport,
}: ExportButtonProps) {
  const t = useTranslations('reports');

  const iconMap: Record<ExportFormat, React.ReactNode> = {
    pdf: <FilePdfOutlined />,
    excel: <FileExcelOutlined />,
    csv: <FileTextOutlined />,
  };

  const labelMap: Record<ExportFormat, string> = {
    pdf: t('export.pdf'),
    excel: t('export.excel'),
    csv: t('export.csv'),
  };

  const items = formats.map((fmt) => ({
    key: fmt,
    icon: iconMap[fmt],
    label: labelMap[fmt],
    onClick: () => {
      onExport?.(fmt);
      message.success(t('export.success'));
    },
  }));

  return (
    <Dropdown menu={{ items }} trigger={['click']}>
      <Button icon={<DownloadOutlined />}>{t('export.title')}</Button>
    </Dropdown>
  );
}
