export type Project = {
  id: string;
  name: string;
  repo: string;
  env: string;
  health: string;
  latency: number;
  stack: string;
};
export const projects: Project[] = [
  {
    id: "atlas",
    name: "Atlas API",
    repo: "acme/atlas-api",
    env: "Production",
    health: "Needs attention",
    latency: 248,
    stack: "Java 21 · Spring Boot",
  },
  {
    id: "identity",
    name: "Identity service",
    repo: "acme/identity",
    env: "Production",
    health: "Healthy",
    latency: 42,
    stack: "Java 21 · Spring Boot",
  },
  {
    id: "payments",
    name: "Payments gateway",
    repo: "acme/payments",
    env: "Staging",
    health: "Healthy",
    latency: 86,
    stack: "Java 21 · Spring Boot",
  },
];
export const incidents = [
  {
    id: "INC-1042",
    title: "Dependency exposure in request parser",
    project: "Atlas API",
    severity: "Critical",
    status: "Awaiting plan approval",
    type: "Vulnerability",
    time: "09:42",
    detail:
      "A vulnerable dependency is present in the simulated deployed inventory. Reachability requires investigation.",
  },
  {
    id: "INC-1041",
    title: "Elevated checkout response time",
    project: "Payments gateway",
    severity: "Medium",
    status: "Investigating",
    type: "Performance",
    time: "09:31",
    detail:
      "p95 latency exceeded the configured 250 ms threshold during the fixture observation window.",
  },
  {
    id: "INC-1038",
    title: "Intermittent connection pool exhaustion",
    project: "Identity service",
    severity: "High",
    status: "Resolved",
    type: "Runtime",
    time: "Yesterday",
    detail:
      "The sample incident was verified healthy after a supervised connection lifecycle repair.",
  },
];
export const stages = [
  "Detection",
  "Investigation",
  "Plan approval",
  "Patch generation",
  "Isolated verification",
  "Release approval",
  "Deployment",
  "Live verification",
  "Recovery",
] as const;
export type Flow = { stage: number; status: string; log: string[] };
export const initialFlow: Flow = {
  stage: 2,
  status: "Awaiting plan approval",
  log: [
    "09:42 · Dependency matched against fixture advisory",
    "09:43 · Investigation completed · recommendation requires engineer review",
  ],
};
export type Action =
  | "approve"
  | "reject"
  | "changes"
  | "generate"
  | "validate"
  | "deploy"
  | "verify"
  | "fail"
  | "recover";
export function transition(f: Flow, a: Action): Flow {
  const allowed: Record<string, number[]> = {
    approve: [2, 5],
    reject: [2, 5],
    changes: [2, 5],
    generate: [3],
    validate: [4],
    deploy: [6],
    verify: [7],
    fail: [7],
    recover: [8],
  };
  if (
    !allowed[a].includes(f.stage) ||
    [
      "Rejected",
      "Changes requested",
      "Resolved",
      "Recovered; incident remains open",
    ].includes(f.status)
  )
    return f;
  let stage = f.stage;
  let status: string;
  if (a === "reject") status = "Rejected";
  else if (a === "changes") status = "Changes requested";
  else if (a === "fail") {
    stage = 8;
    status = "Recovery required";
  } else if (a === "recover") status = "Recovered; incident remains open";
  else if (a === "verify") status = "Resolved";
  else {
    stage++;
    status = (
      {
        3: "Plan approved",
        4: "Candidate generated",
        5: "Awaiting release approval",
        6: "Release approved",
        7: "Deployed; verification pending",
      } as Record<number, string>
    )[stage];
  }
  return {
    stage,
    status,
    log: [...f.log, `Demo step ${f.log.length + 1} · ${status}`],
  };
}
export function filterIncidents(query: string, severity: string) {
  return incidents.filter(
    (i) =>
      (severity === "All severities" || i.severity === severity) &&
      `${i.id} ${i.title} ${i.project}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
}

export function visibleIncidents(
  query: string,
  severity: string,
  environment: string,
  currentProjects: Project[],
  currentStatus: string,
  attentionOnly = false,
) {
  return filterIncidents(query, severity).filter((incident) => {
    const status = incident.id === "INC-1042" ? currentStatus : incident.status;
    return (
      (environment === "All environments" ||
        currentProjects.find((project) => project.name === incident.project)?.env === environment) &&
      (!attentionOnly || status !== "Resolved")
    );
  });
}
