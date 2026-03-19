import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Database, GitBranch, ShieldCheck, Layers3, Workflow, Search, MessageSquareMore, FileCode2, Radar, Blocks, Sparkles, ArrowDownToLine, Server } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BarclaysLogo from "@/components/BarclaysLogo";

const targetDatabases = [
  {
    name: "PostgreSQL",
    description: "Open-source relational database with strong JSON support, ACID compliance, and mature ecosystem. Ideal for document-style workloads that benefit from relational integrity, complex queries and rich indexing.",
    fit: "General-purpose replacement for most MongoDB collections with relational or semi-structured access patterns",
    icon: Database,
  },
  {
    name: "Amazon Aurora (PostgreSQL / MySQL)",
    description: "Managed cloud-native relational engine with auto-scaling, high availability and read replicas. Reduces operational overhead while providing relational guarantees that MongoDB lacks.",
    fit: "High-throughput transactional workloads requiring five-nines availability and minimal DBA effort",
    icon: Server,
  },
  {
    name: "Amazon DynamoDB",
    description: "Fully managed key-value and document store with single-digit millisecond latency at any scale. Best for high-velocity, partition-friendly workloads with predictable access patterns.",
    fit: "Session stores, event logs, feature flags, and lookup-heavy services with simple query patterns",
    icon: Layers3,
  },
  {
    name: "Azure Cosmos DB",
    description: "Globally distributed, multi-model database with tunable consistency levels. Supports MongoDB wire protocol for phased migration, plus native SQL, Gremlin and table APIs.",
    fit: "Multi-region workloads and teams already invested in Azure, with optional MongoDB compatibility mode for staged cutover",
    icon: Radar,
  },
  {
    name: "Apache Cassandra / Amazon Keyspaces",
    description: "Wide-column store built for massive write throughput and linear horizontal scalability. Excellent for time-series, audit trails and append-heavy patterns.",
    fit: "Event sourcing, write-heavy audit logs and IoT-style ingestion where MongoDB sharding has become a bottleneck",
    icon: Blocks,
  },
  {
    name: "Elasticsearch / OpenSearch",
    description: "Distributed search and analytics engine. Best for workloads where MongoDB is being used primarily for full-text search, log aggregation or analytics dashboards.",
    fit: "Search-centric collections, observability data, and analytics workloads currently shoe-horned into MongoDB aggregation pipelines",
    icon: Search,
  },
];

const principles = [
  {
    title: "Start with estate-wide discovery, not one-off rewrites",
    text: "Index every MongoDB-connected repository, shared library, data access layer, ETL pipeline and infrastructure-as-code module. Use Ask Devin and DeepWiki to map collection usage, aggregation pipelines, driver dependencies, connection patterns and downstream consumers before any code is changed.",
    icon: Search,
  },
  {
    title: "Plan once, execute across many sessions",
    text: "Use Ask Devin to scope the work, cluster it into offloading waves by domain, and generate context-rich prompts. Then spin parallel Devin sessions against isolated workstreams such as schema translation, data movers, service refactors, tests, Terraform and rollout automation.",
    icon: Workflow,
  },
  {
    title: "Keep humans on architecture and review",
    text: "Devin should do the analysis, implementation and PR drafting; Barclays engineers should stay focused on target database selection, data model choices, rollout controls, exception handling and PR approval discipline.",
    icon: ShieldCheck,
  },
];

const advantages = [
  "Map MongoDB collection schemas, aggregation pipelines, driver usage, and downstream service coupling before execution begins",
  "Translate document access patterns into relational, key-value or columnar models depending on the chosen target database",
  "Generate migration plans that can be reused as playbooks across dozens of teams and repositories",
  "Parallelise repetitive engineering work across many Devin sessions without fragmenting the operating model",
  "Use MCP integrations to pull in external context from SonarQube, observability tools, ticketing systems and data platforms",
  "Create PRs with a repeatable offloading checklist so reviewers focus on correctness, rollback and performance",
];

