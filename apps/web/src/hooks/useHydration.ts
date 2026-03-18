'use client';

import { useState, useEffect } from 'react';

/**
 * Hook to detect if the component has been hydrated on the client.
 * Use this to prevent hydration mismatch when using persisted stores
 * or browser-only APIs.
 */
export function useHydration() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
