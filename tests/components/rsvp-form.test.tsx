import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RsvpForm } from "@/components/invitations/rsvp-form";
import ar from "@/i18n/dictionaries/ar";
import en from "@/i18n/dictionaries/en";

function setup(dict = en) {
  const user = userEvent.setup();
  render(<RsvpForm designSlug="ahmed-abeer" labels={{ rsvp: dict.rsvp, form: dict.form }} />);
  return user;
}

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

describe("RsvpForm", () => {
  it("shows field errors, focuses the first one and sends nothing", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = setup();

    await user.click(screen.getByRole("button", { name: en.rsvp.submit }));

    expect(screen.getByRole("alert")).toHaveTextContent(en.form.fixErrors);
    expect(screen.getByText(en.form.errors.name_required)).toBeInTheDocument();
    expect(screen.getByText(en.form.errors.attendance_required)).toBeInTheDocument();
    expect(screen.getByLabelText(new RegExp(en.rsvp.name))).toHaveFocus();
    expect(screen.getByLabelText(new RegExp(en.rsvp.name))).toHaveAttribute("aria-invalid", "true");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("offers a guest count from 1 to 10, starting at 1", async () => {
    setup();
    const select = screen.getByLabelText(new RegExp(en.rsvp.guests));
    expect(select).toHaveValue("1");
    expect(select.querySelectorAll("option")).toHaveLength(10);
  });

  it("says plainly that a demo response was not saved", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ status: "demo" }));
    vi.stubGlobal("fetch", fetchMock);
    const user = setup();

    await user.type(screen.getByLabelText(new RegExp(en.rsvp.name)), "Sara");
    await user.click(screen.getByLabelText(en.rsvp.attending));
    await user.click(screen.getByRole("button", { name: en.rsvp.submit }));

    expect(await screen.findByRole("heading", { name: en.rsvp.demoTitle })).toBeInTheDocument();
    expect(screen.getByText(en.rsvp.demoBody)).toBeInTheDocument();
    expect(screen.queryByText(en.rsvp.sentTitle)).not.toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      designSlug: "ahmed-abeer",
      name: "Sara",
      attendance: "attending",
    });
  });

  it("shows a network error and keeps the form", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    const user = setup();
    await user.type(screen.getByLabelText(new RegExp(en.rsvp.name)), "Sara");
    await user.click(screen.getByLabelText(en.rsvp.notAttending));
    await user.click(screen.getByRole("button", { name: en.rsvp.submit }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en.form.networkError);
    expect(screen.getByRole("button", { name: en.rsvp.submit })).toBeEnabled();
  });

  it("renders in Arabic", async () => {
    const user = setup(ar);
    await user.click(screen.getByRole("button", { name: ar.rsvp.submit }));
    expect(screen.getByText(ar.form.errors.name_required)).toBeInTheDocument();
  });
});
