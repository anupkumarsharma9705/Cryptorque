/* ═══════════════════════════════════════════════════════════════════
   CONTENT — every claim here is traceable to a project, artifact,
   certificate, or academic record. No invented production experience.
   Rule: nothing on this page may claim more than the repo proves.
   ═══════════════════════════════════════════════════════════════════ */

export const PROFILE = {
  name: 'Anup Kumar Sharma',
  shortName: 'Anup Kumar',
  role: 'Backend Engineer · Java & Spring',
  focus: 'Payments, identity, and the failure path',
  location: 'Hyderabad, Telangana, India',
  timezone: 'IST · UTC+5:30',
  email: 'AnupKS9705@outlook.com',
  github: 'https://github.com/anupkumarsharma9705',
  githubLabel: 'github.com/anupkumarsharma9705',
  linkedin: 'https://www.linkedin.com/in/aks9705',
  linkedinLabel: 'linkedin.com/in/aks9705',
  x: 'https://x.com/Anup_9705',
  xLabel: '@Anup_9705',
  status: 'Open to full-time, contract, and freelance work',
  availability: 'Full-time · Contract · Freelance — Hyderabad / Remote',
  version: '2.2.0',
  clearance: 'JAVA 21 · SPRING BOOT 4 · POSTGRESQL · REDIS',
};

export const NAV = [
  { id: 'sys', index: '00', label: 'SYS', title: 'SYS_INIT' },
  { id: 'profile', index: '01', label: 'PROFILE', title: 'ENGINEER_PROFILE' },
  { id: 'stack', index: '02', label: 'STACK', title: 'TECHNICAL_STACK' },
  { id: 'gateways', index: '03', label: 'WORK', title: 'SELECTED_WORK' },
  { id: 'artifacts', index: '04', label: 'ARTIFACTS', title: 'ENGINEERING_ARTIFACTS' },
  { id: 'log', index: '05', label: 'LOG', title: 'TRAINING_LOG' },
  { id: 'certs', index: '06', label: 'CERTS', title: 'VERIFIED_SIGNALS' },
  { id: 'uplink', index: '07', label: 'UPLINK', title: 'OPEN_CHANNEL' },
];

export const HERO = {
  eyebrow: 'REDLINE // PORTFOLIO_2026',
  titleLines: [
    { text: 'Backend', tone: 'top' },
    { text: 'engineer who', tone: 'top' },
    { text: 'builds like', tone: 'accent' },
    { text: 'a race team.', tone: 'muted' },
  ],
  sub: 'Java 21 and Spring Boot 4, pointed at money movement and identity. I work where the failure path is the feature: idempotent payments, fail-closed admission, audit trails that survive a bad deploy. Three systems, 864 tests run and 864 passing in CI; FinGateway\'s 9 Redis contract tests are opt-in locally. Every performance number below has a committed artifact behind it.',
  primaryCta: 'Read the case studies',
  secondaryCta: 'Open command palette',
  meta: [
    { label: 'BASE', value: 'Hyderabad, IN' },
    { label: 'STATUS', value: 'Open to work' },
    { label: 'CORE', value: 'Java 21 · Spring 4' },
  ],
  telemetry: {
    title: 'FIN_GATEWAY',
    state: 'CAPACITY_EVIDENCE',
    live: false,
    run: 'K6 // 500 RPS SAMPLED',
    primary: '9.1',
    primaryUnit: 'ms',
    primaryLabel: 'STEADY-STATE P95 · 500 RPS / 60 S',
    primaryNote: 'steady p99 22.0 ms · 351/351 pass in CI · 16/16 chaos',
    metrics: [
      { label: 'RATE HELD', value: '500', unit: 'rps · 60 s' },
      { label: 'P99', value: '22.0', unit: 'ms steady' },
      { label: 'TESTS', value: '351/351', unit: 'pass/run · CI' },
      { label: 'CHAOS', value: '16/16', unit: 'held' },
    ],
    distLabel: 'P95_BY_PROFILE',
    distUnit: 'ms',
    distribution: [
      { label: 'READ @500', value: '9.1', width: '100%' },
      { label: 'SOAK @400', value: '6.2', width: '68%' },
      { label: 'WAF @500', value: '4.4', width: '48%' },
      { label: 'HEALTH @1K', value: '4.2', width: '46%' },
    ],
    log: [
      { status: 'ok', text: 'oauth2 client credentials verified' },
      { status: 'ok', text: 'fail-closed: redis down → 503' },
      { status: 'ok', text: '351 tests run · 351 pass · 0 skipped in CI' },
      { status: 'ok', text: 'redis contract suite: opt-in locally, required in CI' },
      { status: 'ok', text: '16/16 chaos scenarios held' },
      { status: 'ok', text: 'audit: security events never sampled' },
    ],
    source: 'SOURCE: CAPACITY.MD · ADR-001',
    period: 'RUN 2026-11-18 · 12 vCPU / 16 GB · Docker',
  },
};

