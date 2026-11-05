import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Chart, Modal, chartPoint, chartValues } from "./components";

describe("presentation evidence", () => {
  it("plots the disclosed observations against the labelled scale and time", () => {
    expect(chartValues).toHaveLength(30);
    expect(Math.max(...chartValues) * 4).toBe(320);
    expect(chartValues.at(-1)! * 4).toBe(124);
    expect(chartPoint(100, 0)).toEqual([35, 35]);
    expect(chartPoint(62.5, 29)).toEqual([685, 80]);
    const markup = renderToStaticMarkup(<Chart />);
    expect(markup).toContain("320 milliseconds at 09:20");
    expect(markup).toContain("Incident recorded · 09:42");
    expect(markup).toContain("09:56");
  });

  it("names the confirmation dialog for assistive technology", () => {
    const markup = renderToStaticMarkup(<Modal title="Confirm simulated action" close={() => {}}>Review</Modal>);
    const dialogId = markup.match(/aria-labelledby="([^"]+)"/)?.[1];
    expect(dialogId).toBeTruthy();
    expect(markup).toContain(`<h2 id="${dialogId}">Confirm simulated action</h2>`);
  });
});
