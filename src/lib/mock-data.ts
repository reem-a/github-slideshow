import { Incident, IncidentStatus, IncidentSeverity } from '@/types/incident';

export const mockIncidents: Incident[] = [
  {
    id: '1',
    title: 'Database Connection Timeout',
    description: 'Multiple users experiencing intermittent database connection timeouts affecting the main application.',
    status: 'monitoring',
    severity: 'major',
    affectedServices: ['Database', 'API Gateway', 'Authentication Service'],
    startTime: '2025-10-20T09:30:00Z',
    updates: [
      {
        id: '1-1',
        timestamp: '2025-10-20T09:30:00Z',
        status: 'investigating',
        message: 'We are investigating reports of database connection issues.'
      },
      {
        id: '1-2',
        timestamp: '2025-10-20T09:45:00Z',
        status: 'identified',
        message: 'Issue identified: Connection pool exhaustion due to increased traffic. Scaling database connections.'
      },
      {
        id: '1-3',
        timestamp: '2025-10-20T10:15:00Z',
        status: 'monitoring',
        message: 'Connection pool increased. Monitoring system stability.'
      }
    ]
  },
  {
    id: '2',
    title: 'API Rate Limiting Error',
    description: 'Elevated error rates on API endpoints due to rate limiting configuration issue.',
    status: 'resolved',
    severity: 'minor',
    affectedServices: ['API Gateway'],
    startTime: '2025-10-20T08:00:00Z',
    resolvedTime: '2025-10-20T08:30:00Z',
    updates: [
      {
        id: '2-1',
        timestamp: '2025-10-20T08:00:00Z',
        status: 'investigating',
        message: 'Investigating elevated 429 errors on API endpoints.'
      },
      {
        id: '2-2',
        timestamp: '2025-10-20T08:15:00Z',
        status: 'identified',
        message: 'Rate limit configuration was incorrectly applied during last deployment. Rolling back changes.'
      },
      {
        id: '2-3',
        timestamp: '2025-10-20T08:30:00Z',
        status: 'resolved',
        message: 'Configuration rolled back successfully. All services operating normally.'
      }
    ]
  },
  {
    id: '3',
    title: 'Authentication Service Degradation',
    description: 'Users experiencing slow login times due to authentication service performance issues.',
    status: 'investigating',
    severity: 'critical',
    affectedServices: ['Authentication Service', 'User Management', 'Session Management'],
    startTime: '2025-10-20T11:00:00Z',
    updates: [
      {
        id: '3-1',
        timestamp: '2025-10-20T11:00:00Z',
        status: 'investigating',
        message: 'We are investigating reports of slow authentication response times. Our team is actively working on this issue.'
      }
    ]
  }
];

export function getIncidents(): Incident[] {
  return mockIncidents;
}

export function getIncidentById(id: string): Incident | undefined {
  return mockIncidents.find(incident => incident.id === id);
}

export function getActiveIncidents(): Incident[] {
  return mockIncidents.filter(incident => incident.status !== 'resolved');
}