export const SPECS = [
  {
    label: 'PRIMARY RUNTIME',
    value: 'Java 21 · Spring Boot 4.1.2 · Security 7.1.2 · SFTG: Boot 3.4.11',
    tag: 'CORE',
    color: 'red',
  },
  {
    label: 'DATA & STATE',
    value: 'PostgreSQL 16 · MySQL 8 · Redis 7 · Flyway',
    tag: 'CORE',
    color: 'cyan',
  },
  {
    label: 'FAILURE PATH',
    value: 'Idempotency · GCRA limits · fail-closed admission · retries',
    tag: 'CORE',
    color: 'gold',
  },
  {
    label: 'PROOF',
    value: '864 run / 864 pass / 0 skipped in CI · k6 500 rps · chaos drills',
    tag: 'APPLIED',
    color: 'cyan',
  },
  {
    label: 'BASE',
    value: 'Hyderabad, India · IST (UTC+5:30)',
    tag: 'LOCAL',
    color: 'muted',
  },
  {
    label: 'STATUS',
    value: 'Full-time, contract, or freelance',
    tag: 'AVAILABLE',
    color: 'green',
  },
];

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Measure first',
    body: 'If it is not a load test, a chaos run, or an audit row, it is a guess. Every performance number on this page has a committed artifact behind it.',
  },
  {
    index: '02',
    title: 'Assume hostile input',
    body: 'Authenticate before parsing. Validate at the edge. Fail closed when a dependency is gone — never allow because the check could not run.',
  },
  {
    index: '03',
    title: 'Name the trade-off',
    body: 'A limit without a named mitigation is marketing. Every known limit here says what it costs and what would fix it.',
  },
  {
    index: '04',
    title: 'Ship reproducibly',
    body: 'One clone, one compose file, one command. No tribal setup knowledge, no hidden configuration, no undocumented env var.',
  },
];

export const CURRENTLY = [
  { label: 'READING', value: 'Designing Data-Intensive Applications' },
  { label: 'STUDYING', value: 'Kubernetes validation (manifests exist; no live cluster yet) · OpenTelemetry' },
  { label: 'NEXT BUILD', value: 'FinGateway — tamper-evident audit chain' },
];

export const STACK = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend core',
    level: 'CORE',
    color: 'red',
    evidence: 'FinGateway · Leash · SFTG',
    skills: [
      { name: 'Java 21', note: 'Records, collections, exception discipline, concurrency basics' },
      { name: 'Spring Boot 4.1', note: 'Boot 4.1.2 on FinGateway and Leash; SFTG on 3.4.11' },
      { name: 'Spring Security 7.1', note: 'Security 7.1.2 on the Boot 4 projects; Security 6 on SFTG' },
      { name: 'Spring Data JPA', note: 'Entities, JPQL, transaction boundaries' },
      { name: 'REST contract design', note: 'Status codes, RFC 7807 errors, pagination' },
    ],
  },
  {
    id: 'data',
    index: '02',
    title: 'Data & state',
    level: 'CORE',
    color: 'cyan',
    evidence: 'Leash · FinGateway · SFTG',
    skills: [
      { name: 'PostgreSQL 16', note: 'Row locks, budget aggregates, Flyway migrations' },
      { name: 'MySQL 8', note: 'Schema design, indexing, batched writes' },
      { name: 'Redis 7', note: 'Atomic Lua scripts, GCRA limits, idempotency state' },
      { name: 'SQL', note: 'Aggregation, indexing, isolation awareness' },
      { name: 'Flyway', note: 'Versioned migrations, prod-profile guards' },
    ],
  },
  {
    id: 'security',
    index: '03',
    title: 'Security engineering',
    level: 'APPLIED',
    color: 'gold',
    evidence: 'FinGateway · Leash',
    skills: [
      { name: 'OAuth2 client credentials', note: 'JWKS validation, tenant bound to a signed claim' },
      { name: 'Fail-closed admission', note: '503 on dependency loss, never allow-by-default' },
      { name: 'Idempotency', note: 'Three-state claims, replay, 409 on a lost race' },
      { name: 'Rate limiting', note: 'GCRA default, sorted-set fallback, Retry-After' },
      { name: 'Threat modelling', note: 'STRIDE, trust boundaries, residual risk named' },
      { name: 'Webhook verification', note: 'Raw-byte signature check, event-id dedupe' },
    ],
  },
  {
    id: 'delivery',
    index: '04',
    title: 'Delivery & proof',
    level: 'APPLIED',
    color: 'cyan',
    evidence: 'FinGateway · Leash · SFTG',
    skills: [
      { name: 'Docker', note: 'Multi-stage builds, non-root, read-only rootfs' },
      { name: 'Testcontainers', note: 'Real PostgreSQL in Leash; MySQL in SFTG, 9 tests now run in CI' },
      { name: 'GitHub Actions', note: 'CI gates, JaCoCo thresholds, smoke jobs' },
      { name: 'k6', note: 'Saturation profiles with captured artifacts' },
      { name: 'JUnit 6 / 5 · Mockito · WireMock', note: 'Jupiter 6.0.3 on Boot 4; JUnit 5 on SFTG' },
      { name: 'Chaos drills', note: 'Kill Redis or MySQL, assert the fail-closed path' },
      { name: 'Observability', note: 'Micrometer counters, Prometheus dumps, structured logs' },
      { name: 'Maven · Git', note: 'Build lifecycle, branching, pull requests' },
    ],
  },
  {
    id: 'foundations',
    index: '05',
    title: 'Interfaces & foundations',
    level: 'WORKING',
    color: 'muted',
    evidence: 'SFTG · EmotionEcho',
    skills: [
      { name: 'React awareness', note: 'Consuming Spring APIs — not a frontend claim' },
      { name: 'Python', note: 'OpenCV / DeepFace, academic work only' },
      { name: 'DSA', note: 'Arrays, maps, complexity awareness' },
      { name: 'Networking', note: 'HTTP, TLS, status codes, proxy hops' },
      { name: 'Linux basics', note: 'Shell, processes, ports, logs' },
    ],
  },
];

export const STACK_NOTE =
  'Proficiency is shown by what shipped, not a percentage bar. Levels: CORE = used in most builds · APPLIED = used in a real project · WORKING = functional, still deepening. Every module names the project that proves it.';

