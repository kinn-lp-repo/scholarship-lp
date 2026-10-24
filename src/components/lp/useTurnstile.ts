"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile for the enquiry forms, run invisibly.
 *
 * The widget is rendered into an empty container inside the form with
 * `execution: "execute"` and `appearance: "interaction-only"`, so nothing is
 * shown: the challenge runs only when the visitor submits (getToken), and
 * Cloudflare draws its box only in the rare case it needs the visitor to click.
 * The token goes to /api/enquiry as `turnstileToken`; the lead gateway
 * verifies it with PALLAVI_TURNSTILE_SECRET_KEY before storing the lead.
 *
 * The widget follows the container: the form swaps its markup for the
 * success view and back ("Send another enquiry"), which gives it a new
 * container, so getToken re-renders the widget whenever the one it holds is
 * not the container on the page. Turnstile is only reset after a challenge
 * has run; resetting a fresh widget makes api.js print "Nothing to reset
 * found for provided container" into the form.
 *
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY is inlined at build time (the deploy
 * workflow's TURNSTILE_SITE_KEY secret). Without it the hook is disabled:
 * getToken resolves to "", which the gateway accepts only while it has no
 * secret either (local development).
 */

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
/** How long a submit waits for Cloudflare before giving up. */
const TOKEN_TIMEOUT_MS = 20_000;

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string | undefined;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<TurnstileApi> | null = null;

/** Loads api.js once per page; every form shares the promise. */
function loadTurnstile(): Promise<TurnstileApi> {
  if (loading) return loading;
  loading = new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile did not initialise")));
    script.onerror = () => {
      loading = null;
      reject(new Error("Turnstile script failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

type Pending = { resolve: (token: string) => void; reject: (err: Error) => void; timer: ReturnType<typeof setTimeout> };

type Widget = {
  api: TurnstileApi;
  id: string;
  /** The element the widget was rendered into. */
  container: HTMLElement;
  /** True once execute() has run: the widget then needs reset() before the next challenge. */
  executed: boolean;
};

export class TurnstileError extends Error {}

export function useTurnstile() {
  const enabled = Boolean(TURNSTILE_SITE_KEY);
  const containerRef = useRef<HTMLDivElement>(null);
  const widget = useRef<Widget | null>(null);
  /** A render in progress, shared by concurrent callers. */
  const mounting = useRef<Promise<Widget> | null>(null);
  const alive = useRef(false);
  const pending = useRef<Pending | null>(null);

  const settle = useCallback((token: string | null, err?: Error) => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    clearTimeout(p.timer);
    if (token !== null) p.resolve(token);
    else p.reject(err ?? new TurnstileError("Verification failed"));
  }, []);

  const unmount = useCallback(() => {
    const w = widget.current;
    widget.current = null;
    if (!w) return;
    try {
      w.api.remove(w.id);
    } catch {
      /* already gone */
    }
  }, []);

  /** The widget for the container currently on the page, rendering one if the held widget is missing or belongs to an old container. */
  const mount = useCallback((): Promise<Widget> => {
    const container = containerRef.current;
    const current = widget.current;
    if (current && container && current.container === container && container.isConnected) return Promise.resolve(current);
    if (mounting.current) return mounting.current;
    const run = (async () => {
      let api: TurnstileApi;
      try {
        api = await loadTurnstile();
      } catch {
        throw new TurnstileError("Could not load the verification service");
      }
      const target = containerRef.current;
      if (!alive.current || !target) throw new TurnstileError("Verification is not ready yet");
      const held = widget.current;
      if (held && held.container === target && target.isConnected) return held;
      unmount();
      const id = api.render(target, {
        sitekey: TURNSTILE_SITE_KEY,
        execution: "execute",
        appearance: "interaction-only",
        size: "flexible",
        "response-field": false,
        callback: (token: string) => settle(token),
        "error-callback": (code: string) => {
          settle(null, new TurnstileError(`Turnstile error ${code}`));
          // Returning true tells Turnstile the error was handled (no console noise).
          return true;
        },
        "expired-callback": () => settle(null, new TurnstileError("Turnstile token expired")),
        "timeout-callback": () => settle(null, new TurnstileError("Turnstile timed out")),
      });
      if (!id) throw new TurnstileError("Turnstile could not render");
      const w: Widget = { api, id, container: target, executed: false };
      widget.current = w;
      return w;
    })();
    mounting.current = run;
    run
      .finally(() => {
        if (mounting.current === run) mounting.current = null;
      })
      .catch(() => {});
    return run;
  }, [settle, unmount]);

  // Render the (invisible) widget once the form's container is in the DOM, so the first submit does not wait for api.js.
  useEffect(() => {
    if (!enabled) return;
    alive.current = true;
    mount().catch(() => {});
    return () => {
      alive.current = false;
      settle(null, new TurnstileError("Form closed"));
      unmount();
    };
  }, [enabled, mount, settle, unmount]);

  /**
   * Runs the challenge and resolves with a fresh, single-use token. Rejects
   * with TurnstileError if Cloudflare cannot be reached or fails the visitor.
   */
  const getToken = useCallback(async (): Promise<string> => {
    if (!enabled) return "";
    const w = await mount();
    settle(null, new TurnstileError("Superseded"));
    return new Promise<string>((resolve, reject) => {
      pending.current = {
        resolve,
        reject,
        timer: setTimeout(() => settle(null, new TurnstileError("Verification took too long")), TOKEN_TIMEOUT_MS),
      };
      try {
        // Tokens are single-use: after a challenge, reset clears the last one before execute runs a new one.
        if (w.executed) w.api.reset(w.id);
        w.executed = true;
        w.api.execute(w.id);
      } catch (err) {
        settle(null, new TurnstileError(err instanceof Error ? err.message : "Turnstile failed to run"));
      }
    });
  }, [enabled, mount, settle]);

  return { enabled, containerRef, getToken };
}
