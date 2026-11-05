import { describe, it, expect } from "vitest";
import { initialFlow, transition, filterIncidents, visibleIncidents, projects } from "./model";
describe("supervised presentation scenario", () => {
  it("cannot skip plan approval or validation", () => {
    expect(transition(initialFlow, "generate")).toEqual(initialFlow);
    expect(transition(initialFlow, "deploy")).toEqual(initialFlow);
    const approved = transition(initialFlow, "approve");
    expect(transition(approved, "deploy")).toEqual(approved);
  });
  it("requires both approval gates and live acceptance", () => {
    let f = initialFlow;
    for (const a of ["approve", "generate", "validate"] as const)
      f = transition(f, a);
    expect(f.status).toBe("Awaiting release approval");
    expect(transition(f, "deploy")).toEqual(f);
    f = transition(transition(f, "approve"), "deploy");
    expect(f.status).toBe("Deployed; verification pending");
    expect(transition(f, "verify").status).toBe("Resolved");
  });
  it("keeps defect open after recovery", () => {
    let f = initialFlow;
    for (const a of [
      "approve",
      "generate",
      "validate",
      "approve",
      "deploy",
      "fail",
      "recover",
    ] as const)
      f = transition(f, a);
    expect(f.status).toBe("Recovered; incident remains open");
  });
  it("reject and request changes stop progression", () => {
    for (const a of ["reject", "changes"] as const) {
      const f = transition(initialFlow, a);
      expect(transition(f, "approve")).toEqual(f);
    }
  });
  it("filters severity and searchable evidence", () => {
    expect(filterIncidents("atlas", "Critical")).toHaveLength(1);
    expect(filterIncidents("atlas", "High")).toHaveLength(0);
    expect(filterIncidents("missing", "All severities")).toHaveLength(0);
  });
  it("uses environment and current status for the visible incident set", () => {
    expect(visibleIncidents("", "All severities", "Staging", projects, initialFlow.status)).toHaveLength(1);
    expect(visibleIncidents("", "All severities", "Production", projects, "Resolved", true)).toHaveLength(0);
    expect(visibleIncidents("atlas", "Critical", "Staging", projects, initialFlow.status)).toHaveLength(0);
  });
});