export const PROJECTS = [
  {
    id: 'fingateway',
    index: '01',
    priority: 'P0',
    title: 'FinGateway',
    subtitle: 'Fail-Closed API Security Gateway',
    type: 'Independent · Backend',
    year: '2026',
    status: 'VALIDATION BUILD',
    tagline: 'OAuth2 to audit row: every request is authenticated, scored, and recorded before business logic sees it.',
    metrics: [
      { label: 'RATE HELD', value: '500', unit: 'rps · 60 s' },
      { label: 'P95', value: '9.1', unit: 'ms steady' },
      { label: 'TESTS', value: '351', unit: 'of 351 pass · CI' },
      { label: 'CHAOS', value: '16/16', unit: 'held' },
    ],
    problem:
      'A backend that accepts its own API as trusted has no control over what reaches it. Commodity gateways proxy traffic and enforce static limits, but they do not understand a fintech tenant, a payment retry, or an evidence request. FinGateway puts authentication, quota, inspection, scoring and replay protection in one admission path in front of any backend.',
    architecture:
      'Two Spring Boot services. fintech-gateway (:8081) runs five filters, then an eight-step admission pipeline; fintech-backend (:8080) is the protected API. Redis holds the blacklist, trust tier, tenant+client quota, abuse ceiling and idempotency claims — resolved in one atomic Lua script. MySQL holds a sampled audit trail with Flyway-managed schema. The stack runs on Docker Compose with health-check-ordered startup and non-root, read-only containers.',
    stages: [
      'Tenant claim — signed claim · 403 on X-Tenant-Id mismatch',
      'Caller IP — X-Forwarded-For only if TRUST_PROXY=true',
      'Redis admission — blacklist · trust · quota · abuse in one Lua script',
      'Method allowlist — 405 before any body is read',
      'Body + WAF — buffer to MAX_BODY_BYTES · 3-pass normalise · inspect',
      'Risk score — allow / throttle / block',
      'Idempotency — 3-state claim · replay · 409 on race',
      'Proxy + audit — upstream · release claim · async audit row · metrics',
    ],
    implementation: [
      'OAuth2 client-credentials JWTs validated locally against JWKS; the tenant comes from a signed claim, and a mismatched X-Tenant-Id is rejected with 403.',
      'Fail-closed admission: a Redis or trust-store failure returns 503, never an allow-because-we-could-not-check.',
      'GCRA quota per tenant+client with a tenant+IP abuse ceiling, plus an exact sorted-set fallback for auditors who want reference window semantics. 429 responses carry Retry-After and X-RateLimit-* headers.',
      'WAF normalisation across three decoding passes, HTML entities, Unicode compatibility forms and control-character stripping, then SQLi / XSS / traversal / command-injection inspection on a buffered body.',
      'Three-state idempotency (NOT_EXISTS → IN_PROGRESS → COMPLETED) with cached request and response wrappers; replays return the stored response and a concurrent duplicate gets 409.',
      'Audit sampling that never samples security evidence: every BLOCK, auth failure, payment path, idempotency interaction and trust-tier mutation is persisted at 100%, and every compliance response exposes sampled/sampleRate.',
    ],
    challenges: [
      'An HTTP InputStream can only be read once. Inspection consumed the body and the proxy had nothing left — fixed with a CachedBodyRequestWrapper that stores bytes on first read and replays them.',
      'Every k6 virtual user shared one IP, so the gateway blacklisted its own load test within seconds. Fixed by raising thresholds through environment variables for the run, then restoring production values.',
      'The response wrapper emitted duplicate chunked Transfer-Encoding headers that k6 rejected. Fixed by returning byte[] with an explicit Content-Length from the controller.',
      'At the planned T4 target of 20,000 req/s — a hypothesis in SCALING-PLAN.md, not a measured result — one audit row per request is ~1.7B rows/day before indexes. ADR-001 samples only clean ALLOW traffic and proves the never-sample list with unit tests that assert no extra Redis or database call on the request path.',
    ],
    limits: [
      'Validation build, not generally available. The evidence export is runtime evidence, not PCI-DSS, RBI or NPCI attestation — control mapping and sign-off stay operator obligations.',
      'The regex WAF runs three-pass normalisation, but it is a bounded control, not a managed WAF. Novel payloads can still get through; a production deployment terminates at a real WAF at the edge.',
      'Identity is IP-based for the abuse ceiling. X-Forwarded-For is ignored unless TRUST_PROXY=true, so multi-proxy deployments need explicit configuration.',
      'Single-host Docker Compose benchmark. No multi-region, no HA failover story, and no external penetration test.',
      'Kubernetes manifests (3 replicas, HPA 3–12, PDB, NetworkPolicy, dev/prod overlays) render in the repo but have not been applied to a live cluster. Treat them as unvalidated.',
      'The release workflow ran for `v0.1.0`: CycloneDX SBOM, multi-arch GHCR image, Trivy CRITICAL scan, cosign keyless signing and an SBOM attestation, with BuildKit provenance. Tag releases still skip the nine real-Redis contract tests.',
    ],
    tech: [
      'Java 21',
      'Spring Boot 4.1.2',
      'Spring Security 7.1.2',
      'Spring Data Redis',
      'Spring Data JPA',
      'MySQL 8',
      'Flyway',
      'Redis 7',
      'Docker Compose',
      'Nginx',
      'k6',
      'JUnit 6',
    ],
    repo: 'https://github.com/anupkumarsharma9705/fintech-api-gateway',
    note: '60 s hold at 500 rps · steady p95 9.1 / p99 22.0 ms · 351/351/0 in CI (9 Redis tests opt-in locally) · 16/16 chaos · commit 52087a3. Validation build — runtime evidence, not a certification.',
    expandedByDefault: true,
  },
  {
    id: 'leash',
    index: '02',
    priority: 'P0',
    title: 'Leash',
    subtitle: 'Spending Controls for AI Agents',
    type: 'Hackathon · Full-stack',
    year: '2026',
    status: 'SANDBOX ONLY',
    tagline: 'The agent asks to pay. A separate process it cannot edit decides whether it may.',
    metrics: [
      { label: 'TESTS', value: '386/386', unit: 'pass/run' },
      { label: 'POLICY COVERAGE', value: '97.5', unit: '% line · policy pkg' },
      { label: 'DECISIONS', value: '03', unit: 'approve · escalate · deny' },
      { label: 'LEDGER', value: 'APPEND', unit: 'only' },
    ],
    problem:
      'An agent that can call a payment API can empty an account. Prompt injection, a hallucinated invoice, or a retry loop is enough. A max_amount check inside the agent is not a control, because the agent owns the check. The control has to live in a separate process with a human-owned policy and a ledger the agent cannot rewrite.',
    architecture:
      'A Spring Boot control plane between the agent and PayPal Payouts. The agent authenticates with a bearer key over the public HTTP API and has no service or database access. One short transaction locks the agent row, replays the idempotency key, sums the UTC week’s spent and reserved budget, runs a pure policy engine, and persists the payment, any approval row, and the ledger facts. Then it commits. Only after that commit does it call PayPal, outside every transaction. A signed webhook is verified over the raw request bytes, deduplicated by event id, and applied through a payment state machine.',
    stages: [
      'Agent bearer key',
      'Agent row lock',
      'Idempotency replay',
      'Weekly budget aggregate',
      'Pure policy engine',
      'Commit decision + ledger',
      'PayPal Payouts (post-commit)',
      'Signed webhook → state machine',
    ],
    implementation: [
      'A pure policy engine evaluates a weekly USD budget, a payee allow-list, an auto-approve threshold, and a hard per-payment cap. It has no I/O, which is why policy line coverage is measurable and scoped to com/leash/policy/**.',
      'Commit the decision, then call PayPal. A transient PayPal failure leaves the payment APPROVED and the reconciler retries with the payment id as the PayPal idempotency key; a definitive 4xx marks it FAILED.',
      'Approving an escalation re-runs the entire policy against the current budget rather than trusting the earlier decision, so a second approval cannot spend money the first one already reserved.',
      'Append-only ledger: every request, decision, reservation, submission, and status change is a new row, and out-of-order webhook events cannot regress a terminal state.',
      'Startup guard refuses to boot against a non-sandbox PayPal host unless the owner explicitly overrides it, so a missing environment variable cannot silently move real money.',
      'React + AG Grid operator console with server-side paging and filters, plus a scripted demo profile that replays three invoices with stable idempotency keys and no budget change.',
    ],
    challenges: [
      'Calling PayPal inside the decision transaction would hold a database connection across an external network call. Splitting it introduced a new failure state — APPROVED but not yet submitted — so the reconciler became a first-class component rather than an afterthought.',
      'Webhooks arrive out of order. The state machine encodes legal transitions so a late SUBMITTED event cannot move a COMPLETED payment backwards.',
      'Suspending an agent must take effect on the next decision, not the next deploy. The check reads the agent row inside the same lock as the budget aggregate.',
      'The single in-memory admin user and module-memory session are a deliberate hackathon scope cut, documented as a limit rather than dressed up as SSO.',
    ],
    limits: [
      'Sandbox only, not production-ready. A live PayPal payout and a live webhook were never verified — the adapter and webhook paths are covered by WireMock tests, which is not a substitute for a real $1.00 run.',
      'USD only, one payout item per request, single-tenant. No organisations, teams, SSO, MFA, or per-operator roles.',
      'No general API rate limiting or abuse detection; only the admin login has a per-IP failed-attempt limiter. The reconciler is one scheduled loop and is not coordinated across instances.',
      'No data-retention or archival policy, and the append-only ledger means a reset requires a schema drop in a local database.',
    ],
    tech: [
      'Java 21',
      'Spring Boot 4.1.2',
      'Spring Security 7.1',
      'PostgreSQL 16',
      'Flyway',
      'Testcontainers',
      'WireMock',
      'JUnit 6',
      'React',
      'AG Grid',
      'Vite',
      'PayPal Payouts sandbox',
      'Docker',
      'MIT',
    ],
    repo: 'https://github.com/anupkumarsharma9705/Leash',
    note: '386 run / 386 pass / 0 skipped · 97.5% line coverage (115/118) for com/leash/policy/** only, against a 90% scoped gate · Spotless clean across 213 Java files. Sandbox only: no live payout, no live webhook.',
  },
  {
    id: 'sftg',
    index: '03',
    priority: 'P1',
    title: 'SFTG',
    subtitle: 'Secure File Transfer Gateway',
    type: 'Academic · Backend',
    year: '2024–25',
    status: 'COMPLETE',
    tagline: 'Expiring, revocable share links — and a scanner that decides whether the file is safe to store at all.',
    metrics: [
      { label: 'TESTS', value: '127/127', unit: 'pass/run' },
      { label: 'LINE COVERAGE', value: '90.4', unit: '%' },
      { label: 'BRANCH', value: '81.0', unit: '%' },
      { label: 'DOWNLOAD CAP', value: '05', unit: 'per link' },
    ],
    problem:
      'Authenticated users need to share files through time-limited links without exposing database ids, storage paths, or the underlying bucket layout. The link has to expire, be revocable, and survive a server restart — and a file has to be inspected before it is stored, not after someone downloads it.',
    architecture:
      'Three-layer Spring Boot service: Controller → Service → Repository. A stateless JWT filter authenticates every request before business logic, backed by a database token blacklist so revocation survives a restart. MySQL holds file metadata; binaries stay on a local volume behind opaque token links. VirusTotal v3 does hash-first scanning and Apache Tika sniffs the real content type. Bucket4j rate-limits public endpoints, and a scheduled job removes expired files and their metadata every five minutes.',
    stages: [
      'JWT filter + blacklist',
      'Controller',
      'Service',
      'Repository',
      'Public link token',
    ],
    implementation: [
      'JWT authentication with a DB-backed blacklist, so a logout or revocation is still enforced after a restart — an in-memory set would not be.',
      'VirusTotal v3 integration that looks the SHA-256 up first and only uploads unknown files, which keeps the API quota usable.',
      'Apache Tika content-based MIME detection, so a .jpg that is actually an executable is rejected on content rather than extension.',
      'Public share links with a TTL, a revocation record, and a five-download cap; links never expose a storage path or a sequential id.',
      'Bucket4j token-bucket rate limiting on the public download and share endpoints.',
      'Scheduled cleanup every five minutes that removes expired files and all associated rows, plus a global @ControllerAdvice returning RFC 7807 errors.',
    ],
    challenges: [
      'Revocation that survives a restart: an in-memory deny-list is cleared by every deploy, so the blacklist moved into MySQL and is checked in the filter chain.',
      'Extension spoofing: trusting the filename meant a renamed payload passed. Tika now reads magic bytes and returns the detected type.',
      'Scanner quota and latency: uploading every file to VirusTotal burned the free tier. Hashing first and uploading only unknown files cut the calls without weakening the gate.',
      'Concurrent uploads of the same logical file created duplicate rows; the service layer now serialises the check-and-insert.',
    ],
    limits: [
      'VirusTotal is an external dependency with a quota and a latency cost. There is no local scanner, so a quota outage degrades to a queued state rather than a scan.',
      'Binary storage is a local compose volume, not object storage with lifecycle policies or server-side encryption.',
      'No frontend tests. The React client is supplementary; the backend is the deliverable.',
      'Single-node MySQL with no replica or failover story.',
    ],
    tech: [
      'Java 21',
      'Spring Boot 3.4.11',
      'Spring Security 6',
      'JJWT 0.11.5',
      'Bucket4j 8.15',
      'Apache Tika',
      'VirusTotal v3',
      'MySQL 8',
      'Spring Data JPA',
      'Docker',
      'GitHub Actions',
      'JUnit 5 · Mockito',
    ],
    repo: 'https://github.com/anupkumarsharma9705/Secure-File-Transfer-Gateway',
    note: '127 run / 127 pass / 0 skipped · 90.4% line / 81.0% branch · contract, integration, and smoke jobs in CI. The 9 integration tests now run in CI against a MySQL service (Testcontainers locally).',
  },
];

