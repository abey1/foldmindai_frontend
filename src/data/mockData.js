import { createId } from '../utils/id.js'

/** @typedef {{ id: string, title: string, updatedAt: string, pinned?: boolean, favorite?: boolean }} Conversation */

/** @typedef {{ id: string, conversationId: string, role: 'user'|'assistant', content: string, createdAt: string }} ChatMessage */

const now = Date.now()

function iso(offsetDays = 0, offsetHours = 0) {
  return new Date(
    now -
      offsetDays * 86400000 -
      offsetHours * 3600000 -
      Math.floor(Math.random() * 120000),
  ).toISOString()
}

const jwtMarkdown = `# JWT Authentication

Issuing a JWT means **signing claims** rather than touching the database each request — great for scalability when done carefully.

### Core components

| Claim | Typical use |
| --- | --- |
| \`sub\` | stable user identifier |
| \`exp\` | absolute expiry boundary |
| \`roles\` / \`perms\` | coarse authorization buckets |

Consider **short lived access tokens** plus refresh rotation for browser clients.

\`\`\`ts
interface Claims {
  sub: string;
  tenantId?: string;
  scope: string[];
  iat?: number;
  exp?: number;
}

function ttlSeconds(forPublicClient: boolean) {
  return forPublicClient ? 900 : 3600;
}
\`\`\`

Security checklist:

1. Prefer **RSA/ECDSA** asymmetric keys across services  
2. Never put secrets inside the JWT payload — only references  
3. Validate **issuer + audience** on every verifier  

Happy to diagram a rotated key strategy if you'd like — we can sketch the deployment shape next.`

const azureMarkdown = `# Azure Functions — cold start playbook

Cold starts correlate with consumption plans. For SaaS backends, prioritize **premium plans**, **warm instances**, or **containerized** hosting when spikes are unpredictable.

\`\`\`json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "...",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "APP_SETTING_EXAMPLE": "from-key-vault-ref"
  }
}
\`\`\`

Operational tips:

* pin **bundled dependencies**
* preload heavy modules outside the handler invoke path
* isolate IO with durable queues rather than chaining sync calls

Tell me runtime (Node/Python/.NET) and trigger type — I can tighten the blueprint.`

const reactPerfMarkdown = `# React Performance

Render thrash hides in unstable props identity. Normalize **handlers** & **collections** upstream so memoization actually sticks.

Performance flow:

\`\`\`jsx
export function TelemetryPanel({ traces }) {
  const rows = useMemo(
    () => traces.map(normalizeSpan),
    [traces]
  );

  const onRowActivate = useCallback((id) => {
    telemetryBus.emit({ type: 'row:activate', id });
  }, []);

  return <VirtualizedList rows={rows} onActivate={onRowActivate} />;
}
\`\`\`

### Quick wins matrix

| Symptom | Likely culprit | Mitigation |
| --- | --- | --- |
| Entire subtree rerenders | state too high | colocate stores |
| Janky scrolling | synchronous work | virtualization |
| Burst GC | ephemeral objects each frame | pooled buffers |

Benchmark with **React Profiler** plus **interaction tracing** instead of vibes alone — want a Flamegraph reading checklist next?`

const sqlTenantMarkdown = `# SQL multi-tenant design

Three classic patterns coexist in production systems — pick based on isolation needs + operational budget.

Patterns:

1. **Shared schema + discriminator** — simplest, weakest isolation guarantees  
2. **Schema-per-tenant** — middle ground compliance story  
3. **Database-per-tenant** — highest isolation overhead  

Tenant scoped query snippet:

\`\`\`sql
-- parameterize :tenant everywhere
SELECT id, sku, qty
FROM inventory
WHERE tenant_id = :tenant AND active = TRUE;
\`\`\`

Index recipe:

* Composite **(\`(tenant_id, ...)\`)** on hot paths  
* Guard rails with views + grants for least privilege analysts  

Say your scale target (orgs, writes/sec) — I can sanity check row-level security vs composite keys.`

const devopsSnippet = `# DevOps snippets

Rolling deploys behave best when probes represent real readiness — not synthetic root paths alone.

\`\`\`yaml
readinessProbe:
  httpGet:
    path: /health/ready
    port: http
  initialDelaySeconds: 5
  periodSeconds: 5
\`\`\`
`

