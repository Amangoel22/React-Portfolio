// @vitest-environment jsdom
import { afterEach, describe, it, vi, expect } from "vitest";
import {
  render,
  screen,
  fireEvent,
  act,
  cleanup,
} from "@testing-library/react";
import Letter from "./Letter";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
function compose() {
  vi.useFakeTimers();
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  render(<Letter />);
  fireEvent.change(screen.getByLabelText("From"), {
    target: { value: "Test" },
  });
  fireEvent.change(screen.getByRole("textbox", { name: "Email" }), {
    target: { value: "test@example.org" },
  });
  fireEvent.change(screen.getByLabelText("Message"), {
    target: { value: "A saved draft" },
  });
  return request;
}
describe("Letter delivery", () => {
  it("keeps the draft on failure and allows retry", async () => {
    const request = compose();
    request
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: false }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });
    const form = screen.getByRole("form");
    fireEvent.submit(form);
    await act(async () => vi.advanceTimersByTimeAsync(1600));
    expect(screen.getByText(/Couldn’t send/)).toBeTruthy();
    expect(screen.getByDisplayValue("A saved draft")).toBeTruthy();
    fireEvent.submit(form);
    await act(async () => vi.advanceTimersByTimeAsync(3500));
    expect(screen.getByText(/Thanks for writing/)).toBeTruthy();
    expect(request).toHaveBeenCalledTimes(2);
  });
  it("requires a confirmation before flight and blocks duplicate sends", async () => {
    const request = compose();
    let confirm!: (response: unknown) => void;
    request.mockReturnValue(
      new Promise((resolve) => {
        confirm = resolve;
      }),
    );
    const form = screen.getByRole("form");
    fireEvent.submit(form);
    fireEvent.submit(form);
    await act(async () => vi.advanceTimersByTimeAsync(2000));
    expect(request).toHaveBeenCalledOnce();
    expect(screen.getByText("Sending your letter…")).toBeTruthy();
    expect(screen.queryByText(/Thanks for writing/)).toBeNull();
    await act(async () =>
      confirm({ ok: true, json: async () => ({ success: true }) }),
    );
    await act(async () => vi.advanceTimersByTimeAsync(1600));
    expect(screen.getByText(/Thanks for writing/)).toBeTruthy();
    expect(screen.queryByDisplayValue("A saved draft")).toBeNull();
  });
});
