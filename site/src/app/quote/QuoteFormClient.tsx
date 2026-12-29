'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

interface PrefillData {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  smsConsent?: boolean | string;
}

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const [formUrl, setFormUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleIFrameMessage = (e: MessageEvent) => {
      if (typeof e.data !== 'string') return;
      const args = e.data.split(':');
      const iframe = document.getElementById(
        args.length > 2
          ? 'JotFormIFrame-' + args[args.length - 1]
          : 'JotFormIFrame-242546337686164'
      ) as HTMLIFrameElement | null;
      if (!iframe) return;
      switch (args[0]) {
        case 'scrollIntoView':
          iframe.scrollIntoView();
          break;
        case 'setHeight':
          iframe.style.height = args[1] + 'px';
          break;
        case 'reloadPage':
          window.location.reload();
          break;
      }
    };
    window.addEventListener('message', handleIFrameMessage, false);
    return () => window.removeEventListener('message', handleIFrameMessage);
  }, []);

  useEffect(() => {
    const loadForm = async () => {
      try {
        const prefillData: PrefillData = {
          email: searchParams.get('email') || undefined,
          firstName: searchParams.get('firstName') || undefined,
          lastName: searchParams.get('lastName') || undefined,
          phone: searchParams.get('phone') || undefined,
          smsConsent: searchParams.get('sms_consent') === 'true',
        };

        Object.keys(prefillData).forEach(
          (key) =>
            prefillData[key as keyof PrefillData] === undefined &&
            delete prefillData[key as keyof PrefillData]
        );

        const response = await fetch('/api/jotform/prefill', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: prefillData }),
        });

        if (!response.ok) {
          throw new Error('Failed to load form');
        }

        const { formUrl: url } = await response.json();
        setFormUrl(url);
      } catch (err) {
        console.error('[Quote] Form load failed:', err);
        setError(err instanceof Error ? err.message : 'Failed to load form');
      } finally {
        setLoading(false);
      }
    };

    loadForm();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 border border-gray-200">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading secure quote form...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
        <div className="flex flex-col items-center justify-center h-72 gap-4 text-center">
          <h2 className="text-xl font-bold text-gray-900">Unable to Load Quote Form</h2>
          <p className="text-gray-600">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 border border-gray-200">
      <iframe
        id="JotFormIFrame-242546337686164"
        title="Tulsa & Oklahoma Car Insurance Quote Form"
        src={formUrl || ''}
        style={{
          minWidth: '100%',
          maxWidth: '100%',
          height: '539px',
          border: 'none',
        }}
        scrolling="yes"
        allow="geolocation; microphone; camera; fullscreen"
      />
    </div>
  );
}

export default function QuoteFormClient() {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 border border-gray-200">
          <div className="flex items-center justify-center h-96">
            <p className="text-gray-600">Loading secure quote form...</p>
          </div>
        </div>
      }
    >
      <QuoteFormInner />
    </Suspense>
  );
}
