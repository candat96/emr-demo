'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Input, Button, Avatar, Typography, Space, Tooltip } from 'antd';
import {
  SendOutlined,
  PictureOutlined,
  FileOutlined,
  UserOutlined,
  MedicineBoxOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import type { ChatMessage } from '@/types/telemedicine';

const { Text } = Typography;

interface ChatPanelProps {
  messages: ChatMessage[];
  currentUserId: string;
  onSendMessage?: (content: string) => void;
}

function formatTime(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

export function ChatPanel({ messages, currentUserId, onSendMessage }: ChatPanelProps) {
  const t = useTranslations('telemedicine.chat');
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (trimmed && onSendMessage) {
      onSendMessage(trimmed);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderLeft: '1px solid #f0f0f0',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid #f0f0f0',
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {t('title')}
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {messages.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              color: '#999',
              padding: '40px 0',
              fontSize: 13,
            }}
          >
            {t('noMessages')}
          </div>
        )}
        {messages.map((msg) => {
          const isOwn = msg.senderId === currentUserId;
          const isDoctor = msg.senderRole === 'doctor';
          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: isOwn ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
                gap: 8,
              }}
            >
              <Avatar
                size={28}
                icon={isDoctor ? <MedicineBoxOutlined /> : <UserOutlined />}
                style={{
                  backgroundColor: isDoctor ? '#1677ff' : '#87d068',
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  maxWidth: 280,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isOwn ? 'flex-end' : 'flex-start',
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    color: '#999',
                    marginBottom: 2,
                  }}
                >
                  {msg.senderName}
                </Text>
                <div
                  style={{
                    padding: '8px 12px',
                    borderRadius: 12,
                    backgroundColor: isDoctor ? '#e6f4ff' : '#f5f5f5',
                    fontSize: 13,
                    lineHeight: 1.5,
                    wordBreak: 'break-word',
                  }}
                >
                  {msg.type === 'image' && (
                    <div style={{ marginBottom: 4 }}>
                      <PictureOutlined style={{ marginRight: 4, color: '#1677ff' }} />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {t('imageMessage')}
                      </Text>
                    </div>
                  )}
                  {msg.type === 'file' && (
                    <div style={{ marginBottom: 4 }}>
                      <FileOutlined style={{ marginRight: 4, color: '#1677ff' }} />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {msg.fileName}
                      </Text>
                    </div>
                  )}
                  {msg.content}
                </div>
                <Text style={{ fontSize: 10, color: '#bbb', marginTop: 2 }}>
                  {formatTime(msg.timestamp)}
                </Text>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div
        style={{
          padding: '8px 12px',
          borderTop: '1px solid #f0f0f0',
          display: 'flex',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <Space size={4}>
          <Tooltip title={t('sendImage')}>
            <Button type="text" size="small" icon={<PictureOutlined />} />
          </Tooltip>
          <Tooltip title={t('sendFile')}>
            <Button type="text" size="small" icon={<FileOutlined />} />
          </Tooltip>
        </Space>
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder={t('placeholder')}
          size="small"
          style={{ flex: 1 }}
        />
        <Button
          type="primary"
          size="small"
          icon={<SendOutlined />}
          onClick={handleSend}
          disabled={!inputValue.trim()}
        />
      </div>
    </div>
  );
}