export const LAB = {
  label: 'LAB / IN PROGRESS',
  note: 'Unfinished work, listed so the page does not overstate what ships. Naming the gap is the point.',
  items: [
    {
      title: 'Triage Bot',
      kind: 'Spring Boot · JavaParser',
      year: '2026',
      status: 'SCAFFOLD',
      line: 'Ingests OWASP Dependency-Check JSON and adds an import-level reachability signal on top of raw CVSS ranking, so teams triage findings their code can actually reach.',
      honest:
        'Not built yet: risk scoring, /api/report, and the test suite. Reachability is import-level, not call-graph — it misses reflection and DI, and flags an imported-but-unused class as reachable.',
      repo: 'https://github.com/anupkumarsharma9705/Triage-Bot',
    },
  ],
};

export const ARCHIVE = {
  label: 'ARCHIVE',
  note: 'Kept for honesty, not for hire.',
  items: [
    {
      title: 'EmotionEcho',
      kind: 'Academic · Computer Vision',
      year: '2024',
      line: 'Local OpenCV + DeepFace inference with no cloud calls. It taught me frame budgets and CPU inference cost; it is not a backend credential.',
    },
  ],
};

export const ARTIFACTS = [
  {
    id: 'architecture',
    file: 'ARCHITECTURE.MD',
    title: 'SYSTEM ARCHITECTURE',
    subtitle: 'FinGateway — five servlet filters, then eight admission steps',
    type: 'architecture',
    pipelineLabel: 'REQUESTLOGGINGFILTER · 8-STEP ADMISSION',
    filters: [
      { order: 'HIGHEST', name: 'RequestIdFilter', detail: 'X-Request-Id · MDC' },
      { order: '1', name: 'SecurityHeadersFilter', detail: 'HSTS · CSP · no-sniff' },
      { order: '2', name: 'InternalOpsAuthFilter', detail: 'X-Internal-Ops-Key' },
      { order: '3', name: 'ClientAuthFilter', detail: 'OAuth2 JWT · tenant · scopes' },
      { order: '4', name: 'RequestLoggingFilter', detail: 'runs steps 1–8' },
    ],
    stages: [
      { n: '01', name: 'Tenant claim', detail: 'signed claim · 403 mismatch' },
      { n: '02', name: 'Caller IP', detail: 'XFF only if TRUST_PROXY' },
      { n: '03', name: 'Redis admission', detail: 'blacklist · trust · quota' },
      { n: '04', name: 'Method allowlist', detail: '405 before body' },
      { n: '05', name: 'Body + WAF', detail: 'buffer · 3 passes · inspect' },
      { n: '06', name: 'Risk score', detail: 'allow / throttle / block' },
      { n: '07', name: 'Idempotency', detail: '3-state · 409 on race' },
      { n: '08', name: 'Proxy + audit', detail: 'upstream · async audit' },
    ],
    backend: ['GatewayController', 'Service', 'Repository', 'MySQL 8'],
    stores: [
      { name: 'Redis 7', detail: 'blacklist · trust · quota · idempotency' },
      { name: 'MySQL audit', detail: 'sampled rows + compliance export' },
    ],
    notes: [
      'The first four filters sit in front of RequestLoggingFilter; the eight admission steps run inside it.',
      'Gateway :8081 admits; the protected API :8080 never sees an unvalidated request.',
      'Blacklist, trust tier, tenant quota and abuse ceiling resolve in one atomic Redis script.',
      'No INSERT runs on a Tomcat thread — the audit buffer owns the write path.',
    ],
    meta: { filters: 5, stages: 8, stores: 2 },
  },
  {
    id: 'threat-model',
    file: 'THREAT_MODEL.MD',
    title: 'THREAT MODEL (STRIDE)',
    subtitle: 'FinGateway — implemented controls, not aspirations',
    type: 'threats',
    headers: ['THREAT', 'VECTOR', 'CONTROL', 'STAGE'],
    rows: [
      ['Spoofing', 'Forged or replayed JWT', 'OAuth2 client credentials · local JWKS validation · short TTL · audience check', 'FILTER 3'],
      ['Tampering', 'Header or origin spoofing', 'X-Forwarded-For ignored unless TRUST_PROXY=true · malformed values fall back to socket IP', '02'],
      ['Repudiation', '“I never called that endpoint”', 'Audit row with request id + client_id · security events never sampled', '08'],
      ['Info disclosure', 'Stack traces / debug surface', 'RFC 7807 handler · no debug in prod · security headers', 'FILTER 1'],
      ['Denial of service', 'Quota exhaustion / window burst', 'Tenant+client GCRA · tenant+IP ceiling · 429 with Retry-After', '03'],
      ['Elevation', 'Cross-tenant access', 'Tenant bound to a signed claim · mismatched X-Tenant-Id → 403', '01'],
      ['Injection', 'SQLi / XSS / traversal / command', 'Three-pass normalisation, then detection before the proxy', '05'],
      ['Replay', 'Duplicate payment', 'Three-state idempotency claim · 409 on a concurrent duplicate', '07'],
    ],
    statuses: [
      { label: 'MITIGATED', color: 'green' },
      { label: 'MITIGATED', color: 'green' },
      { label: 'PARTIAL', color: 'gold' },
      { label: 'MITIGATED', color: 'green' },
      { label: 'MITIGATED', color: 'green' },
      { label: 'MITIGATED', color: 'green' },
      { label: 'PARTIAL', color: 'gold' },
      { label: 'PARTIAL', color: 'gold' },
    ],
    meta: { threats: 8, mitigated: 5, partial: 3, residual: 'NOT ZERO' },
    residualNote:
      'Residual risk: the audit log is application-append-only, not tamper-evident; regex detection over normalised input is bypassable; idempotency stops duplicate effects but is not full nonce/timestamp replay protection.',
  },
  {
    id: 'capacity',
    file: 'CAPACITY.MD',
    title: 'CAPACITY EVIDENCE',
    subtitle: 'k6 — 60 s sampled read at 500 rps',
    type: 'k6',
    jsonFile: 'capacity-summary.json',
    summary: [
      { label: 'RATE', value: '500 rps · 60 s' },
      { label: 'P95', value: '9.1 ms steady' },
      { label: 'P99', value: '22.0 ms steady' },
      { label: 'ERROR RATE', value: '0.00%' },
      { label: 'HOST', value: '12 vCPU / 16 GB' },
      { label: 'GATEWAY', value: '2 CPU / 1 GiB' },
      { label: 'COMMIT', value: '52087a3' },
      { label: 'RUN', value: '2026-11-18' },
    ],
    json: {
      run: 'capacity-read-saturated-500rps-20261118-132910',
      rate_rps: 500,
      profile: 'sampled read',
      latency_ms: { p95: 9.1, p99: 22.0 },
      error_rate: 0.0,
      host: 'Windows 11, 12 vCPU, 16 GB',
      gateway: '2 CPU / 1 GiB container',
      commit: '52087a3',
    },
    thresholdLabel: 'MEASURED_CHECKS',
    thresholds: [
      { name: 'Sustained rate', rule: 'sampled read · 60 s hold', actual: '500 rps' },
      { name: 'p95', rule: 'steady-state · gateway + Redis + MySQL', actual: '9.1 ms' },
      { name: 'p99', rule: 'steady-state · gateway + Redis + MySQL', actual: '22.0 ms' },
      { name: 'http_req_failed', rule: 'no failed requests', actual: '0.00%' },
    ],
    scenarioLabel: 'OTHER_PROFILES',
    scenarioMeta: 'PROFILE',
    scenarios: [
      { name: 'Health @ 1,000 rps', detail: 'p95 4.2 ms', width: '46%', color: 'muted' },
      { name: 'WAF clean @ 500 rps', detail: 'p95 4.4 ms · 0 audit drops', width: '48%', color: 'red' },
      { name: 'Soak @ 400 rps · 1 h', detail: 'p95 6.2 ms · p99 2.2 s', width: '68%', color: 'gold' },
      { name: 'Read @ 500 rps', detail: 'p95 9.1 ms · p99 22.0 ms', width: '100%', color: 'cyan' },
    ],
    footnote:
      'One host, Docker Desktop, a 2 CPU / 1 GiB gateway container, 60 s hold at 500 rps. The 1-hour soak held p95 6.2 ms but produced a 2.2 s p99 tail; it is reported, not hidden. Reproducible benchmark, not a production SLA — and not a multi-region claim.',
  },
  {
    id: 'attack-mix',
    file: 'K6_ATTACK_MIX.JSON',
    title: 'ATTACK-MIX RUN',
    subtitle: 'k6 — 60 s, 50 VUs, three curated payload classes',
    type: 'k6',
    summary: [
      { label: 'DURATION', value: '60 s' },
      { label: 'VIRTUAL USERS', value: '50' },
      { label: 'REQUESTS', value: '6,296' },
      { label: 'THROUGHPUT', value: '104.9 rps' },
      { label: 'P95', value: '44.3 ms' },
      { label: 'P99', value: '47.6 ms' },
      { label: 'ERROR RATE', value: '0.00%' },
      { label: 'PAYLOAD CLASSES', value: '3 / 3' },
    ],
    json: {
      duration: '60s',
      virtual_users: 50,
      total_requests: 6296,
      requests_per_second: 104.9,
      latency_ms: { p90: 41.8, p95: 44.3, p99: 47.6, max: 89.1 },
      error_rate: 0.0,
      payload_classes_detected: '3/3',
    },
    thresholdLabel: 'THRESHOLDS',
    thresholds: [
      { name: 'http_req_duration p(99)', rule: '< 100 ms', actual: '47.6 ms' },
      { name: 'http_req_failed', rule: 'rate < 1%', actual: '0.00%' },
      { name: 'attack_detection', rule: 'rate == 100%', actual: '100%' },
    ],
    scenarioLabel: 'SCENARIO_MIX',
    scenarios: [
      { name: 'Legitimate traffic', detail: '40 VUs · 85 rps', width: '81%', color: 'cyan' },
      { name: 'SQL injection', detail: '5 VUs · 10 rps', width: '10%', color: 'red' },
      { name: 'XSS payloads', detail: '3 VUs · 5 rps', width: '5%', color: 'gold' },
      { name: 'Rate-limit stress', detail: '2 VUs · 4 rps', width: '4%', color: 'muted' },
    ],
    footnote:
      'Curated payload set, not a WAF benchmark. 3/3 means the three classes in this script were caught — not that detection is exhaustive.',
    meta: { vus: 50, requests: '6,296', errors: '0.00%' },
  },
  {
    id: 'adr-log',
    file: 'ADR_LOG.MD',
    title: 'DECISION RECORDS',
    subtitle: 'FinGateway — the decisions that cost something',
    type: 'adr',
    records: [
      {
        id: 'ADR-001',
        title: 'Sample clean ALLOW traffic; never sample security evidence',
        status: 'ACCEPTED',
        date: '2026-11-16',
        context:
          'One audit row per request at the planned T4 target of 20,000 req/s (a hypothesis, not a measurement) is ~1.7B rows/day before indexes. The database becomes the bottleneck long before the gateway does, but dropping records silently is worse than no sampling: it creates false confidence.',
        decision:
          'Sample only clean ALLOW traffic. Persist every BLOCK, every auth failure, every payment path, every idempotency interaction and every trust-tier mutation at 100%. Derive the sample deterministically from a salted request id, expose sampled/sampleRate on every compliance response, and default to 1.0 with a prod floor of 0.01.',
        consequences:
          'Audit volume becomes tractable without losing the events an auditor asks for. The evidence export must carry a sampling disclaimer, and the never-sample list still needs a named compliance owner’s sign-off before any pilot.',
      },
      {
        id: 'DEC-002',
        title: 'GCRA as the default limiter, sorted-set fallback for exact semantics',
        status: 'ACCEPTED',
        date: 'DERIVED',
        context:
          'A fixed window is exploitable at the boundary: 11:59 and 12:00 allow a double burst. A sorted set gives exact window semantics but keeps O(log N) state per caller.',
        decision:
          'GCRA is the default because it holds O(1) state per key and smooths bursts. The sorted-set implementation stays available behind RATE_LIMIT_ALGORITHM for auditors who want reference window behaviour.',
        consequences:
          'Two implementations to test. The default is cheaper under load; the fallback is the one you can explain to an auditor line by line.',
      },
      {
        id: 'DEC-003',
        title: 'Commit the idempotency claim before the upstream call',
        status: 'ACCEPTED',
        date: 'DERIVED',
        context:
          'A payment retry must not charge twice. An HTTP body can only be read once, and two concurrent requests can both pass a naive isProcessed check.',
        decision:
          'Cache raw request bytes, claim the key atomically with SET NX EX in an IN_PROGRESS state, and persist the response on completion. Replays return the stored response; a concurrent duplicate gets 409.',
        consequences:
          'Roughly 2 KB per in-flight request, bounded by TTL. A crashed request can leave a stale claim, so the TTL is part of the contract rather than an optimisation.',
      },
      {
        id: 'DEC-004',
        title: 'Fail closed when Redis, JWKS, or the trust store is unavailable',
        status: 'ACCEPTED',
        date: 'DERIVED',
        context:
          'The easy default under dependency failure is to allow the request so the service stays up. For an admission gateway that inverts the entire control.',
        decision:
          'A Redis, JWKS, or trust-store failure returns 503 from the gateway. Auth dependency failure is never mapped to 401/403 and never becomes an unauthenticated pass-through.',
        consequences:
          'Availability is now coupled to the dependencies, by design. The chaos suite asserts the 503 path rather than assuming it, and operators get a clear failure instead of a silent bypass.',
      },
    ],
    meta: { total: 4, accepted: 4, proposed: 0, deprecated: 0 },
    footnote:
      'ADR-001 is the committed record in docs/adr/. DEC-002–DEC-004 are derived from the README, configuration, and commit history; they are not separately signed records, so no precise decision date is claimed.',
  },
];

