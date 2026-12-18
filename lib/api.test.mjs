import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { ApiError, askQuestion, getCurrentSession, getHealth } from "./api.ts";

const originalFetch = globalThis.fetch;
const originalWindow = globalThis.window;
const originalApiUrl = process.env.NEXT_PUBLIC_API_URL;
const sessions = new Map();

function response(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function setSessionId(sessionId = null) {
  sessions.clear();
  if (sessionId) sessions.set("hevitra.sessionId", sessionId);

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key) => sessions.get(key) ?? null,
        setItem: (key, value) => sessions.set(key, value),
        removeItem: (key) => sessions.delete(key),
      },
    },
  });
}

beforeEach(() => {
  process.env.NEXT_PUBLIC_API_URL = "https://api.example.test///";
  setSessionId();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalWindow === undefined) delete globalThis.window;
  else Object.defineProperty(globalThis, "window", { configurable: true, value: originalWindow });

  if (originalApiUrl === undefined) delete process.env.NEXT_PUBLIC_API_URL;
  else process.env.NEXT_PUBLIC_API_URL = originalApiUrl;
});

describe("client API Hevitra", () => {
  it("crée et conserve une session avant de charger son état", async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      if (String(url).endsWith("/sessions")) {
        return response({
          sessionId: "session-1",
          remainingQuestions: 10,
          expiresAt: "2026-12-17T00:00:00.000Z",
        });
      }

      return response({
        sessionId: "session-1",
        remainingQuestions: 10,
        expiresAt: "2026-12-17T00:00:00.000Z",
      });
    };

    await getCurrentSession();

    assert.equal(calls.length, 2);
    assert.equal(calls[0].url, "https://api.example.test/sessions");
    assert.equal(calls[1].url, "https://api.example.test/sessions/current");
    assert.equal(calls[1].init.headers["X-Session-Id"], "session-1");
    assert.equal(sessions.get("hevitra.sessionId"), "session-1");
  });

  it("recrée la session expirée et ne rejoue la question qu’une fois", async () => {
    setSessionId("expired-session");
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      if (String(url).endsWith("/questions") && calls.filter((call) => call.url.endsWith("/questions")).length === 1) {
        return response(
          { statusCode: 401, message: "Session inconnue ou expirée (plus de 24 h)" },
          401,
        );
      }
      if (String(url).endsWith("/sessions")) {
        return response({
          sessionId: "fresh-session",
          remainingQuestions: 10,
          expiresAt: "2026-12-17T00:00:00.000Z",
        });
      }
      return response({ answer: "Réponse", sources: [], remainingQuestions: 9 });
    };

    const result = await askQuestion({
      documentId: "a1b2c3d4-e5f6-4789-8abc-0123456789ab",
      question: "Question de test",
    });

    const questionCalls = calls.filter((call) => call.url.endsWith("/questions"));
    assert.equal(result.answer, "Réponse");
    assert.equal(questionCalls.length, 2);
    assert.equal(questionCalls[0].init.headers["X-Session-Id"], "expired-session");
    assert.equal(questionCalls[1].init.headers["X-Session-Id"], "fresh-session");
    assert.equal(calls.filter((call) => call.url.endsWith("/sessions")).length, 1);
  });

  it("traduit les erreurs de limite du contrat en codes et messages français", async (t) => {
    const errors = [
      [429, "Limite de 10 questions atteinte pour cette session", "SESSION_QUESTION_LIMIT"],
      [429, "Limite quotidienne de la démo atteinte", "DAILY_DEMO_LIMIT"],
      [429, "Trop d’envois de PDF depuis cette IP, réessaie dans un instant", "IP_RATE_LIMIT"],
      [413, "Fichier trop volumineux : le maximum est de 4 Mo", "FILE_TOO_LARGE"],
      [422, "Le PDF a 16 pages : le maximum est de 15 pages", "TOO_MANY_PAGES"],
    ];

    for (const [status, message, code] of errors) {
      await t.test(code, async () => {
        globalThis.fetch = async () => response({ statusCode: status, message }, status);
        await assert.rejects(getHealth(), (error) => {
          assert.ok(error instanceof ApiError);
          assert.equal(error.status, status);
          assert.equal(error.code, code);
          assert.ok(error.message.length > 0);
          return true;
        });
      });
    }
  });

  it("signale clairement une URL d’API manquante", async () => {
    delete process.env.NEXT_PUBLIC_API_URL;
    globalThis.fetch = async () => assert.fail("fetch ne doit pas être appelé");

    await assert.rejects(getHealth(), {
      name: "ApiError",
      code: "CONFIGURATION_ERROR",
    });
  });

  it("traduit une coupure réseau en erreur explicite", async () => {
    globalThis.fetch = async () => {
      throw new TypeError("fetch failed");
    };

    await assert.rejects(getHealth(), {
      name: "ApiError",
      code: "NETWORK_ERROR",
    });
  });

  it("traduit une requête interrompue par son délai maximal", async () => {
    let scheduledDelay;
    const originalSetTimeout = globalThis.setTimeout;
    const originalClearTimeout = globalThis.clearTimeout;
    globalThis.setTimeout = (callback, delay) => {
      scheduledDelay = delay;
      queueMicrotask(callback);
      return 1;
    };
    globalThis.clearTimeout = () => {};
    globalThis.fetch = (_url, init) =>
      new Promise((_resolve, reject) => {
        init.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
      });

    try {
      await assert.rejects(getHealth(), {
        name: "ApiError",
        code: "TIMEOUT",
      });
      assert.equal(scheduledDelay, 45_000);
    } finally {
      globalThis.setTimeout = originalSetTimeout;
      globalThis.clearTimeout = originalClearTimeout;
    }
  });
});
