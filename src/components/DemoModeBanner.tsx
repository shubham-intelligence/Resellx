import React from 'react';
import { Info, X } from 'lucide-react';

interface DemoModeBannerProps {
  onDismiss?: () => void;
}

export function DemoModeBanner({ onDismiss }: DemoModeBannerProps) {
  const [dismissed, setDismissed] = React.useState(() => {
    return localStorage.getItem('demo_banner_dismissed') === 'true';
  });

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('demo_banner_dismissed', 'true');
    onDismiss?.();
  };

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Info className="w-5 h-5 flex-shrink-0" />
          <div className="text-sm">
            <span className="font-semibold">Demo Mode Active</span>
            <span className="hidden sm:inline">
              {' '}
              - This is a fully functional demo with mock data. All features work! Login with:{' '}
              <code className="bg-white/20 px-2 py-0.5 rounded">buyer.demo@resellx.in</code> /{' '}
              <code className="bg-white/20 px-2 py-0.5 rounded">Buyer@ReSellX2026</code>
            </span>
            <span className="sm:hidden"> - Fully functional demo with mock data</span>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Dismiss banner"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
