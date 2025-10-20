# Incident Status Dashboard

An internal web application for monitoring and tracking system incidents in real-time. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Real-time Dashboard**: View all incidents at a glance with color-coded status indicators
- **Status Banner**: System-wide health status with automatic updates
- **Incident Details**: Comprehensive timeline view for each incident
- **Filtering**: Filter incidents by status (All, Active, Resolved)
- **Severity Levels**: Visual indicators for Critical, Major, and Minor incidents
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode Support**: Automatic dark mode based on system preferences

## Status Types

- **Investigating**: Issue has been detected and is being investigated
- **Identified**: Root cause has been identified
- **Monitoring**: Fix has been applied and system is being monitored
- **Resolved**: Issue is fully resolved

## Severity Levels

- **Critical**: Severe impact on core functionality
- **Major**: Significant degradation of service
- **Minor**: Minor issues with limited impact

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
incident-status-app/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── api/                # API routes
│   │   │   └── incidents/      # Incident endpoints
│   │   ├── incidents/[id]/     # Incident detail page
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Dashboard page
│   ├── components/             # React components
│   │   ├── IncidentCard.tsx    # Incident card component
│   │   └── StatusBanner.tsx    # Status banner component
│   ├── lib/                    # Utilities
│   │   └── mock-data.ts        # Mock incident data
│   └── types/                  # TypeScript types
│       └── incident.ts         # Incident type definitions
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## API Endpoints

### GET /api/incidents
Returns all incidents

**Response:**
```json
[
  {
    "id": "1",
    "title": "Database Connection Timeout",
    "description": "Multiple users experiencing...",
    "status": "monitoring",
    "severity": "major",
    "affectedServices": ["Database", "API Gateway"],
    "startTime": "2025-10-20T09:30:00Z",
    "updates": [...]
  }
]
```

### GET /api/incidents/[id]
Returns a specific incident by ID

**Response:**
```json
{
  "id": "1",
  "title": "Database Connection Timeout",
  "description": "Multiple users experiencing...",
  "status": "monitoring",
  "severity": "major",
  "affectedServices": ["Database", "API Gateway"],
  "startTime": "2025-10-20T09:30:00Z",
  "resolvedTime": null,
  "updates": [
    {
      "id": "1-1",
      "timestamp": "2025-10-20T09:30:00Z",
      "status": "investigating",
      "message": "We are investigating..."
    }
  ]
}
```

## Customization

### Adding Real Data

Replace the mock data in `src/lib/mock-data.ts` with your actual data source:

```typescript
// Example: Fetch from your backend
export async function getIncidents(): Promise<Incident[]> {
  const response = await fetch('https://your-api.com/incidents');
  return response.json();
}
```

### Styling

The app uses Tailwind CSS. Customize colors and styles in:
- `tailwind.config.ts` - Tailwind configuration
- `src/app/globals.css` - Global CSS variables

### Adding Authentication

To add authentication, wrap your pages with an auth provider:

```typescript
// src/app/layout.tsx
import { AuthProvider } from '@/lib/auth';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

## Deployment

### Docker

Build and run with Docker:

```bash
docker build -t incident-status-app .
docker run -p 3000:3000 incident-status-app
```

### Vercel

Deploy to Vercel with one click:

```bash
npm install -g vercel
vercel
```

### Other Platforms

This is a standard Next.js app and can be deployed to any platform that supports Node.js:
- Netlify
- AWS
- Google Cloud
- Azure

## Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] User authentication and role-based access
- [ ] Email/SMS notifications for new incidents
- [ ] Incident creation and management UI
- [ ] Historical data and analytics
- [ ] Integration with monitoring tools (Datadog, New Relic, etc.)
- [ ] Export incidents to PDF/CSV
- [ ] Incident templates
- [ ] SLA tracking

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
