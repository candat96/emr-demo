'use client';

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/common/PageHeader';
import { TechCheckPanel } from '@/components/telemedicine/TechCheckPanel';
import { mockTechCheckResult, mockTechCheckFailing } from '@/mocks/telemedicineData';
import type { TechCheckResult, TechCheckItemStatus } from '@/types/telemedicine';

const initialResult: TechCheckResult = {
  camera: 'not_checked',
  microphone: 'not_checked',
  speaker: 'not_checked',
  internet: 'not_checked',
  internetSpeed: undefined,
  overallStatus: 'not_checked',
};

export default function TechCheckPage() {
  const router = useRouter();
  const t = useTranslations('telemedicine');
  const tTech = useTranslations('telemedicine.techCheckPage');

  const [result, setResult] = useState<TechCheckResult>(initialResult);
  const [isChecking, setIsChecking] = useState(false);

  const simulateCheck = useCallback(async () => {
    setIsChecking(true);

    // Set all to checking
    setResult({
      camera: 'checking',
      microphone: 'checking',
      speaker: 'checking',
      internet: 'checking',
      overallStatus: 'issues',
    });

    // Simulate sequential checks
    const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

    await delay(800);
    setResult((prev) => ({ ...prev, camera: 'passed' }));

    await delay(600);
    setResult((prev) => ({ ...prev, microphone: 'passed' }));

    await delay(500);
    setResult((prev) => ({ ...prev, speaker: 'passed' }));

    await delay(1000);
    setResult((prev) => ({
      ...prev,
      internet: 'passed',
      internetSpeed: 12.5,
      overallStatus: 'ready',
    }));

    setIsChecking(false);
  }, []);

  const handleRetry = useCallback(() => {
    setResult(initialResult);
    simulateCheck();
  }, [simulateCheck]);

  const handleContinue = useCallback(() => {
    router.push('/telemedicine');
  }, [router]);

  return (
    <div>
      <PageHeader
        title={tTech('title')}
        breadcrumbs={[
          { title: t('title'), href: '/telemedicine' },
          { title: tTech('title') },
        ]}
      />

      <div style={{ maxWidth: 600, margin: '40px auto' }}>
        <TechCheckPanel
          result={result}
          onStartCheck={simulateCheck}
          onRetry={handleRetry}
          onContinue={handleContinue}
        />
      </div>
    </div>
  );
}
