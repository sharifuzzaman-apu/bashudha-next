'use client';

import { useState, useCallback } from 'react';
import { getStylingAdvice } from '@/src/services/styling';

export function useStylingAssistant() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!query.trim()) {
        return;
      }

      setLoading(true);
      setError(null);
      setResponse(null);

      try {
        const advice = await getStylingAdvice(query);
        setResponse(advice);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to get styling advice',
        );
      } finally {
        setLoading(false);
      }
    },
    [query],
  );

  const reset = useCallback(() => {
    setQuery('');
    setResponse(null);
    setError(null);
  }, []);

  return {
    query,
    setQuery,
    response,
    loading,
    error,
    handleSubmit,
    reset,
  };
}