const phases = [
  {
    phase: "01",
    title: "Estate discovery and MongoDB surface-area mapping",
    body: "Index every relevant repository: services, libraries, ETL jobs, IaC, CI pipelines and migration tooling. Ask Devin to produce a dependency map of every MongoDB touchpoint, including connection strings, driver configurations, collection access patterns, aggregation pipelines, change streams, indexes, TTL policies, scheduled jobs, reports, tests and dashboards.",
    outputs: ["MongoDB estate inventory", "Risk-ranked offloading domains", "Repo and team cut plan"],
  },
  {
    phase: "02",
    title: "Target database selection and model design",
    body: "Have Devin analyse access patterns for each collection cluster, then recommend the appropriate target database: PostgreSQL for relational workloads, DynamoDB for key-value lookups, Aurora for managed transactional services, Cosmos DB for multi-region requirements, Cassandra for write-heavy streams, or Elasticsearch for search-centric use cases. Design target schemas, table structures, partition strategies and index plans.",
    outputs: ["Target DB recommendations per domain", "Schema mapping documents", "Access-pattern review pack"],
  },
  {
    phase: "03",
    title: "Task scoping and playbook creation",
    body: "Use Ask Devin to break the offloading programme into repeatable task families: DAO rewrites from MongoDB drivers to target DB clients, query refactors from aggregation pipelines to SQL or target query languages, API contract updates, data backfill jobs, parity tests, observability updates, secrets changes and infrastructure updates. Convert the best prompts into reusable playbooks.",
    outputs: ["Wave plan", "Reusable playbooks", "Session-ready prompts"],
  },
  {
    phase: "04",
    title: "Parallel implementation",
    body: "Run many Devin sessions in parallel against isolated scopes. One session can rewrite repository code from MongoDB drivers to the target client, another can create dual-read or dual-write adapters for phased cutover, another can generate verification suites, while others update Terraform, CI pipelines, runbooks and deployment configuration.",
    outputs: ["Draft PRs", "Infra changes", "Automated validation assets"],
  },
  {
    phase: "05",
    title: "Governance, review and remediation",
    body: "Use repo skills and checklist-driven reviews so every PR validates destructive operations, rollback safety, data parity, null-handling, transactional assumptions and query performance. Bring SonarQube or other static-analysis tooling in via MCP or automation so technical debt and code quality issues are remediated while the offloading is happening, not after it.",
    outputs: ["Reviewable PRs", "Quality gates", "Rollback evidence"],
  },
  {
    phase: "06",
    title: "Industrialised rollout and MongoDB decommission",
    body: "Use Jira, Slack and Microsoft Teams to coordinate offloading waves across many teams. Tickets become execution units, chat becomes the control plane for session launches and status, and reviewers approve batches of PRs with clear ownership. Once parity is proven, schedule MongoDB instance decommission with full audit trail.",
    outputs: ["Parallel delivery model", "Decommission tracker", "Team-scale throughput"],
  },
];

const deepwikiCards = [
  {
    title: "Many repos indexed = better offloading planning",
    text: "For enterprise MongoDB offloading, a single repo view is rarely enough. Indexing service repos, shared platform repos, data access libraries and infrastructure repos gives Ask Devin and DeepWiki the context to trace cross-repo coupling before code changes begin.",
  },
  {
    title: "Ask Devin for analysis before execution",
    text: "Use Ask Devin to answer highly technical questions about collection usage, aggregation complexity, driver dependency chains, offloading blockers and task boundaries. Then hand the generated context-rich prompt into a Devin session for implementation.",
  },
  {
    title: "Use DeepWiki as the offloading memory layer",
    text: "DeepWiki makes repo knowledge easier to navigate and standardise. For large offloading programmes, that reduces repeated reverse-engineering and gives every squad a common technical understanding of the MongoDB estate.",
  },
];

const integrations = [
  {
    name: "Jira",
    text: "Turn offloading work packets into tickets that Devin can analyse and execute. Use Jira as the queue for wave planning, ownership and traceability.",
    icon: Blocks,
  },
  {
    name: "Slack",
    text: "Launch sessions directly in channels, coordinate reviewers, and use chat as the collaboration surface for fast unblock and high-volume execution.",
    icon: MessageSquareMore,
  },
  {
    name: "Microsoft Teams",
    text: "Run the same operating model for delivery teams that work primarily in Teams, with threaded session control and status visibility.",
    icon: Layers3,
  },
  {
    name: "MCP ecosystem",
    text: "Bring in SonarQube, databases, observability and other enterprise tools so Devin can work with the same evidence your engineers use to validate offloading quality.",
    icon: Radar,
  },
];

