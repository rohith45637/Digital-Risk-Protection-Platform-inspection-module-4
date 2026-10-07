export interface RouteMeta {
  title: string
  description: string
}

const routeMeta: Record<string, RouteMeta> = {
  '/dashboard': {
    title: 'Digital Risk Overview',
    description: 'Monitor, detect and protect your digital brand presence.',
  },
  '/brand': {
    title: 'Protected Brand',
    description: 'Your verified brand identity and current protection status.',
  },
  '/brand/assets': {
    title: 'Brand Assets',
    description: 'Official assets that form your trusted protection baseline.',
  },
  '/social': {
    title: 'Social Monitoring',
    description: 'Monitor social platforms for impersonation and suspicious activity.',
  },
  '/social/threats': {
    title: 'Social Threats',
    description: 'Impersonation and suspicious account detections across social platforms.',
  },
  '/social/accounts': {
    title: 'Social Accounts',
    description: 'Accounts collected and monitored across social platforms.',
  },
  '/apps': {
    title: 'App Protection',
    description: 'Detect suspicious and impersonating applications that may target your brand.',
  },
  '/apps/threats': {
    title: 'App Threats',
    description: 'Suspicious and impersonating app detections from monitored app stores.',
  },
  '/threats': {
    title: 'Threat Intelligence',
    description: 'Every detected threat across all monitored sources.',
  },
  '/risk': {
    title: 'Risk Analysis',
    description: 'Understand your overall risk posture at a glance.',
  },
  '/reports': {
    title: 'Reports',
    description: 'Security intelligence summaries built from live threat data.',
  },
  '/monitoring': {
    title: 'Monitoring',
    description: 'Real-time health of your protection sources.',
  },
  '/settings': {
    title: 'Settings',
    description: 'Configure your protection preferences.',
  },
}

const fallbackMeta: RouteMeta = {
  title: 'Digital Risk Protection',
  description: 'AI-Powered Digital Risk Protection Platform.',
}

export function getRouteMeta(pathname: string): RouteMeta {
  if (routeMeta[pathname]) return routeMeta[pathname]
  const prefix = Object.keys(routeMeta).find(key => pathname.startsWith(key + '/'))
  return prefix ? routeMeta[prefix] : fallbackMeta
}
