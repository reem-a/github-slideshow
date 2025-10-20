'use client';

import { Incident } from '@/types/incident';

interface StatusBannerProps {
  incidents: Incident[];
}

export default function StatusBanner({ incidents }: StatusBannerProps) {
  const activeIncidents = incidents.filter(i => i.status !== 'resolved');
  const criticalIncidents = activeIncidents.filter(i => i.severity === 'critical');
  const majorIncidents = activeIncidents.filter(i => i.severity === 'major');

  let bannerColor = 'bg-green-500';
  let statusText = 'All Systems Operational';
  let statusIcon = '✓';

  if (criticalIncidents.length > 0) {
    bannerColor = 'bg-red-500';
    statusText = 'Critical Issues Detected';
    statusIcon = '⚠';
  } else if (majorIncidents.length > 0) {
    bannerColor = 'bg-orange-500';
    statusText = 'Service Degradation';
    statusIcon = '⚠';
  } else if (activeIncidents.length > 0) {
    bannerColor = 'bg-yellow-500';
    statusText = 'Minor Issues';
    statusIcon = 'ℹ';
  }

  return (
    <div className={`${bannerColor} text-white p-6 rounded-lg shadow-lg mb-8`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{statusIcon}</span>
          <div>
            <h2 className="text-2xl font-bold">{statusText}</h2>
            {activeIncidents.length > 0 && (
              <p className="text-sm opacity-90 mt-1">
                {activeIncidents.length} active incident{activeIncidents.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm opacity-90">Last Updated</div>
          <div className="font-semibold">
            {new Date().toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