export const EDUCATION = [
  {
    index: '01',
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'St. Peter’s Engineering College',
    location: 'Hyderabad, Telangana',
    period: '2021 — 2025',
    grade: 'CGPA 7.73 / 10',
    color: 'red',
    highlights: [
      'Software development specialization — Java and backend systems.',
      'Final-year project: SFTG, a secure file transfer gateway with JWT auth, content-based scanning, and controlled public links.',
      'SFTG then became the first of three backend systems; FinGateway and Leash followed after graduation.',
    ],
  },
  {
    index: '02',
    degree: 'Class XII — Science (PCM)',
    institution: 'Sri Chaitanya Junior College',
    location: 'Hyderabad, Telangana',
    period: '2019 — 2021',
    grade: '93.4%',
    color: 'cyan',
    highlights: ['Mathematics and physics foundation applied to algorithm and system design.'],
  },
  {
    index: '03',
    degree: 'Class X',
    institution: 'Navodaya High School',
    location: 'Hyderabad, Telangana',
    period: '2018 — 2019',
    grade: '88%',
    color: 'muted',
    highlights: ['Strong mathematics performance. Active in sports and extracurriculars.'],
  },
];

export const EDUCATION_STATS = [
  { value: '2025', label: 'GRADUATION' },
  { value: '7.73', label: 'B.TECH CGPA' },
  { value: '93.4%', label: 'CLASS XII' },
];

