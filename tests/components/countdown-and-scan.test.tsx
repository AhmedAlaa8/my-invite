import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScanSimulation } from "@/components/entry-passes/scan-simulation";
import { Countdown } from "@/components/invitations/countdown";
import en from "@/i18n/dictionaries/en";

const labels = {
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  passed: "This date has passed.",
};

afterEach(() => vi.useRealTimers());

describe("Countdown", () => {
  it("counts down from the configured instant and ticks every second", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-07-28T21:00:00Z"));
    render(<Countdown target={Date.parse("2027-07-29T21:00:00Z")} labels={labels} />);

    const timer = screen.getByRole("timer");
    expect(timer).toHaveTextContent("01Days00Hours00Minutes00Seconds");

    act(() => vi.advanceTimersByTime(1000));
    expect(timer).toHaveTextContent("00Days23Hours59Minutes59Seconds");
  });

  it("says when the date has passed", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2028-01-01T00:00:00Z"));
    render(<Countdown target={Date.parse("2027-07-29T21:00:00Z")} labels={labels} />);
    expect(screen.getByText(labels.passed)).toBeInTheDocument();
  });
});

describe("ScanSimulation", () => {
  const p = en.pass;
  const simLabels = {
    title: p.simTitle,
    badge: p.simBadge,
    body: p.simBody,
    start: p.simStart,
    reset: p.simReset,
    duplicate: p.simDuplicate,
    steps: p.simSteps,
    done: p.simDone,
    duplicateResult: p.simDuplicateResult,
  };

  it("is labelled as a simulation and never claims a guest was verified", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<ScanSimulation labels={simLabels} />);

    expect(screen.getByText(p.simBadge)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: p.simStart }));
    // Each step schedules the next after it renders, so advance one step at a time.
    for (let i = 0; i < simLabels.steps.length; i++) {
      await act(async () => vi.advanceTimersByTime(1000));
    }

    expect(screen.getByRole("status")).toHaveTextContent(p.simDone);
    // The outcome never claims a verification or admission happened.
    expect(screen.getByRole("status")).not.toHaveTextContent(/(is|was|has been) verified|admitted|access granted/i);
    expect(fetchMock).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: p.simDuplicate }));
    expect(screen.getByRole("status")).toHaveTextContent(p.simDuplicateResult);
  });
});