/** @returns {{ conversations: Conversation[], messagesByConversationId: Record<string, ChatMessage[]> }} */
export function buildSeedDataset() {
  const cJwt = createId('conv')
  const cAzure = createId('conv')
  const cReact = createId('conv')
  const cSql = createId('conv')
  const cDevops = createId('conv')

  /** @type {Conversation[]} */
  const conversations = [
    {
      id: cJwt,
      title: 'JWT Authentication',
      updatedAt: iso(0, 0.25),
      pinned: true,
      favorite: true,
    },
    {
      id: cAzure,
      title: 'Azure Functions Setup',
      updatedAt: iso(0, 3),
      favorite: false,
      pinned: true,
    },
    {
      id: cReact,
      title: 'React Performance',
      updatedAt: iso(1, 2),
      favorite: true,
    },
    {
      id: cSql,
      title: 'SQL Multi Tenant Design',
      updatedAt: iso(3, 6),
      favorite: false,
    },
    {
      id: cDevops,
      title: 'Kubernetes Health Probes',
      updatedAt: iso(12),
      favorite: false,
    },
  ]

  /** @type {Record<string, ChatMessage[]>} */
  const messagesByConversationId = {
    [cJwt]: [
      {
        id: createId('msg'),
        conversationId: cJwt,
        role: 'user',
        content:
          'Walk me through production-grade JWT issuance and verification pitfalls.',
        createdAt: iso(0, 4),
      },
      {
        id: createId('msg'),
        conversationId: cJwt,
        role: 'assistant',
        content: jwtMarkdown,
        createdAt: iso(0, 4.2),
      },
    ],
    [cAzure]: [
      {
        id: createId('msg'),
        conversationId: cAzure,
        role: 'user',
        content: 'Cold starts biting us — what levers matter on Functions v4?',
        createdAt: iso(0, 6),
      },
      {
        id: createId('msg'),
        conversationId: cAzure,
        role: 'assistant',
        content: azureMarkdown,
        createdAt: iso(0, 6.05),
      },
    ],
    [cReact]: [
      {
        id: createId('msg'),
        conversationId: cReact,
        role: 'user',
        content: 'Need a ruthless checklist — app feels sluggish at scale.',
        createdAt: iso(1, 4),
      },
      {
        id: createId('msg'),
        conversationId: cReact,
        role: 'assistant',
        content: reactPerfMarkdown,
        createdAt: iso(1, 4.1),
      },
    ],
    [cSql]: [
      {
        id: createId('msg'),
        conversationId: cSql,
        role: 'user',
        content: 'Compare tenancy models for regulated customers.',
        createdAt: iso(3, 7),
      },
      {
        id: createId('msg'),
        conversationId: cSql,
        role: 'assistant',
        content: sqlTenantMarkdown,
        createdAt: iso(3, 7.1),
      },
    ],
    [cDevops]: [
      {
        id: createId('msg'),
        conversationId: cDevops,
        role: 'user',
        content: 'Give me hardened probe examples.',
        createdAt: iso(12, 4),
      },
      {
        id: createId('msg'),
        conversationId: cDevops,
        role: 'assistant',
        content: devopsSnippet,
        createdAt: iso(12, 4.08),
      },
    ],
  }

  const sortedConversations = [...conversations].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned))
      return a.pinned ? -1 : 1
    return new Date(b.updatedAt) - new Date(a.updatedAt)
  })

  return { conversations: sortedConversations, messagesByConversationId }
}

export const MOCK_USER = {
  name: 'Alex Rivera',
  email: 'alex.rivera@foldmind.ai',
  avatar:
    'https://api.dicebear.com/7.x/notionists/svg?seed=FMAlex&radius=42&flip=true',
}

const STORAGE_VERSION = 'foldmind-ai-app-state-v3'

/** @typedef {{ theme: 'dark'|'light', sidebarCollapsed?: boolean }} Preferences */

/** @returns {object|null} */
export function loadStoredStateRaw() {
  try {
    const raw = window.localStorage.getItem(STORAGE_VERSION)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function persistStateRaw(payload) {
  try {
    window.localStorage.setItem(STORAGE_VERSION, JSON.stringify(payload))
  } catch {
    /* ignore quota */
  }
}

export { STORAGE_VERSION }