const executionTracks = [
  {
    title: "Application refactor",
    bullets: ["MongoDB driver removal and target DB client integration", "Aggregation pipeline to SQL / target query rewrites", "Dual-read and dual-write adapters for phased cutover", "API compatibility and contract tests"],
  },
  {
    title: "Data movement",
    bullets: ["ETL pipelines from MongoDB to target databases", "Schema transformation and data type mapping", "Parity checks and reconciliation tooling", "Cutover, rollback and decommission scripts"],
  },
  {
    title: "Platform and controls",
    bullets: ["Terraform and environment changes for new database services", "Connection string, secrets and IAM policy updates", "Static analysis and PR quality gates", "Observability, alerts and runbooks for target databases"],
  },
];

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-700">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">{body}</p>
    </div>
  );
}

export default function BarclaysMongoDBOffloadingMicrosite() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(0,174,239,0.12),_transparent_32%),linear-gradient(180deg,#f0faff_0%,#ffffff_58%)]">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00395D] via-[#00AEEF] to-[#00AEEF]" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-8 md:px-10 md:pb-24 md:pt-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <BarclaysLogo className="h-14 w-auto" />
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.34em] text-[#00395D]">Barclays × Devin</div>
                <div className="mt-1 text-sm text-slate-500">MongoDB Offloading Programme</div>
              </div>
            </div>
            <div className="rounded-full border border-cyan-100 bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 shadow-sm backdrop-blur">
              Enterprise-wide database modernisation
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm text-[#00395D] shadow-sm">
                <Sparkles className="h-4 w-4" />
                An enterprise MongoDB offloading factory
              </div>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 md:text-7xl">
                Use Devin to industrialise MongoDB offloading across Barclays.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
                Move beyond one-off rewrites. With indexed repositories, Ask Devin, DeepWiki, playbooks, MCP integrations and parallel Devin sessions, Barclays can turn MongoDB offloading demand into a governed, repeatable delivery engine — migrating workloads to the right target database for each use case.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  className="rounded-full bg-[#00395D] px-6 py-6 text-sm font-medium hover:bg-[#002a45]"
                  onClick={() => document.getElementById('playbook')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View offloading blueprint
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full border-slate-300 px-6 py-6 text-sm font-medium"
                  onClick={() => document.getElementById('target-databases')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore target databases
                </Button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <Card className="rounded-[28px] border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                <CardContent className="p-7">
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                    <ArrowDownToLine className="h-4 w-4 text-cyan-700" />
                    Offloading operating model
                  </div>
                  <div className="mt-6 space-y-4">
                    {[
                      "Discover every MongoDB collection, driver and aggregation pipeline across the estate",
                      "Use Ask Devin to map access patterns and recommend target databases per domain",
                      "Create reusable playbooks for offloading task families and migration waves",
                      "Execute parallel Devin sessions with strong review gates",
                      "Decommission MongoDB instances with full audit trail once parity is proven",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-cyan-700" />
                        <span className="text-sm leading-6 text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <SectionHeading
          eyebrow="Why Devin for this"
          title="A technical offloading programme, not a generic AI story"
          body="For Barclays, MongoDB offloading is rarely just swapping a driver. It means discovering every collection and access pattern across hundreds of repos, choosing the right target database for each workload, redesigning data models, updating infrastructure, validating quality and coordinating many teams in parallel. Devin is most valuable when used as a system for planning, execution and review across that full delivery chain."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-[24px] border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#00395D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="target-databases" className="bg-[#00395D] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Target state technologies"
            title="Where MongoDB workloads should land"
            body="Not every MongoDB collection should go to the same place. The right target database depends on access patterns, consistency requirements, scale profile, operational maturity and team capabilities. Here are the recommended target-state technologies for Barclays MongoDB offloading."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {targetDatabases.map((db) => {
              const Icon = db.icon;
              return (
                <div key={db.name} className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <Icon className="h-5 w-5 text-[#00AEEF]" />
                    </div>
                    <h3 className="text-lg font-semibold">{db.name}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{db.description}</p>
                  <div className="mt-4 rounded-xl bg-white/5 px-4 py-3 text-xs leading-5 text-cyan-200">
                    <span className="font-semibold uppercase tracking-wide">Best fit:</span> {db.fit}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="DeepWiki + Ask Devin"
            title="Why indexed repos change the quality of offloading work"
            body="The real bottleneck in MongoDB offloading is usually discovery. Engineers do not know every place a collection, aggregation pipeline, driver or connection pattern is used. Indexed repositories, DeepWiki and Ask Devin reduce that uncertainty and let teams plan from evidence."
          />
          <div className="grid gap-5">
            {deepwikiCards.map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="text-lg font-semibold">{item.title}</div>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="playbook" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <SectionHeading
          eyebrow="Step-by-step playbook"
          title="A pre-baked process Barclays teams can reuse"
          body="This is the structure to position as the standard Devin-enabled offloading method. The point is to separate planning from execution, and to turn repeated task patterns into reusable assets that every team can run against their MongoDB estate."
        />
        <div className="mt-12 space-y-5">
          {phases.map((item) => (
            <Card key={item.phase} className="rounded-[26px] border-slate-200 shadow-sm">
              <CardContent className="grid gap-6 p-6 md:grid-cols-[88px_1fr_280px] md:items-start md:p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00395D] text-lg font-semibold text-white">
                  {item.phase}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">{item.body}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Outputs</div>
                  <div className="mt-4 space-y-3">
                    {item.outputs.map((output) => (
                      <div key={output} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-700" />
                        <span>{output}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="execution" className="bg-[linear-gradient(180deg,#f0faff_0%,#ffffff_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Execution tracks"
            title="Run the offloading in parallel without losing control"
            body="MongoDB offloading becomes tractable when the programme is decomposed into work that can run concurrently but still converges on shared standards, review gates and rollout controls."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {executionTracks.map((item) => (
              <Card key={item.title} className="rounded-[24px] border-cyan-100 bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <GitBranch className="h-5 w-5 text-[#00395D]" />
                    <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                  </div>
                  <div className="mt-5 space-y-3">
                    {item.bullets.map((bullet) => (
                      <div key={bullet} className="flex gap-3 text-sm leading-7 text-slate-600">
                        <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-cyan-700" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="quality" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <SectionHeading
          eyebrow="Quality, controls and enterprise tooling"
          title="Use Devin to improve the offloading while it is happening"
          body="A strong story for Barclays is not just faster code conversion. It is better governance during change: better PR review hygiene, better static analysis coverage, better infrastructure consistency and better operational evidence for rollout decisions."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card className="rounded-[24px] border-slate-200 shadow-sm">
            <CardContent className="p-6 md:p-7">
              <div className="flex items-center gap-3">
                <FileCode2 className="h-5 w-5 text-[#00395D]" />
                <h3 className="text-xl font-semibold text-slate-950">What Devin can execute</h3>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                {advantages.map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-cyan-700" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[24px] border-slate-200 shadow-sm">
            <CardContent className="p-6 md:p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#00395D]" />
                <h3 className="text-xl font-semibold text-slate-950">Review model for regulated delivery</h3>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
                <p>
                  Position PR review as a first-class part of the offloading factory. Devin can prepare the change, attach checklist evidence, and surface likely review hotspots; Barclays engineers should approve the architectural decisions, validate data correctness assumptions and enforce rollout discipline.
                </p>
                <p>
                  This matters even more for MongoDB offloading programmes, where edge cases often sit in aggregation pipeline logic, change stream consumers, embedded document traversals, eventual consistency assumptions, null semantics and performance-sensitive read paths.
                </p>
                <div className="rounded-2xl bg-slate-50 p-4 text-slate-700">
                  Recommended controls: offloading checklists, replay tests, parity assertions, rollback verification, target DB index review, static analysis, secret and Terraform review, and mandatory PR approval ownership.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="integrations" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Integrations for scale"
            title="Use Jira, Slack, Teams and MCP as the control plane"
            body="Large offloading programmes fail when coordination overhead outweighs engineering output. Devin's integration model lets Barclays keep work in the systems teams already use, while increasing parallel throughput across dozens of workstreams."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {integrations.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.name} className="rounded-[24px] border-white bg-white shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#00395D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,#00395D_0%,#0f172a_60%,#00AEEF_180%)] p-8 text-white shadow-[0_24px_80px_rgba(15,23,42,0.18)] md:p-12">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Positioning statement</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Devin gives Barclays a governed way to offload MongoDB at enterprise scale.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-200 md:text-lg">
              The strongest message is simple: Devin is not just writing code. It is helping Barclays discover the full MongoDB estate, select the right target databases, design migration waves, industrialise execution across many repos and teams, and improve the quality of change through stronger review, tooling integration and repeatable playbooks — ultimately decommissioning MongoDB where it no longer serves the enterprise.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                className="rounded-full bg-white px-6 py-6 text-sm font-medium text-slate-950 hover:bg-slate-100"
                onClick={() => document.getElementById('playbook')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Launch the Barclays offloading blueprint
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-white/30 bg-white/5 px-6 py-6 text-sm font-medium text-white hover:bg-white/10"
                onClick={() => document.getElementById('target-databases')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore target databases
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
