'use client';

import Link from 'next/link';
import { Incident } from '@/types/incident';

interface IncidentCardProps {
  incident: Incident;
}

const statusColors = {
  investigating: 'bg-red-100 text-red-800 border-red-300',
  identified: 'bg-orange-100 text-orange-800 border-orange-300',
  monitoring: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  resolved: 'bg-green-100 text-green-800 border-green-300',
};

const severityColors = {
  critical: 'bg-red-500',
  major: 'bg-orange-500',
  minor: 'bg-yellow-500',
};

export default function IncidentCard({ incident }: IncidentCardProps) {
  const formattedDate = new Date(incident.startTime).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Link href={`/incidents/${incident.id}`}>
      <div className={`border-2 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer ${statusColors[incident.status]}`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-3 h-3 rounded-full ${severityColors[incident.severity]}`}></span>
              <h3 className="text-lg font-bold">{incident.title}</h3>
            </div>
            <p className="text-sm opacity-80 mb-3">{incident.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {incident.affectedServices.map((service) => (
            <span
              key={service}
              className="px-2 py-1 text-xs font-medium bg-white bg-opacity-50 rounded"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold uppercase">{incident.status}</span>
          <span className="opacity-80">{formattedDate}</span>
        </div>

        {incident.updates.length > 0 && (
          <div className="mt-3 pt-3 border-t border-current border-opacity-20">
            <p className="text-sm font-medium">Latest Update:</p>
            <p className="text-xs opacity-80 mt-1">
              {incident.updates[incident.updates.length - 1].message}
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}