export const CERTS = [
  {
    id: 'fullstack',
    category: 'DEVELOPMENT',
    issuer: 'Coursera · Board Infinity',
    title: 'Java FullStack Developer',
    year: '2024',
    description:
      'A three-course specialization: Java fundamentals, frontend for Java full stack, and data structures with Java. The base I built Spring Boot services on.',
    topics: ['Core Java', 'DSA', 'Angular basics', 'Spring'],
    url: 'https://drive.google.com/file/d/1ZD-lCniDEgbbp48ik3MgZNZ05AuB2yJU/view?usp=sharing',
    color: 'cyan',
  },
  {
    id: 'frontend',
    category: 'DEVELOPMENT',
    issuer: 'Coursera · Meta',
    title: 'Introduction to Front-End Development',
    year: '2024',
    description:
      'Frontend fundamentals so I can read a React client and reason about the API contract it consumes — not a frontend engineering claim.',
    topics: ['HTML', 'CSS', 'JavaScript', 'React basics'],
    url: 'https://drive.google.com/file/d/1FUMfknhpnLak-4HgapKsYs9KuLDVP25V/view?usp=sharing',
    color: 'cyan',
  },
  {
    id: 'cybersec',
    category: 'SECURITY',
    issuer: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity',
    year: '2024',
    description:
      'Threat landscape, attack vectors, and defensive practice for public-facing services. The vocabulary behind the threat model on this page.',
    topics: ['Threat landscape', 'Network security', 'Defence in depth'],
    url: 'https://drive.google.com/file/d/1d7drQKIwh_prIMIRL03IkmD3OLOyoMyt/view?usp=sharing',
    color: 'red',
  },
];

