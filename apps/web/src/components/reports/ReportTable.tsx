'use client';

import React from 'react';
import { Table, Button, Space, Tooltip } from 'antd';
import { FileExcelOutlined, FilePdfOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ColumnsType } from 'antd/es/table';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface ReportTableProps<T extends Record<string, any>> {
  columns: ColumnsType<T>;
  dataSource: T[];
  title?: string;
  showExport?: boolean;
  pagination?: boolean;
  size?: 'small' | 'middle' | 'large';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ReportTable<T extends Record<string, any>>({
  columns,
  dataSource,
  title,
  showExport = true,
  pagination = false,
  size = 'middle',
}: ReportTableProps<T>) {
  const t = useTranslations('reports');

  return (
    <div>
      {(title || showExport) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          {title && <span style={{ fontWeight: 600, fontSize: 15 }}>{title}</span>}
          {showExport && (
            <Space>
              <Tooltip title={t('export.excel')}>
                <Button
                  icon={<FileExcelOutlined />}
                  size="small"
                  onClick={() => {
                    /* demo only */
                  }}
                >
                  Excel
                </Button>
              </Tooltip>
              <Tooltip title={t('export.pdf')}>
                <Button
                  icon={<FilePdfOutlined />}
                  size="small"
                  onClick={() => {
                    /* demo only */
                  }}
                >
                  PDF
                </Button>
              </Tooltip>
            </Space>
          )}
        </div>
      )}
      <Table<T>
        columns={columns}
        dataSource={dataSource}
        pagination={pagination ? { pageSize: 10 } : false}
        size={size}
        bordered
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
}
