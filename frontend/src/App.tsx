import React, { useState, useEffect } from "react";
import {
  Activity,
  LayoutDashboard,
  Layers,
  Shield,
  GitBranch,
  CheckCheck,
  BarChart3,
  Settings,
  Building2,
  Bell,
  Search,
  ChevronRight,
  ArrowRight,
  Plus,
  ArrowUpRight,
  ExternalLink,
  Menu,
  RotateCcw,
  Check,
  Command,
  Globe,
  ChevronDown,
  Download,
} from "lucide-react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import {
  projects as seeds,
  incidents,
  stages,
  initialFlow,
  transition,
  filterIncidents,
  type Action,
  type Project,
} from "./model";
import { Badge, Panel, Metric, Modal, Empty, Chart } from "./components";
import "./style.css";
const nav = [
  ["dashboard", "Overview", LayoutDashboard],
  ["projects", "Projects", Layers],
  ["incidents", "Incidents", Activity],
  ["healing", "Healing workspace", GitBranch],
  ["approvals", "Approvals", CheckCheck],
  ["vulnerabilities", "Vulnerabilities", Shield],
  ["reports", "Reports", BarChart3],
  ["settings", "Project settings", Settings],
  ["account", "Workspace", Building2],
] as const;
export default function App() {
  const [page, setPage] = useState(
    window.location.hash.slice(1) || "dashboard",
  );
  const [mobile, setMobile] = useState(false);
  const [flow, setFlow] = useState(initialFlow);
  const [items, setItems] = useState<Project[]>(seeds);
  const [env, setEnv] = useState("All environments");
  const [query, setQuery] = useState("");
  const [severity, setSeverity] = useState("All severities");
  const [selected, setSelected] = useState(incidents[0]);
  const [tab, setTab] = useState("Overview");
  const [modal, setModal] = useState("");
  const [action, setAction] = useState<Action>("approve");
  const [toast, setToast] = useState("");
  const [onboard, setOnboard] = useState(0);
  const [name, setName] = useState("");
  const [repo, setRepo] = useState("");
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [notification, setNotification] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [view, setView] = useState("Ready");
  const [reason, setReason] = useState("");
  const [scope, setScope] = useState("Atlas API");
  const [paused, setPaused] = useState(false);
  const [workspaceName, setWorkspaceName] = useState("Acme Engineering");
  const [savedNames, setSavedNames] = useState<Record<string, string>>({});
  const [timezone, setTimezone] = useState("Asia/Riyadh · UTC+03");
  const [mode, setMode] = useState("Supervised repair");
  const [invites, setInvites] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const go = (p: string) => {
    window.location.hash = p;
    setPage(p);
    setMobile(false);
    setTab("Overview");
  };
  useEffect(() => {
    const h = () => setPage(window.location.hash.slice(1) || "dashboard");
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  useEffect(() => {
    document.title = `${page === "home" ? "Intelligence that heals software" : nav.find((n) => n[0] === page)?.[1] || ({ signin: "Sign in", privacy: "Privacy", terms: "Terms", support: "Support", project: "Project detail", incident: "Incident detail", onboarding: "Project onboarding" } as Record<string, string>)[page] || "CORAL"} · CORAL`;
  }, [page]);
  useEffect(() => {
    if (toast) {
      const t = window.setTimeout(() => setToast(""), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);
  const notify = (s: string) => setToast(s);
  const openIncident = (id: string) => {
    setSelected(incidents.find((i) => i.id === id) || incidents[0]);
    go("incident");
  };
  const confirm = (a: Action) => {
    setAction(a);
    setReason("");
    setModal("decision");
  };
  const run = (a: Action) => {
    if (
      (paused || mode === "Monitor only") &&
      ["approve", "generate", "validate", "deploy"].includes(a)
    ) {
      notify(
        "Healing is paused or monitor-only. Resume supervised repair in Project settings → Policies.",
      );
      return;
    }
    setFlow((f) => {
      const next = transition(f, a);
      return next === f
        ? f
        : {
            ...next,
            log: [
              ...next.log.slice(0, -1),
              next.log.at(-1) +
                (reason &&
                ["approve", "reject", "changes", "deploy", "recover"].includes(
                  a,
                )
                  ? " · Engineer: " + reason
                  : ""),
            ],
          };
    });
    notify("Simulation updated. No external action was performed.");
  };
  const reset = () => {
    setFlow(initialFlow);
    setItems(seeds);
    setConnected({});
    setPaused(false);
    setMode("Supervised repair");
    setNotification(true);
    setModal("");
    setView("Ready");
    setReason("");
    setInvites([]);
    setEnv("All environments");
    setQuery("");
    setSeverity("All severities");
    notify("Demo reset to its starting scenario.");
  };
  const visible = items.filter(
    (p) => env === "All environments" || p.env === env,
  );
  const publicPage = ["home", "signin", "privacy", "terms", "support"].includes(
    page,
  );
  const incidentTable = (small = false) => (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Incident</th>
            <th>Severity</th>
            <th>Project</th>
            <th>Status</th>
            {!small && <th>Detected</th>}
            <th>
              <span className="sr">Open</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {filterIncidents(query, severity)
            .filter(
              (i) =>
                !small ||
                (i.id === "INC-1042" ? flow.status : i.status) !== "Resolved",
            )
            .filter(
              (i) =>
                env === "All environments" ||
                items.find((p) => p.name === i.project)?.env === env,
            )
            .map((i) => (
              <tr key={i.id}>
                <td>
                  <button
                    className="text-button incident-link"
                    onClick={() => openIncident(i.id)}
                  >
                    <small>{i.id}</small>
                    {i.title}
                  </button>
                </td>
                <td>
                  <Badge>{i.severity}</Badge>
                </td>
                <td>{i.project}</td>
                <td>
                  <Badge>{i.id === "INC-1042" ? flow.status : i.status}</Badge>
                </td>
                {!small && <td>{i.time}</td>}
                <td>
                  <button
                    className="icon-button"
                    aria-label={`Open ${i.id}`}
                    onClick={() => openIncident(i.id)}
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {filterIncidents(query, severity).length === 0 && <Empty />}
    </div>
  );
  const controls = (
    <div className="toolbar">
      <label className="search">
        <Search size={16} />
        <input
          aria-label="Search incidents"
          placeholder="Search incidents…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <select
        aria-label="Severity"
        value={severity}
        onChange={(e) => setSeverity(e.target.value)}
      >
        {["All severities", "Critical", "High", "Medium"].map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </div>
  );
  const workflow = (
    <div className="workflow">
      {stages.map((s, i) => (
        <div
          key={s}
          className={`${i === 7 && flow.stage === 8 ? "failed" : i < flow.stage ? "done" : ""} ${i === flow.stage ? "current" : ""}`}
        >
          <span>
            {i === 7 && flow.stage === 8 ? (
              "!"
            ) : i < flow.stage ? (
              <Check size={13} />
            ) : (
              i + 1
            )}
          </span>
          <div>
            {s}
            <small>
              {i === 8 && flow.stage < 8
                ? "If required"
                : i === 7 && flow.stage === 8
                  ? "Failed"
                  : i < flow.stage
                    ? "Complete"
                    : i === flow.stage
                      ? flow.status
                      : "Pending"}
            </small>
          </div>
        </div>
      ))}
    </div>
  );
  const approval = (
    <Panel
      title={flow.stage === 5 ? "Release approval" : "Repair plan approval"}
      aside={<Badge>{flow.status}</Badge>}
    >
      <div className="pad">
        <p className="eyebrow">ENGINEER REVIEW REQUIRED</p>
        <h3>
          {flow.stage === 5
            ? "Authorize the tested candidate"
            : "Review the proposed repair"}
        </h3>
        <p>
          Update the request-parser dependency within the existing compatibility
          range. Preserve request behavior and verify malformed-input regression
          cases.
        </p>
        <div className="facts">
          <div>
            <small>Change risk</small>
            <Badge>Medium</Badge>
          </div>
          <div>
            <small>Environment</small>
            <b>Production · Atlas API</b>
          </div>
          <div>
            <small>Scope</small>
            <b>pom.xml · 1 dependency</b>
          </div>
          <div>
            <small>Recovery</small>
            <b>Eligible retained artifact + mitigation</b>
          </div>
        </div>
        <div className="notice">
          {flow.stage === 2
            ? "Plan approval authorizes generation only. Test results are not available yet."
            : flow.stage === 5
              ? "Release approval binds candidate CND-028, artifact sha256:7a19…4e2b and this environment."
              : "This approval gate is not currently actionable. Reset the demo to restart."}
        </div>
        <div className="actions">
          <button
            disabled={
              ![2, 5].includes(flow.stage) ||
              ["Rejected", "Changes requested"].includes(flow.status)
            }
            className="primary"
            onClick={() => confirm("approve")}
          >
            Approve {flow.stage === 5 ? "release" : "plan"}
          </button>
          <button
            disabled={
              ![2, 5].includes(flow.stage) ||
              ["Rejected", "Changes requested"].includes(flow.status)
            }
            onClick={() => confirm("changes")}
          >
            Request changes
          </button>
          <button
            className="danger"
            disabled={
              ![2, 5].includes(flow.stage) ||
              ["Rejected", "Changes requested"].includes(flow.status)
            }
            onClick={() => confirm("reject")}
          >
            Reject
          </button>
        </div>
      </div>
    </Panel>
  );
  const patch = (
    <Panel
      title="Candidate CND-028 · pom.xml"
      aside={
        <span className="mono">
          <span className="green-text">+1</span> /{" "}
          <span className="red-text">−1</span>
        </span>
      }
    >
      <div className="pad">
        <p>
          Dependency-only repair · immutable demo candidate · baseline{" "}
          <code>8f2a91c</code>
        </p>
        {flow.stage < 4 ? (
          <Empty
            title="Candidate not generated"
            body="Approve the plan, then generate the simulated candidate in the healing workspace."
          />
        ) : (
          <>
            <div className="diff-grid">
              <div>
                <h4>Original</h4>
                <pre className="removed">
                  {
                    " 42  <dependency>\n 43    <groupId>com.example</groupId>\n 44    <artifactId>request-parser</artifactId>\n-45    <version>2.4.0</version>\n 46  </dependency>"
                  }
                </pre>
              </div>
              <div>
                <h4>Candidate</h4>
                <pre className="added">
                  {
                    " 42  <dependency>\n 43    <groupId>com.example</groupId>\n 44    <artifactId>request-parser</artifactId>\n+45    <version>2.4.1</version>\n 46  </dependency>"
                  }
                </pre>
              </div>
            </div>
            <p className="muted">
              Fictional package and advisory used for demonstration. No claim
              about a real dependency or fix.
            </p>
          </>
        )}
      </div>
    </Panel>
  );
  const validation = (
    <Panel
      title="Validation evidence"
      aside={<Badge>{flow.stage >= 5 ? "Passed" : "Pending"}</Badge>}
    >
      <div className="check-list">
        {[
          "Maven compilation & packaging",
          "Unit tests · 128 cases",
          "Integration tests · 24 cases",
          "Original-issue regression · 6 cases",
          "Dependency & static security checks",
          "Secret scan",
          "Performance comparison",
        ].map((s, i) => (
          <div key={s}>
            <span className="check-icon">
              <CheckCheck size={18} />
            </span>
            <div>
              <b>{s}</b>
              <small>
                {flow.stage >= 5
                  ? `Fixture run VAL-028-${i + 1} · isolated Java 21 worker`
                  : "Awaiting candidate validation"}
              </small>
            </div>
            <Badge>{flow.stage >= 5 ? "Passed" : "Pending"}</Badge>
          </div>
        ))}
      </div>
      <div className="notice">
        All results are simulated. Unavailable, skipped, or inconclusive
        mandatory checks would block release.
      </div>
    </Panel>
  );
  const download = () => {
    const b = new Blob(
      [
        "incident,project,severity,status\n" +
          incidents
            .map((i) =>
              [
                i.id,
                i.project,
                i.severity,
                i.id === "INC-1042" ? flow.status : i.status,
              ].join(","),
            )
            .join("\n"),
      ],
      { type: "text/csv" },
    );
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u;
    a.download = "coral-demo-report.csv";
    a.click();
    URL.revokeObjectURL(u);
    notify("Demo report downloaded.");
  };
  let content;
  if (page === "dashboard")
    content = (
      <>
        <div className="heading">
          <div>
            <p className="eyebrow">WORKSPACE OVERVIEW</p>
            <h1>Software health, in focus.</h1>
            <p>
              Understand what needs attention. Stay in control of every repair.
            </p>
          </div>
          <button onClick={() => go("reports")}>
            <BarChart3 size={16} /> View reports
          </button>
        </div>
        <div className="metrics">
          <Metric
            label="Monitored services"
            value={String(visible.length).padStart(2, "0")}
            note="Java / Spring Boot · demo inventory"
          />
          <Metric
            label="Service availability"
            value="99.98%"
            note="Sample last 24 hours · not an SLO claim"
          />
          <Metric
            label="Active incidents"
            value={String(
              incidents.filter(
                (i) =>
                  (env === "All environments" ||
                    items.find((p) => p.name === i.project)?.env === env) &&
                  (i.id === "INC-1042"
                    ? flow.status !== "Resolved"
                    : i.status !== "Resolved"),
              ).length,
            ).padStart(2, "0")}
            note="1 critical finding needs your review"
          />
          <Metric
            label="Pending approvals"
            value={
              [2, 5].includes(flow.stage) &&
              !["Rejected", "Changes requested"].includes(flow.status)
                ? "01"
                : "00"
            }
            note="Engineer authority stays in your hands"
          />
        </div>
        <div className="attention">
          <div className="attention-icon">
            <Shield size={24} />
          </div>
          <div>
            <b>One decision. A safer release.</b>
            <p>
              Atlas API has a proposed dependency repair ready for your review.
            </p>
          </div>
          <button className="primary" onClick={() => go("approvals")}>
            Review repair <ArrowRight size={16} />
          </button>
        </div>
        <div className="dashboard-grid">
          <Panel
            title="Application performance"
            aside={<Badge>Sample telemetry</Badge>}
          >
            <Chart />
          </Panel>
          <Panel
            title="Service health"
            aside={<span className="muted">{visible.length} services</span>}
          >
            <div className="service-list">
              {visible.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setScope(p.name);
                    go("project");
                  }}
                >
                  <span
                    className={
                      "service-dot " +
                      (p.health === "Healthy" ? "good" : "warn")
                    }
                  />
                  <div>
                    <b>{p.name}</b>
                    <small>
                      {p.env} · {p.latency} ms
                    </small>
                  </div>
                  <ChevronRight size={15} />
                </button>
              ))}
            </div>
            <div className="panel-foot">
              <Shield size={14} /> Monitoring connected · simulated
            </div>
          </Panel>
        </div>
        <Panel
          title="Incidents requiring attention"
          aside={
            <button className="text-button" onClick={() => go("incidents")}>
              All incidents <ArrowRight size={14} />
            </button>
          }
        >
          {incidentTable(true)}
        </Panel>
        <div className="dashboard-grid">
          <Panel
            title="Healing activity"
            aside={<Badge>Supervised mode</Badge>}
          >
            <div className="pad">
              <div className="row">
                <div>
                  <small className="mono">INC-1042 / ATLAS API</small>
                  <h3>Request parser dependency repair</h3>
                </div>
                <GitBranch className="teal-text" />
              </div>
              <div className="mini-progress">
                {stages.slice(0, 8).map((s, i) => (
                  <span
                    key={s}
                    title={s}
                    className={i <= flow.stage ? "lit" : ""}
                  />
                ))}
              </div>
              <div className="row">
                <span className="muted">{flow.status}</span>
                <button className="text-button" onClick={() => go("healing")}>
                  Open workspace <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </Panel>
          <Panel title="Recent events">
            <div className="events">
              {flow.log.slice(-2).map((l) => (
                <p key={l}>
                  <span className="event-dot" />
                  {l}
                </p>
              ))}
              <p>
                <span className="event-dot" />
                09:40 · OSV fixture synchronized successfully
              </p>
            </div>
          </Panel>
        </div>
      </>
    );
  else if (page === "projects")
    content = (
      <>
        <Heading
          eyebrow="CONNECTED SOFTWARE"
          title="Projects"
          text="One place for every service, environment, and repair."
          action={
            <button
              className="primary"
              onClick={() => {
                setName("");
                setRepo("");
                setOnboard(0);
                go("onboarding");
              }}
            >
              <Plus size={16} /> New project
            </button>
          }
        />
        <div className="project-grid">
          {visible.map((p) => (
            <Panel key={p.id}>
              <div className="pad">
                <div className="row">
                  <div className="project-symbol">
                    <Layers />
                  </div>
                  <Badge>{p.health}</Badge>
                </div>
                <h2>{p.name}</h2>
                <p className="mono">{p.repo}</p>
                <p>{p.stack}</p>
                <div className="facts">
                  <div>
                    <small>Environment</small>
                    <b>{p.env}</b>
                  </div>
                  <div>
                    <small>Mode</small>
                    <b>Monitor only / demo</b>
                  </div>
                </div>
                <button
                  className="wide"
                  onClick={() => {
                    setScope(p.name);
                    go("project");
                  }}
                >
                  Open project <ArrowRight size={16} />
                </button>
              </div>
            </Panel>
          ))}
        </div>
      </>
    );
  else if (page === "project")
    content = (
      <>
        <Heading
          eyebrow="PROJECT / SERVICE DETAIL"
          title={scope}
          text={items.find((p) => p.name === scope)?.repo || "Demo repository"}
          action={
            <button onClick={() => go("settings")}>Project settings</button>
          }
        />
        <div className="metrics">
          <Metric
            label="Health"
            value={scope === "Atlas API" ? "Attention" : "Healthy"}
            note="Simulated observation"
          />
          <Metric
            label="Environment"
            value={items.find((p) => p.name === scope)?.env || "Staging"}
            note="Independent environment policy"
          />
          <Metric label="Stack" value="Java 21" note="Spring Boot / Maven" />
        </div>
        <Panel title="Observed performance">
          <Chart />
        </Panel>
        <Panel title="Related incidents">
          <div className="check-list">
            {incidents
              .filter((i) => i.project === scope)
              .map((i) => (
                <button key={i.id} onClick={() => openIncident(i.id)}>
                  {i.id} · {i.title}
                  <ChevronRight size={18} />
                </button>
              ))}
          </div>
        </Panel>
      </>
    );
  else if (page === "incidents")
    content = (
      <>
        <Heading
          eyebrow="DETECT & INVESTIGATE"
          title="Incidents"
          text="Evidence first. Every signal, decision, and outcome in context."
        />
        {controls}
        <Panel>{incidentTable()}</Panel>
      </>
    );
  else if (page === "incident")
    content = (
      <>
        <button className="text-button" onClick={() => go("incidents")}>
          ← All incidents
        </button>
        <Heading
          eyebrow={`${selected.id} / ${selected.project}`}
          title={selected.title}
          text={selected.detail}
          action={<Badge>{selected.severity}</Badge>}
        />
        <Tabs
          values={["Overview", "Evidence", "Investigation"]}
          value={tab}
          change={setTab}
        />
        {tab === "Overview" ? (
          <div className="dashboard-grid">
            <Panel title="Incident context">
              <div className="pad">
                <div className="facts">
                  <div>
                    <small>Severity</small>
                    <Badge>{selected.severity}</Badge>
                  </div>
                  <div>
                    <small>Change risk</small>
                    <Badge>
                      {selected.id === "INC-1042" ? "Medium" : "Unknown"}
                    </Badge>
                  </div>
                  <div>
                    <small>Detected</small>
                    <b>{selected.time} · UTC+03</b>
                  </div>
                  <div>
                    <small>Status</small>
                    <Badge>
                      {selected.id === "INC-1042"
                        ? flow.status
                        : selected.status}
                    </Badge>
                  </div>
                </div>
                <p>{selected.detail}</p>
                {selected.id === "INC-1042" && (
                  <button className="primary" onClick={() => go("healing")}>
                    Open healing workspace <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </Panel>
            <Panel title="Investigation note">
              <div className="pad">
                <Badge>AI recommendation · simulated</Badge>
                <h3>Evidence-backed, engineer-controlled.</h3>
                <p>
                  {selected.id === "INC-1042"
                    ? "The fixture SBOM identifies request-parser 2.4.0. A narrow dependency update is proposed. Runtime exploitability is not established."
                    : "Compare baseline observations and trace samples before proposing a repair. Insufficient evidence prevents automatic application."}
                </p>
              </div>
            </Panel>
          </div>
        ) : (
          <Panel
            title={
              tab === "Evidence" ? "Technical evidence" : "Root-cause analysis"
            }
          >
            <div className="pad">
              <Badge>Fixture evidence</Badge>
              <pre>
                {tab === "Evidence"
                  ? `${selected.id}\nservice: ${selected.project}\nsource revision: 8f2a91c\nobserved: 2026-11-04T09:42:00+03:00\n${selected.id === "INC-1042" ? "component: com.example:request-parser:2.4.0\nsource: DEMO-2026-0042\naffected range: >=2.4.0 <2.4.1\nexposure: present in simulated deployed inventory" : "signal: configured threshold exceeded\nnext step: compare baseline and trace samples"}`
                  : "Hypothesis: dependency behavior may allow malformed input to consume excess resources.\nConfidence: moderate (illustrative, not measured).\nUncertainty: reachability and production exposure need real verification.\nProposed checks: build, regression, dependency scan, performance comparison."}
              </pre>
            </div>
          </Panel>
        )}
      </>
    );
  else if (["healing", "approvals"].includes(page))
    content = (
      <>
        <Heading
          eyebrow="SUPERVISED REMEDIATION / INC-1042"
          title={
            page === "approvals"
              ? "Your review makes the difference."
              : "From signal to verified recovery."
          }
          text="Atlas API · Production · three-attempt budget · no external execution"
          action={
            <button onClick={reset}>
              <RotateCcw size={15} /> Reset demo
            </button>
          }
        />
        {page === "healing" && workflow}
        {page === "approvals" ? (
          approval
        ) : (
          <>
            <Tabs
              values={["Overview", "Patch review", "Validation", "History"]}
              value={tab}
              change={setTab}
            />
            {tab === "Patch review" ? (
              patch
            ) : tab === "Validation" ? (
              validation
            ) : tab === "History" ? (
              <Panel title="Decision & execution history">
                <div className="events">
                  {flow.log.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </Panel>
            ) : (
              <div className="healing-grid">
                {[2, 5].includes(flow.stage) ? (
                  approval
                ) : (
                  <Panel
                    title="Execution checkpoint"
                    aside={<Badge>{flow.status}</Badge>}
                  >
                    <div className="pad">
                      <h3>{stages[flow.stage]}</h3>
                      <p>
                        Advance this local scenario to illustrate the next
                        controlled step. No code is generated, tests executed,
                        or production traffic changed.
                      </p>
                      <div className="actions">
                        {flow.stage === 3 && (
                          <button
                            className="primary"
                            onClick={() => run("generate")}
                          >
                            Generate demo candidate
                          </button>
                        )}
                        {flow.stage === 4 && (
                          <button
                            className="primary"
                            onClick={() => run("validate")}
                          >
                            Run simulated validation
                          </button>
                        )}
                        {flow.stage === 6 && (
                          <button
                            className="primary"
                            onClick={() => confirm("deploy")}
                          >
                            Simulate deployment
                          </button>
                        )}
                        {flow.stage === 7 && flow.status !== "Resolved" && (
                          <>
                            <button
                              className="primary"
                              onClick={() => run("verify")}
                            >
                              Verify healthy outcome
                            </button>
                            <button onClick={() => run("fail")}>
                              Simulate failed health check
                            </button>
                          </>
                        )}
                        {flow.stage === 8 &&
                          flow.status !==
                            "Recovered; incident remains open" && (
                            <button
                              className="primary"
                              onClick={() => confirm("recover")}
                            >
                              Simulate eligible recovery
                            </button>
                          )}
                        {[
                          "Resolved",
                          "Recovered; incident remains open",
                        ].includes(flow.status) && (
                          <button onClick={reset}>Restart demonstration</button>
                        )}
                      </div>
                    </div>
                  </Panel>
                )}
                <Panel title="Repair boundaries">
                  <div className="pad">
                    <div className="key-value">
                      <span>Candidate</span>
                      <code>
                        {flow.stage >= 4 ? "CND-028" : "Not generated"}
                      </code>
                    </div>
                    <div className="key-value">
                      <span>Generation attempts</span>
                      <b>{flow.stage >= 4 ? "1 / 3" : "0 / 3"}</b>
                    </div>
                    <div className="key-value">
                      <span>Risk ceiling</span>
                      <Badge>Medium</Badge>
                    </div>
                    <div className="key-value">
                      <span>Mandatory checks</span>
                      <b>7 categories</b>
                    </div>
                    <div className="key-value">
                      <span>Approval policy</span>
                      <b>Plan + release</b>
                    </div>
                    <p className="muted">
                      Approval is never inferred from urgency or AI confidence.
                    </p>
                  </div>
                </Panel>
              </div>
            )}
          </>
        )}
      </>
    );
  else if (page === "vulnerabilities")
    content = (
      <>
        <Heading
          eyebrow="CONTINUOUS INTELLIGENCE"
          title="Know what affects your software."
          text="Inventory, source freshness, and applicability — with uncertainty intact."
          action={
            <button
              onClick={() => {
                setView("Loading");
                window.setTimeout(() => {
                  setView("Ready");
                  notify(
                    "Fixture scan completed. No advisory service was contacted.",
                  );
                }, 700);
              }}
            >
              Scan demo inventory
            </button>
          }
        />
        <div className="metrics">
          <Metric
            label="Known findings"
            value="01"
            note="1 confirmed affected fixture dependency"
          />
          <Metric
            label="Inventory coverage"
            value="94%"
            note="6 components lack resolved versions"
          />
          <Metric label="Sources" value="02" note="OSV + NVD fixture records" />
        </div>
        <Panel title="Source freshness">
          <div className="source-grid">
            {["OSV", "NVD", "GitHub Advisory", "CISA KEV", "FIRST EPSS"].map(
              (s, i) => (
                <div key={s}>
                  <b>{s}</b>
                  <Badge>{i < 2 ? "Current" : "Not integrated"}</Badge>
                  <small>
                    {i < 2
                      ? "Fixture sync · 09:40 UTC+03"
                      : "Future capability"}
                  </small>
                </div>
              ),
            )}
          </div>
        </Panel>
        <Panel title="Findings">
          <div className="pad">
            <div className="row">
              <div>
                <Badge>Critical</Badge>
                <h3>DEMO-2026-0042 · Request parser</h3>
                <p>com.example:request-parser@2.4.0 · Atlas API · Production</p>
              </div>
              <button onClick={() => openIncident("INC-1042")}>
                Investigate <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="notice">
              Confirmed affected in fixture inventory. Reachability unknown. No
              known match is not proof of security. Advisory and package are
              fictional.
            </div>
          </div>
        </Panel>
      </>
    );
  else if (page === "reports")
    content = (
      <>
        <Heading
          eyebrow="OPERATIONS & OUTCOMES"
          title="Every outcome has a story."
          text="Trace decisions, validation, and recovery across your workspace."
          action={
            <button onClick={download}>
              <Download size={16} /> Export CSV
            </button>
          }
        />
        <div className="metrics">
          <Metric
            label="Sample incidents"
            value="03"
            note="Fixed demonstration dataset"
          />
          <Metric
            label="Verified resolutions"
            value={flow.status === "Resolved" ? "02" : "01"}
            note="Resolution requires live acceptance"
          />
          <Metric
            label="Approval wait"
            value="4m 12s"
            note="Illustrative median · n=3"
          />
          <Metric
            label="Model usage"
            value="$0.00"
            note="No model calls in this demo"
          />
        </div>
        <Panel title="Response-time trend">
          <Chart />
        </Panel>
        <Panel title="Incident outcomes">{incidentTable()}</Panel>
      </>
    );
  else if (page === "settings" || page === "account")
    content = (
      <>
        <Heading
          eyebrow="CONFIGURATION"
          title={
            page === "settings" ? "Project settings" : "Workspace settings"
          }
          text="Clear controls. Explicit authority. Safe defaults."
        />
        <Tabs
          values={
            page === "settings"
              ? ["Overview", "Integrations", "Policies"]
              : ["Overview", "Members", "Usage"]
          }
          value={tab}
          change={setTab}
        />
        <Panel title={tab === "Overview" ? "General settings" : tab}>
          <div className="pad">
            {tab === "Integrations" ? (
              <div className="check-list">
                {["GitHub", "Telemetry", "Deployment", "Email"].map((s) => (
                  <div key={s}>
                    <div>
                      <b>{s}</b>
                      <small>Local demonstration connection only</small>
                    </div>
                    <Badge>
                      {connected[s] ? "Connected · demo" : "Disconnected"}
                    </Badge>
                    <button
                      onClick={() => {
                        setConnected({ ...connected, [s]: !connected[s] });
                        notify("Demo connection state updated.");
                      }}
                    >
                      {connected[s] ? "Disconnect" : "Connect demo"}
                    </button>
                  </div>
                ))}
              </div>
            ) : tab === "Policies" ? (
              <>
                <div className="notice">
                  Mandatory approval and validation controls cannot be disabled.
                </div>
                <label>
                  Operating mode
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                  >
                    <option>Monitor only</option>
                    <option>Supervised repair</option>
                    <option disabled>Automatic low-risk · future</option>
                  </select>
                </label>
                <div className="key-value">
                  <span>Healing activity</span>
                  <button
                    onClick={() => {
                      setPaused(!paused);
                      notify(
                        "Local healing preference saved. Monitoring remains visible.",
                      );
                    }}
                  >
                    {paused ? "Resume healing" : "Pause healing"}
                  </button>
                </div>
                <p>
                  Plan + release approval required. Maximum 3 generation
                  attempts; 2 additional retries. These are display policies;
                  enforcement belongs to the future backend.
                </p>
              </>
            ) : tab === "Members" ? (
              <>
                <div className="check-list">
                  <div>
                    <div>
                      <b>Alex Morgan</b>
                      <small>Demo engineer · explicit approver</small>
                    </div>
                    <Badge>Owner</Badge>
                  </div>
                  <div>
                    <div>
                      <b>Sam Rivera</b>
                      <small>Demo viewer · no approval authority</small>
                    </div>
                    <Badge>Viewer</Badge>
                  </div>
                </div>
                {invites.map((mail) => (
                  <p key={mail}>{mail} · Demo invitation pending</p>
                ))}
                <button onClick={() => setModal("invite")}>
                  <Plus size={16} /> Invite member
                </button>
              </>
            ) : tab === "Usage" ? (
              <>
                <h3>Team plan · illustrative</h3>
                <p>
                  3 projects · 0 real AI calls · no subscription or payment
                  connected.
                </p>
                <progress value={3} max={10} />
                <p>
                  3 of 10 demo project slots. Commercial limits remain
                  undecided.
                </p>
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  notify("Preferences saved for this session.");
                }}
              >
                <label>
                  {page === "account" ? "Workspace name" : "Project name"}
                  <input
                    required
                    value={
                      page === "account"
                        ? workspaceName
                        : savedNames[scope] || scope
                    }
                    onChange={(e) =>
                      page === "account"
                        ? setWorkspaceName(e.target.value)
                        : setSavedNames({
                            ...savedNames,
                            [scope]: e.target.value,
                          })
                    }
                  />
                </label>
                <label>
                  Display timezone
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    <option>Asia/Riyadh · UTC+03</option>
                    <option>UTC</option>
                  </select>
                </label>
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={notificationsEnabled}
                    onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  />{" "}
                  In-app incident notifications
                </label>
                <button className="primary">Save preferences</button>
              </form>
            )}
          </div>
        </Panel>
      </>
    );
  else if (page === "onboarding")
    content = (
      <>
        <Heading
          eyebrow="GUIDED SETUP"
          title="Bring your next service into focus."
          text="A three-step demo. No repository or credentials are transmitted."
        />
        <div className="setup-steps">
          {["Project details", "Connection", "Readiness"].map((s, i) => (
            <span key={s} className={i === onboard ? "active" : ""}>
              {i + 1}. {s}
            </span>
          ))}
        </div>
        <Panel
          title={
            [
              "Tell us about your project",
              "Connect the demo repository",
              "Review readiness",
            ][onboard]
          }
        >
          <form
            className="pad"
            onSubmit={(e) => {
              e.preventDefault();
              if (onboard < 2) setOnboard(onboard + 1);
              else {
                setItems([
                  ...items,
                  {
                    id: "demo-" + items.length,
                    name,
                    repo,
                    env: "Staging",
                    health: "Healthy",
                    latency: 64,
                    stack: "Java 21 · Spring Boot",
                  },
                ]);
                go("projects");
                notify("Demo project created. No repository access granted.");
              }
            }}
          >
            {onboard === 0 ? (
              <>
                <label>
                  Project name
                  <input
                    required
                    maxLength={60}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Inventory service"
                  />
                </label>
                <label>
                  Repository identifier
                  <input
                    required
                    pattern="[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+"
                    title="Use owner/repository format"
                    value={repo}
                    onChange={(e) => setRepo(e.target.value)}
                    placeholder="acme/inventory"
                  />
                </label>
              </>
            ) : onboard === 1 ? (
              <>
                <Badge>Java 21 / Maven · demo selection</Badge>
                <p>
                  The real product will request selected-repository GitHub App
                  access here. This demonstration needs no sign-in or token.
                </p>
                <label className="checkbox">
                  <input type="checkbox" required /> Use simulated connection
                  for this presentation
                </label>
              </>
            ) : (
              <>
                <div className="check-list">
                  {[
                    "Repository metadata · demo ready",
                    "Monitoring · demo ready",
                    "Repair · requires real tests and approval",
                    "Deployment · not authorized",
                  ].map((s) => (
                    <p key={s}>{s}</p>
                  ))}
                </div>
                <div className="notice">
                  Initial mode: monitor only. Production readiness is not
                  established.
                </div>
              </>
            )}
            <div className="actions">
              {onboard > 0 && (
                <button type="button" onClick={() => setOnboard(onboard - 1)}>
                  Back
                </button>
              )}
              <button className="primary">
                {onboard === 2 ? "Create demo project" : "Continue"}{" "}
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </Panel>
      </>
    );
  else if (page === "home")
    content = (
      <>
        <div className="hero">
          <p className="eyebrow">SOFTWARE INTELLIGENCE. ENGINEER CONTROL.</p>
          <h1>
            Intelligence that
            <br />
            <em>heals software.</em>
          </h1>
          <p>
            From the first signal to a verified recovery.
            <br />
            See the evidence. Review the repair. Stay in control.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => go("dashboard")}>
              Explore the interactive demo <ArrowRight size={18} />
            </button>
            <button onClick={() => go("signin")}>Continue with Google</button>
          </div>
          <small>Presentation preview · simulated data and workflows</small>
          <div className="hero-console">
            <div className="row">
              <span className="mono">CORAL / ATLAS API</span>
              <Badge>Engineer review</Badge>
            </div>
            <h3>A dependency finding. A clear path forward.</h3>
            <div className="mini-progress">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className={i < 3 ? "lit" : ""} />
              ))}
            </div>
            <div className="row">
              <span>Detected → Investigated → Plan approval</span>
              <Shield className="teal-text" />
            </div>
          </div>
        </div>
        <div className="project-grid">
          {[
            [
              "Observe",
              "Continuous context",
              "Connect health signals and dependency intelligence to the right service and revision.",
            ],
            [
              "Understand",
              "Evidence before action",
              "Inspect cause, uncertainty, scope and risk before a candidate is generated.",
            ],
            [
              "Recover",
              "Verification closes the loop",
              "Mandatory checks, engineer approval and live observation define the path to resolution.",
            ],
          ].map(([a, b, c]) => (
            <Panel key={a}>
              <div className="pad">
                <p className="eyebrow">{a}</p>
                <h2>{b}</h2>
                <p>{c}</p>
              </div>
            </Panel>
          ))}
        </div>
        <Panel title="Built around trust">
          <div className="pad">
            <p>
              Designed for isolated validation, tenant boundaries, bounded
              retries and two approval gates. These are target capabilities;
              this preview demonstrates their interface. Java/Maven is the first
              planned supported stack.
            </p>
            <button className="primary" onClick={() => go("healing")}>
              Walk through a repair <ArrowRight size={16} />
            </button>
          </div>
        </Panel>
      </>
    );
  else if (page === "signin")
    content = (
      <div className="auth">
        <div className="brand big">
          <Logo /> CORAL
        </div>
        <h1>Welcome to clearer software.</h1>
        <p>Explore your engineering workspace.</p>
        <button
          className="wide"
          onClick={() =>
            notify(
              "Google authentication is not connected. Use the demo workspace below.",
            )
          }
        >
          <Globe size={18} /> Continue with Google
        </button>
        <button className="primary wide" onClick={() => go("dashboard")}>
          Enter demo workspace <ArrowRight size={16} />
        </button>
        <p className="muted">
          No account is created. No credentials are collected.
        </p>
      </div>
    );
  else if (["privacy", "terms", "support"].includes(page))
    content = (
      <>
        <Heading
          eyebrow="CORAL / PRESENTATION PREVIEW"
          title={
            page === "privacy"
              ? "Privacy information"
              : page === "terms"
                ? "Preview terms"
                : "Support & demonstration help"
          }
          text="Transparent boundaries for this frontend preview."
        />
        <Panel>
          <div className="pad prose">
            {page === "privacy" ? (
              <>
                <h2>Your data in this preview</h2>
                <p>
                  Demo interactions remain in browser memory and reset on
                  reload. No application analytics, authentication, repository
                  connection, payment service or model API is integrated. Fonts
                  are bundled locally.
                </p>
                <p>
                  Enter fictional project/member information only. The hosting
                  provider may process ordinary request logs if you host the
                  build. A reviewed production privacy policy, processor list,
                  retention periods and regional commitments remain required
                  before real customer use.
                </p>
              </>
            ) : page === "terms" ? (
              <>
                <h2>Demonstration use</h2>
                <p>
                  This interface illustrates planned CORAL workflows. Findings,
                  patches, checks and deployments are simulated and must not
                  guide production security decisions. No service-level, repair
                  or commercial guarantee is offered by the preview.
                </p>
                <p>
                  Production terms require owner/legal review before commercial
                  launch.
                </p>
              </>
            ) : (
              <>
                <h2>Run the guided journey</h2>
                <p>
                  Overview → critical incident → healing workspace → approve
                  plan → generate candidate → validate → review patch → approve
                  release → simulate deployment → verify or recover.
                </p>
                <p>
                  Use Reset demo to restore the original scenario. No support
                  email or ticket delivery is configured.
                </p>
                <button onClick={reset}>Reset demonstration</button>
              </>
            )}
          </div>
        </Panel>
      </>
    );
  else
    content = (
      <Empty title="Page not found" body="Choose a page from the navigation." />
    );
  return (
    <>
      <a
        className="skip"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      {publicPage ? (
        <header className="public-header">
          <button className="brand" onClick={() => go("home")}>
            <Logo /> CORAL
          </button>
          <div className="actions">
            <button className="text-button" onClick={() => go("support")}>
              How it works
            </button>
            <button onClick={() => go("dashboard")}>
              Open demo <ArrowUpRight size={15} />
            </button>
          </div>
        </header>
      ) : (
        <>
          <aside className={mobile ? "sidebar open" : "sidebar"}>
            <button className="brand" onClick={() => go("home")}>
              <Logo /> CORAL
              <span className="brand-dot" />
            </button>
            <div className="workspace">
              <span className="workspace-avatar">A</span>
              <div>
                <b>{workspaceName}</b>
                <small>Demo workspace</small>
              </div>
              <ChevronDown size={14} />
            </div>
            <p className="nav-label">WORKSPACE</p>
            <nav>
              {nav.map(([id, title, Icon]) => (
                <button
                  key={id}
                  className={
                    page === id ||
                    (id === "incidents" && page === "incident") ||
                    (id === "projects" && page === "project")
                      ? "active"
                      : ""
                  }
                  onClick={() => go(id)}
                >
                  <Icon size={18} />
                  {title}
                  {id === "approvals" && [2, 5].includes(flow.stage) && (
                    <span className="nav-count">1</span>
                  )}
                </button>
              ))}
            </nav>
            <div className="sidebar-bottom">
              <div className="mode">
                <Shield size={17} />
                <span>
                  Engineer-controlled<small>Supervised demo</small>
                </span>
              </div>
              <button onClick={() => go("support")}>
                <ExternalLink size={16} /> Demo guide
              </button>
              <button className="profile" onClick={() => go("account")}>
                <span className="avatar">AM</span>
                <span>
                  Alex Morgan<small>Demo engineer</small>
                </span>
                <Settings size={15} />
              </button>
            </div>
          </aside>
          <header className="topbar">
            <div className="breadcrumbs">
              <button
                className="icon-button mobile-toggle"
                aria-label="Toggle navigation"
                onClick={() => setMobile(!mobile)}
              >
                <Menu />
              </button>
              <span>Workspace</span>
              <ChevronRight size={13} />
              <b>
                {nav.find((n) => n[0] === page)?.[1] ||
                  (
                    {
                      incident: "Incident detail",
                      project: "Project detail",
                      onboarding: "Project onboarding",
                    } as Record<string, string>
                  )[page] ||
                  "CORAL"}
              </b>
            </div>
            <div className="actions">
              <span className="demo-label">
                <i /> DEMO MODE
              </span>
              <button
                className="icon-button notification"
                aria-label="Notifications"
                onClick={() => setModal("notifications")}
              >
                <Bell size={18} />
                {notification && <i />}
              </button>
              <span className="avatar small">AM</span>
            </div>
          </header>
        </>
      )}
      <main
        id="main-content"
        tabIndex={-1}
        className={publicPage ? "public-main" : "main"}
      >
        {!publicPage && (
          <div className="context-bar">
            <div>
              <span className="live-dot" />
              Presentation workspace{" "}
              <span className="muted">/ All activity is simulated</span>
            </div>
            <div className="actions">
              <select
                aria-label="Environment"
                value={env}
                onChange={(e) => setEnv(e.target.value)}
              >
                {["All environments", "Production", "Staging"].map((e) => (
                  <option key={e}>{e}</option>
                ))}
              </select>
              <select
                aria-label="Preview data state"
                value={view}
                onChange={(e) => setView(e.target.value)}
              >
                {["Ready", "Loading", "Empty", "Error"].map((e) => (
                  <option key={e}>{e}</option>
                ))}
              </select>
            </div>
          </div>
        )}
        {!publicPage && view !== "Ready" ? (
          <Panel>
            {view === "Loading" ? (
              <div className="empty" role="status">
                <div className="spinner" />
                <h3>Loading sample observations…</h3>
                <button onClick={() => setView("Ready")}>Finish loading</button>
              </div>
            ) : view === "Error" ? (
              <Empty
                title="Sample data could not be loaded"
                body="This is a preview error state. No application health conclusion can be drawn."
              />
            ) : (
              <Empty
                title="No activity in this view"
                body="Connect a demo project or return to the sample dataset."
              />
            )}
            {view !== "Loading" && (
              <div className="pad">
                <button onClick={() => setView("Ready")}>
                  Restore sample data
                </button>
              </div>
            )}
          </Panel>
        ) : (
          content
        )}
        <footer>
          <span>
            © 2026 CORAL{" "}
            <span className="muted">· Intelligence that heals software.</span>
          </span>
          <div>
            {["privacy", "terms", "support"].map((s) => (
              <button className="text-button" key={s} onClick={() => go(s)}>
                {s}
              </button>
            ))}
          </div>
        </footer>
      </main>
      {toast && (
        <div className="toast" role="status">
          <CheckCheck size={18} />
          {toast}
        </div>
      )}
      {modal && (
        <Modal
          title={
            modal === "decision"
              ? "Confirm simulated action"
              : modal === "invite"
                ? "Invite a demo member"
                : "Notifications"
          }
          close={() => setModal("")}
        >
          <div className="pad">
            {modal === "decision" ? (
              <>
                <p>
                  <b>
                    {action === "approve"
                      ? flow.stage === 2
                        ? "Approve repair plan"
                        : "Approve tested release"
                      : action === "deploy"
                        ? "Simulate deployment"
                        : action === "recover"
                          ? "Simulate eligible recovery"
                          : action === "reject"
                            ? "Reject proposal"
                            : "Request changes"}
                  </b>{" "}
                  for Atlas API / Production.
                </p>
                <p className="muted">
                  This changes only local demo state. No external system is
                  contacted.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    run(action);
                    setModal("");
                  }}
                >
                  <label>
                    Decision reason
                    <input
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Record your review rationale"
                    />
                  </label>
                  <button
                    className={action === "reject" ? "danger" : "primary"}
                  >
                    Confirm action
                  </button>
                </form>
              </>
            ) : modal === "invite" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInvites([...invites, email]);
                  setEmail("");
                  notify("Demo invitation recorded. No email sent.");
                  setModal("");
                }}
              >
                <label>
                  Demo email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@example.com"
                  />
                </label>
                <label>
                  Role
                  <select>
                    <option>Viewer</option>
                    <option>Engineer</option>
                  </select>
                </label>
                <button className="primary">Record demo invitation</button>
              </form>
            ) : (
              <>
                <p>
                  {notification
                    ? "Atlas API repair plan is ready for engineer review."
                    : "You’re all caught up."}
                </p>
                <div className="actions">
                  <button
                    onClick={() => {
                      setModal("");
                      go("approvals");
                    }}
                  >
                    Review approval
                  </button>
                  <button onClick={() => setNotification(false)}>
                    Mark all read
                  </button>
                </div>
              </>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
function Logo() {
  return (
    <span className="logo">
      <Command size={25} />
    </span>
  );
}
function Heading({
  eyebrow,
  title,
  text,
  action,
}: {
  eyebrow: string;
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {action}
    </div>
  );
}
function Tabs({
  values,
  value,
  change,
}: {
  values: string[];
  value: string;
  change: (s: string) => void;
}) {
  return (
    <div className="tabs" aria-label="View sections">
      {values.map((v) => (
        <button
          key={v}
          aria-pressed={v === value}
          className={v === value ? "active" : ""}
          onClick={() => change(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