export const CERT_FILTERS = ['ALL', 'DEVELOPMENT', 'SECURITY'];

export const CERTS_NOTE =
  'Three credentials, each linked to its issued certificate. No unlinked certificate is presented as verified.';

export const CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    note: 'Best for roles, contract work, and reviews. Replies within a day.',
    color: 'red',
    copy: true,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: PROFILE.linkedinLabel,
    href: PROFILE.linkedin,
    note: 'Recruiter-friendly. Usually monitored daily.',
    color: 'cyan',
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: PROFILE.githubLabel,
    href: PROFILE.github,
    note: 'Source, commit history, CI runs, and load-test artifacts.',
    color: 'gold',
  },
  {
    id: 'x',
    label: 'X / TWITTER',
    value: PROFILE.xLabel,
    href: PROFILE.x,
    note: 'Occasional notes on backend and security.',
    color: 'muted',
  },
];

export const CONTACT_FORM = {
  title: 'DIRECT_TRANSMISSION',
  note: 'No server. No tracking. Submitting opens your mail client with the message prefilled — you can edit it before sending.',
  submit: 'Compose email',
  success: 'Draft opened in your mail client. Nothing was sent automatically.',
};

export const CONTACT_SUBJECTS = [
  'Backend role (full-time)',
  'Contract or freelance project',
  'Security engineering role',
  'Project review',
  'Résumé request',
  'Something else',
];

export const SHORTCUTS = [
  { keys: ['⌘', 'K'], alt: ['Ctrl', 'K'], label: 'Command palette' },
  { keys: ['/'], label: 'Search / jump' },
  { keys: ['G', 'S'], label: 'Go to system' },
  { keys: ['G', 'P'], label: 'Go to profile' },
  { keys: ['G', 'T'], label: 'Go to stack' },
  { keys: ['G', 'G'], label: 'Go to work' },
  { keys: ['G', 'A'], label: 'Go to artifacts' },
  { keys: ['G', 'L'], label: 'Go to log' },
  { keys: ['G', 'C'], label: 'Go to certs' },
  { keys: ['G', 'U'], label: 'Go to uplink' },
  { keys: ['T'], label: 'Toggle theme' },
  { keys: ['?'], label: 'This shortcut map' },
  { keys: ['Esc'], label: 'Close any overlay' },
];
