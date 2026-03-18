'use client';

import React, { useState } from 'react';
import { Input, Empty, Typography } from 'antd';
import { SearchOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { ThreadListItem, MessageChatView } from '@/components/patient-portal/MessageThread';
import { mockMessageThreads } from '@/mocks/patientPortalData';
import type { MessageThread } from '@/types/patientPortal';

const { Text } = Typography;

export default function PatientMessagesPage() {
  const t = useTranslations('patientPortal.messages');
  const [searchText, setSearchText] = useState('');
  const [selectedThread, setSelectedThread] = useState<MessageThread | null>(null);

  const filteredThreads = searchText
    ? mockMessageThreads.filter(
        (th) =>
          th.doctorName.toLowerCase().includes(searchText.toLowerCase()) ||
          th.doctorSpecialty.toLowerCase().includes(searchText.toLowerCase()),
      )
    : mockMessageThreads;

  // Chat view
  if (selectedThread) {
    return (
      <div className="max-w-3xl mx-auto flex flex-col" style={{ height: 'calc(100vh - 120px)' }}>
        <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
          <button
            onClick={() => setSelectedThread(null)}
            className="text-blue-500 bg-transparent border-none cursor-pointer p-2"
            aria-label="Back"
            style={{ minWidth: 44, minHeight: 44 }}
          >
            <ArrowLeftOutlined className="text-lg" />
          </button>
          <div>
            <Text strong className="text-base block">
              {selectedThread.doctorName}
            </Text>
            <Text type="secondary" className="text-sm">
              {selectedThread.doctorSpecialty}
            </Text>
          </div>
        </div>
        <MessageChatView
          thread={selectedThread}
          onSend={(content) => {
            /* handle send */
          }}
        />
      </div>
    );
  }

  // Thread list view
  return (
    <div className="max-w-3xl mx-auto px-4 pb-8">
      <PageHeader title={t('title')} />

      <Input
        prefix={<SearchOutlined />}
        placeholder={t('searchPlaceholder')}
        size="large"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="mb-4 rounded-lg"
        allowClear
        style={{ minHeight: 48, fontSize: 16 }}
      />

      {filteredThreads.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Text type="secondary" className="text-base">
              {t('noThreads')}
            </Text>
          }
        />
      ) : (
        <div className="rounded-xl border border-gray-100 overflow-hidden">
          {filteredThreads.map((thread) => (
            <ThreadListItem
              key={thread.id}
              thread={thread}
              onClick={() => setSelectedThread(thread)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
