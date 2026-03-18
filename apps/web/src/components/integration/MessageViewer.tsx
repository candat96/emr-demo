'use client';

import React from 'react';
import { Typography } from 'antd';
import { useTranslations } from 'next-intl';

const { Text } = Typography;

interface MessageViewerProps {
  content: string;
  type: 'xml' | 'json' | 'hl7' | 'text';
  maxHeight?: number;
}

function highlightXML(xml: string): React.ReactNode[] {
  const parts = xml.split(/(<[^>]+>)/g);
  return parts.map((part, i) => {
    if (part.startsWith('<')) {
      return (
        <span key={i} style={{ color: '#1D4ED8' }}>
          {part}
        </span>
      );
    }
    if (part.trim()) {
      return (
        <span key={i} style={{ color: '#16A34A' }}>
          {part}
        </span>
      );
    }
    return part;
  });
}

function highlightJSON(json: string): React.ReactNode {
  try {
    const formatted = JSON.stringify(JSON.parse(json), null, 2);
    return <span>{formatted}</span>;
  } catch {
    return <span>{json}</span>;
  }
}

function highlightHL7(hl7: string): React.ReactNode[] {
  const segments = hl7.split(/\r|\n/);
  return segments.map((segment, i) => {
    const segmentName = segment.substring(0, 3);
    return (
      <div key={i}>
        <span style={{ color: '#7C3AED', fontWeight: 600 }}>{segmentName}</span>
        <span style={{ color: '#475569' }}>{segment.substring(3)}</span>
      </div>
    );
  });
}

export function MessageViewer({ content, type, maxHeight = 400 }: MessageViewerProps) {
  const t = useTranslations('integration');

  if (!content) {
    return (
      <div style={{ padding: 16, textAlign: 'center' }}>
        <Text type="secondary">{t('messages.noPayload')}</Text>
      </div>
    );
  }

  let highlighted: React.ReactNode;
  switch (type) {
    case 'xml':
      highlighted = highlightXML(content);
      break;
    case 'json':
      highlighted = highlightJSON(content);
      break;
    case 'hl7':
      highlighted = highlightHL7(content);
      break;
    default:
      highlighted = content;
  }

  return (
    <pre
      style={{
        background: '#F8FAFC',
        border: '1px solid #E2E8F0',
        borderRadius: 6,
        padding: 16,
        fontSize: 13,
        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
        lineHeight: 1.6,
        overflow: 'auto',
        maxHeight,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-all',
        margin: 0,
      }}
    >
      {highlighted}
    </pre>
  );
}
