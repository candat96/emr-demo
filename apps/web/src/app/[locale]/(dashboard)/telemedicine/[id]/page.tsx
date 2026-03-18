'use client';

import React, { useState, useMemo } from 'react';
import { Card, Tag, Button, Tabs, Typography, Space, Badge, Tooltip, message, Alert } from 'antd';
import {
  WarningOutlined,
  UserOutlined,
  FileTextOutlined,
  MedicineBoxOutlined,
  ExperimentOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { VideoPlaceholder } from '@/components/telemedicine/VideoPlaceholder';
import { VideoControls } from '@/components/telemedicine/VideoControls';
import { CallTimer } from '@/components/telemedicine/CallTimer';
import { ConnectionQualityBar } from '@/components/telemedicine/ConnectionQualityBar';
import { ChatPanel } from '@/components/telemedicine/ChatPanel';
import {
  getSessionById,
  getChatMessagesBySession,
  mockChatMessages,
} from '@/mocks/telemedicineData';
import type { ChatMessage } from '@/types/telemedicine';

const { Text, Title } = Typography;

export default function VideoConsultationPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('telemedicine');
  const tVideo = useTranslations('telemedicine.video');
  const tRecording = useTranslations('telemedicine.recording');
  const tStatus = useTranslations('telemedicine.status');

  const sessionId = params.id as string;
  const session = getSessionById(sessionId);

  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    getChatMessagesBySession(sessionId)
  );

  const handleEndCall = () => {
    message.success(t('status.completed'));
    router.push('/telemedicine');
  };

  const handleSendMessage = (content: string) => {
    const newMsg: ChatMessage = {
      id: `msg-new-${Date.now()}`,
      sessionId,
      senderId: session?.doctor.id ?? 'doc-01',
      senderName: session?.doctor.fullName ?? '',
      senderRole: 'doctor',
      type: 'text',
      content,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  if (!session) {
    return (
      <div style={{ padding: 24 }}>
        <Alert type="error" message={t('session.noSessions')} showIcon />
        <Button
          style={{ marginTop: 16 }}
          onClick={() => router.push('/telemedicine')}
        >
          {t('dashboard')}
        </Button>
      </div>
    );
  }

  const patient = session.patient;
  const doctor = session.doctor;
  const isActive = session.status === 'in_progress' || session.status === 'waiting';
  const startedAt = session.startedAt ?? session.scheduledAt;

  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      {/* Patient Banner - sticky */}
      <div
        style={{
          padding: '8px 16px',
          backgroundColor: '#fff',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
        role="banner"
        aria-label={patient.fullName}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div>
            <Text strong style={{ fontSize: 16 }}>{patient.fullName}</Text>
            <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#999' }}>
              <span>{tVideo('mrn')}: {patient.mrn}</span>
              <span>
                {patient.gender === 'male' ? 'Nam' : 'N\u1eef'} |{' '}
                {new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()}{' '}
                {tVideo('age')}
              </span>
              <span>{patient.phone}</span>
            </div>
          </div>

          {/* Allergies */}
          {patient.allergies.length > 0 ? (
            <Tag color="red" icon={<WarningOutlined />}>
              {tVideo('allergies')}: {patient.allergies.join(', ')}
            </Tag>
          ) : (
            <Tag color="green">{tVideo('noAllergies')}</Tag>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {session.isRecording && (
            <Badge status="processing" color="red" text={tRecording('indicator')} />
          )}
          <Tag color={session.status === 'in_progress' ? 'green' : 'blue'}>
            {tStatus(session.status)}
          </Tag>
          <Text type="secondary">{doctor.fullName}</Text>
          <Text type="secondary">| {session.department}</Text>
        </div>
      </div>

      {/* Main workspace: 2 columns */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left: Video area (70%) */}
        <div
          style={{
            flex: 7,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#0F172A',
            position: 'relative',
          }}
        >
          {/* Video container */}
          <div style={{ flex: 1, position: 'relative', padding: 12 }}>
            {/* Remote video (patient) */}
            <VideoPlaceholder name={patient.fullName} isMuted={false} />

            {/* PiP (doctor) */}
            <VideoPlaceholder
              name={doctor.fullName}
              isPip
              isCameraOff={!isCameraOn}
              isMuted={!isMicOn}
            />

            {/* Connection quality overlay */}
            <div style={{ position: 'absolute', top: 20, right: 20 }}>
              <ConnectionQualityBar quality={session.connectionQuality} size="small" />
            </div>
          </div>

          {/* Controls bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 24px',
              gap: 16,
              flexShrink: 0,
            }}
          >
            {/* Timer on the left */}
            <div style={{ position: 'absolute', left: 24 }}>
              <CallTimer startTime={startedAt} isRunning={isActive} />
            </div>

            <VideoControls
              isMicOn={isMicOn}
              isCameraOn={isCameraOn}
              isScreenSharing={isScreenSharing}
              onToggleMic={() => setIsMicOn((v) => !v)}
              onToggleCamera={() => setIsCameraOn((v) => !v)}
              onToggleScreenShare={() => setIsScreenSharing((v) => !v)}
              onEndCall={handleEndCall}
            />
          </div>
        </div>

        {/* Right: Clinical sidebar (30%) */}
        <div
          style={{
            flex: 3,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#fff',
            borderLeft: '1px solid #f0f0f0',
            overflow: 'hidden',
          }}
        >
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            size="small"
            centered
            style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
            items={[
              {
                key: 'info',
                label: (
                  <span>
                    <UserOutlined /> {tVideo('patientInfo')}
                  </span>
                ),
                children: (
                  <div style={{ padding: 16, overflowY: 'auto', height: '100%' }}>
                    <Space direction="vertical" size={16} style={{ width: '100%' }}>
                      {/* Basic info */}
                      <Card size="small" title={tVideo('patientInfo')}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <div>
                            <Text type="secondary">{tVideo('mrn')}:</Text>{' '}
                            <Text>{patient.mrn}</Text>
                          </div>
                          <div>
                            <Text type="secondary">DOB:</Text>{' '}
                            <Text>{new Date(patient.dateOfBirth).toLocaleDateString('vi-VN')}</Text>
                          </div>
                          <div>
                            <Text type="secondary">{t('session.reason')}:</Text>{' '}
                            <Text>{session.reason}</Text>
                          </div>
                        </div>
                      </Card>

                      {/* Allergies - always visible */}
                      <Card
                        size="small"
                        title={
                          <span style={{ color: patient.allergies.length > 0 ? '#ff4d4f' : undefined }}>
                            <WarningOutlined /> {tVideo('allergies')}
                          </span>
                        }
                        style={{
                          borderColor: patient.allergies.length > 0 ? '#ffccc7' : undefined,
                        }}
                      >
                        {patient.allergies.length > 0 ? (
                          <Space wrap>
                            {patient.allergies.map((a) => (
                              <Tag color="red" key={a}>{a}</Tag>
                            ))}
                          </Space>
                        ) : (
                          <Text type="secondary">{tVideo('noAllergies')}</Text>
                        )}
                      </Card>
                    </Space>
                  </div>
                ),
              },
              {
                key: 'notes',
                label: (
                  <span>
                    <FileTextOutlined /> {tVideo('clinicalNotes')}
                  </span>
                ),
                children: (
                  <div style={{ padding: 16, overflowY: 'auto' }}>
                    <Alert
                      type="info"
                      message={tVideo('clinicalNotes')}
                      description="SOAP Notes editor placeholder - S (Subjective), O (Objective), A (Assessment), P (Plan)"
                      showIcon
                      style={{ marginBottom: 12 }}
                    />
                  </div>
                ),
              },
              {
                key: 'prescription',
                label: (
                  <span>
                    <MedicineBoxOutlined /> {tVideo('prescription')}
                  </span>
                ),
                children: (
                  <div style={{ padding: 16, overflowY: 'auto' }}>
                    <Alert
                      type="info"
                      message={tVideo('prescription')}
                      description="E-Prescription form placeholder - Drug search, dosage, route, frequency"
                      showIcon
                    />
                  </div>
                ),
              },
              {
                key: 'lab',
                label: (
                  <span>
                    <ExperimentOutlined /> {tVideo('labOrder')}
                  </span>
                ),
                children: (
                  <div style={{ padding: 16, overflowY: 'auto' }}>
                    <Alert
                      type="info"
                      message={tVideo('labOrder')}
                      description="Lab order form placeholder - Test selection, priority, notes"
                      showIcon
                    />
                  </div>
                ),
              },
              {
                key: 'chat',
                label: (
                  <span>
                    <MessageOutlined /> {tVideo('chat')}
                    {chatMessages.filter((m) => !m.isRead).length > 0 && (
                      <Badge
                        count={chatMessages.filter((m) => !m.isRead).length}
                        size="small"
                        style={{ marginLeft: 4 }}
                      />
                    )}
                  </span>
                ),
                children: (
                  <div style={{ height: 'calc(100vh - 280px)' }}>
                    <ChatPanel
                      messages={chatMessages}
                      currentUserId={doctor.id}
                      onSendMessage={handleSendMessage}
                    />
                  </div>
                ),
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
