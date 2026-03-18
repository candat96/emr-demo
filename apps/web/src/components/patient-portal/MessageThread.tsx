'use client';

import React, { useState } from 'react';
import { Card, Input, Button, Avatar, Typography, Alert, List, Badge } from 'antd';
import {
  SendOutlined,
  PaperClipOutlined,
  UserOutlined,
  MedicineBoxOutlined,
  CheckOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type {
  MessageThread as MessageThreadType,
  PatientMessage,
  MessageStatus,
} from '@/types/patientPortal';

const { Text } = Typography;

// ---- Thread list item ----

interface ThreadListItemProps {
  thread: MessageThreadType;
  onClick?: (id: string) => void;
}

export function ThreadListItem({ thread, onClick }: ThreadListItemProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
      onClick={() => onClick?.(thread.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.(thread.id);
      }}
      style={{ minHeight: 64 }}
    >
      <Badge count={thread.unreadCount} size="small">
        <Avatar size={48} icon={<MedicineBoxOutlined />} />
      </Badge>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <Text strong className="text-base">
            {thread.doctorName}
          </Text>
          <Text type="secondary" className="text-xs">
            {new Date(thread.lastMessageTime).toLocaleDateString('vi-VN')}
          </Text>
        </div>
        <Text type="secondary" className="text-sm block truncate">
          {thread.doctorSpecialty}
        </Text>
        <Text
          className="text-sm block truncate"
          type={thread.unreadCount > 0 ? undefined : 'secondary'}
          strong={thread.unreadCount > 0}
        >
          {thread.lastMessage}
        </Text>
      </div>
    </div>
  );
}

// ---- Full chat view ----

interface MessageChatViewProps {
  thread: MessageThreadType;
  onSend?: (content: string) => void;
}

function MessageStatusIcon({ status }: { status: MessageStatus }) {
  const t = useTranslations('patientPortal.messages');
  if (status === 'read') {
    return (
      <span className="text-blue-500 text-xs flex items-center gap-1">
        <CheckCircleOutlined /> {t('messageRead')}
      </span>
    );
  }
  if (status === 'delivered') {
    return (
      <span className="text-gray-400 text-xs flex items-center gap-1">
        <CheckOutlined /><CheckOutlined style={{ marginLeft: -8 }} /> {t('messageDelivered')}
      </span>
    );
  }
  return (
    <span className="text-gray-400 text-xs flex items-center gap-1">
      <CheckOutlined /> {t('messageSent')}
    </span>
  );
}

export function MessageChatView({ thread, onSend }: MessageChatViewProps) {
  const t = useTranslations('patientPortal.messages');
  const [inputValue, setInputValue] = useState('');
  const [disclaimerVisible, setDisclaimerVisible] = useState(true);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSend?.(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Disclaimer */}
      {disclaimerVisible && (
        <Alert
          message={t('disclaimer')}
          type="warning"
          showIcon
          closable
          onClose={() => setDisclaimerVisible(false)}
          closeText={t('dismissDisclaimer')}
          className="mx-4 mt-2 rounded-lg"
        />
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {thread.messages.map((msg) => {
          const isPatient = msg.sender === 'patient';
          return (
            <div
              key={msg.id}
              className={`flex ${isPatient ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${isPatient ? 'order-1' : ''}`}>
                {!isPatient && (
                  <div className="flex items-center gap-2 mb-1">
                    <Avatar size={28} icon={<MedicineBoxOutlined />} />
                    <Text type="secondary" className="text-xs">
                      {msg.senderName}
                    </Text>
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-base ${
                    isPatient
                      ? 'bg-blue-500 text-white rounded-br-md'
                      : 'bg-gray-100 text-gray-900 rounded-bl-md'
                  }`}
                  style={{ minHeight: 44 }}
                >
                  {msg.content}
                </div>
                <div className={`flex items-center gap-2 mt-1 ${isPatient ? 'justify-end' : ''}`}>
                  <Text type="secondary" className="text-xs">
                    {new Date(msg.timestamp).toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                  {isPatient && <MessageStatusIcon status={msg.status} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Remaining messages */}
      <div className="text-center py-1">
        <Text type="secondary" className="text-xs">
          {t('remainingToday', { remaining: 7, total: 10 })}
        </Text>
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-2 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <Button
            icon={<PaperClipOutlined />}
            type="text"
            size="large"
            aria-label={t('attach')}
            style={{ minWidth: 48, minHeight: 48 }}
          />
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t('inputPlaceholder')}
            size="large"
            onPressEnter={handleSend}
            className="rounded-full"
            style={{ minHeight: 48, fontSize: 16 }}
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            size="large"
            onClick={handleSend}
            disabled={!inputValue.trim()}
            aria-label={t('send')}
            style={{ minWidth: 48, minHeight: 48 }}
          />
        </div>
      </div>
    </div>
  );
}
