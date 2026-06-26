export const suggestedPrompts = [
  'ConnectionPoolTimeoutError on auth-service',
  'Why did login failures spike last Tuesday?',
  'Show me how we fixed the DB pool issue before',
];

export const conversations = [
  {
    id: 'conv-1',
    title: 'Auth service pool exhausted',
    date: 'Today',
    active: true,
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'ConnectionPoolTimeoutError: No available connections in pool for auth-service.',
        timestamp: '10:42 AM',
      },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'This matches a pattern from May 12 when the auth-service connection pool was exhausted under peak load. The pool was set to 10 but traffic required 50+ connections.',
        timestamp: '10:42 AM',
        memoryRef: 'INC-001',
      },
      {
        id: 'm3',
        role: 'assistant',
        content:
          'Recommended fix: restart auth-service and increase pool size from 10 to 50. This resolved the same issue in 14 minutes last time.',
        timestamp: '10:43 AM',
      },
    ],
    context: {
      memorySummary: {
        totalMemories: 12,
        relevantCount: 3,
        lastUpdated: '2 min ago',
        summary:
          'RecallOps found 3 past incidents related to auth-service connection pool exhaustion. Your team resolved similar issues by scaling the pool and restarting the service.',
      },
      relatedConversation: {
        id: 'INC-001',
        title: 'Auth service 503 — pool exhausted',
        date: 'May 12, 2025',
        excerpt: 'Resolved in 14 min by increasing pool size 10 → 50 and restarting auth-service.',
        matchScore: 94,
      },
      recommendation: {
        title: 'Apply previous fix',
        description:
          'Based on your history, increasing the connection pool and restarting auth-service has a 94% success rate for this error pattern.',
        confidence: 'high',
        estimatedTime: '~14 min',
      },
    },
  },
  {
    id: 'conv-2',
    title: 'Slow query on user dashboard',
    date: 'Yesterday',
    active: false,
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'Users reporting 8s load times on the dashboard page.',
        timestamp: '3:15 PM',
      },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'This resembles an incident from April 3 where missing indexes on the sessions table caused slow dashboard queries.',
        timestamp: '3:15 PM',
        memoryRef: 'INC-014',
      },
    ],
    context: {
      memorySummary: {
        totalMemories: 12,
        relevantCount: 2,
        lastUpdated: 'Yesterday',
        summary:
          'Two past incidents involve slow dashboard queries, both linked to missing database indexes on high-traffic tables.',
      },
      relatedConversation: {
        id: 'INC-014',
        title: 'Dashboard latency spike',
        date: 'Apr 3, 2025',
        excerpt: 'Added composite index on sessions(user_id, created_at). Load time dropped from 8s to 400ms.',
        matchScore: 81,
      },
      recommendation: {
        title: 'Check database indexes',
        description:
          'Previous fix involved adding a composite index. Run EXPLAIN on the dashboard query to confirm a similar bottleneck.',
        confidence: 'medium',
        estimatedTime: '~30 min',
      },
    },
  },
  {
    id: 'conv-3',
    title: 'OOM kill on worker pod',
    date: 'Jun 20',
    active: false,
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'Worker pod keeps getting OOMKilled during batch processing.',
        timestamp: '9:00 AM',
      },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'Similar to INC-009 from June 8. Memory limits were too low for peak batch sizes.',
        timestamp: '9:01 AM',
        memoryRef: 'INC-009',
      },
    ],
    context: {
      memorySummary: {
        totalMemories: 12,
        relevantCount: 1,
        lastUpdated: 'Jun 20',
        summary:
          'One prior OOM incident on worker pods was resolved by increasing memory limits and reducing batch size.',
      },
      relatedConversation: {
        id: 'INC-009',
        title: 'Worker OOM during batch job',
        date: 'Jun 8, 2025',
        excerpt: 'Increased memory limit to 2Gi and reduced batch size from 500 to 200.',
        matchScore: 76,
      },
      recommendation: {
        title: 'Adjust resource limits',
        description:
          'Consider raising memory limits to 2Gi and reducing batch size, matching the resolution from June 8.',
        confidence: 'medium',
        estimatedTime: '~20 min',
      },
    },
  },
];

export const emptyContext = {
  memorySummary: {
    totalMemories: 12,
    relevantCount: 0,
    lastUpdated: 'Just now',
    summary: 'Start a conversation and RecallOps will search your past incidents for relevant context.',
  },
  relatedConversation: null,
  recommendation: null,
};

export const welcomeMessage = {
  role: 'assistant',
  content:
    'I remember your past incidents and conversations. Paste an error or describe what broke, and I\'ll find relevant context from your history.',
  timestamp: 'Now',
  isWelcome: true,
};

export const demoResponses = [
  {
    content:
      'I found a related incident from your history. This error pattern matches auth-service connection pool exhaustion from May 12.',
    memoryRef: 'INC-001',
  },
  {
    content:
      'Based on how your team resolved this before: restart the affected service and review connection pool settings. The previous fix took about 14 minutes.',
  },
];
