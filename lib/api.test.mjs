import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  ApiError,
  apiErrorFromUnknown,
  askQuestion,
  getCurrentSession,
  getHealth,
  getRemainingDocumentCount,
  uploadDocument,
} from "./api.ts";

const originalFetch = globalThis.fetch;
const originalWindow = globalThis.window;
const originalXMLHttpRequest = globalThis.XMLHttpRequest;
const originalApiUrl = process.env.NEXT_PUBLIC_API_URL;
const sessions = new Map();

class FakeXMLHttpRequest {
  static requests = [];
  static sendHandler = () => {};

  upload = {};
  headers = {};
  status = 0;
  responseText = "";
  timeout = 0;

  constructor() {
    FakeXMLHttpRequest.requests.push(this);
  }

  open(method, url) {
    this.method = method;
    this.url = url;
  }

  setRequestHeader(name, value) {
    this.headers[name] = value;
  }

  send(body) {
    this.body = body;
    FakeXMLHttpRequest.sendHandler(this);
  }

  complete(status, body) {
    this.status = status;
    this.responseText = JSON.stringify(body);
    this.onload();
  }
}

function configureFakeXhr(sendHandler) {
  FakeXMLHttpRequest.requests = [];
  FakeXMLHttpRequest.sendHandler = sendHandler;
}

function response(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function assertTranslatedError({ code, status, message, recovery }) {
  globalThis.fetch = async () =>
    response({ statusCode: status, message: "Message backend", code }, status);

  await assert.rejects(getHealth(), (error) => {
    assert.ok(error instanceof ApiError);
    assert.equal(error.status, status);
    assert.equal(error.code, code);
    assert.equal(error.message, message);
    assert.equal(error.recovery, recovery);
    return true;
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
  configureFakeXhr(() => {});
  globalThis.XMLHttpRequest = FakeXMLHttpRequest;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalXMLHttpRequest === undefined) delete globalThis.XMLHttpRequest;
  else globalThis.XMLHttpRequest = originalXMLHttpRequest;
  if (originalWindow === undefined) delete globalThis.window;
  else Object.defineProperty(globalThis, "window", { configurable: true, value: originalWindow });

  if (originalApiUrl === undefined) delete process.env.NEXT_PUBLIC_API_URL;
  else process.env.NEXT_PUBLIC_API_URL = originalApiUrl;
});

describe("client API Hevitra", () => {
  it("compte les documents encore disponibles hors documents d’exemple", () => {
    assert.equal(
      getRemainingDocumentCount([
        {
          id: "example",
          title: "Exemple",
          isExample: true,
          pageCount: 1,
          createdAt: "2026-12-19T10:00:00.000Z",
        },
        {
          id: "uploaded",
          title: "Envoyé",
          isExample: false,
          pageCount: 1,
          createdAt: "2026-12-19T10:00:00.000Z",
        },
      ]),
      2,
    );
  });

  it("normalise les erreurs inattendues sans exposer de détail technique", () => {
    const error = apiErrorFromUnknown(new Error("détail technique privé"));

    assert.ok(error instanceof ApiError);
    assert.equal(error.code, "INTERNAL_ERROR");
    assert.equal(error.recovery, "retry");
    assert.equal(error.message, "Erreur interne. Réessaie.");
    assert.equal(error.message.includes("privé"), false);
  });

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

  it("traduit les erreurs de session", async (t) => {
    const errors = [
      "SESSION_MISSING",
      "SESSION_INVALID",
      "SESSION_NOT_FOUND",
      "SESSION_EXPIRED",
    ];

    for (const code of errors) {
      await t.test(code, () =>
        assertTranslatedError({
          code,
          status: 401,
          message: "Ta session n’est plus valide. Une nouvelle session va être créée.",
          recovery: "new-session",
        }),
      );
    }
  });

  it("traduit les limites de session, quotidiennes et par adresse", async (t) => {
    const errors = [
      {
        code: "SESSION_QUESTION_LIMIT",
        status: 429,
        message: "Limite de questions de la session atteinte.",
      },
      {
        code: "DAILY_LLM_LIMIT",
        status: 429,
        message: "Plafond quotidien de la démo atteint. Réessaie demain.",
      },
      {
        code: "IP_RATE_LIMIT_SESSION_CREATE",
        status: 429,
        message: "Trop de tentatives depuis ton adresse. Réessaie dans quelques minutes.",
      },
      {
        code: "IP_RATE_LIMIT_DOCUMENT_UPLOAD",
        status: 429,
        message: "Trop de tentatives depuis ton adresse. Réessaie dans quelques minutes.",
      },
    ];

    for (const error of errors) {
      await t.test(error.code, () =>
        assertTranslatedError({ ...error, recovery: "none" }),
      );
    }
  });

  it("traduit les erreurs de fichiers et de documents PDF", async (t) => {
    const errors = [
      { code: "FILE_MISSING", status: 400, message: "Choisis le fichier PDF à envoyer." },
      { code: "FILE_TOO_LARGE", status: 413, message: "Fichier trop gros (4 Mo maximum)." },
      { code: "FILE_NOT_PDF", status: 415, message: "Le fichier doit être un PDF." },
      {
        code: "SESSION_DOCUMENT_LIMIT",
        status: 403,
        message: "Limite de documents de la session atteinte.",
      },
      { code: "PDF_TOO_MANY_PAGES", status: 422, message: "PDF trop long (15 pages maximum)." },
      { code: "PDF_NO_TEXT", status: 422, message: "PDF scanné sans texte détectable." },
      {
        code: "PDF_UNREADABLE",
        status: 422,
        message: "PDF illisible. Vérifie le fichier puis réessaie.",
      },
    ];

    for (const error of errors) {
      await t.test(error.code, () =>
        assertTranslatedError({ ...error, recovery: "none" }),
      );
    }
  });

  it("traduit les erreurs de question et d’accès au document", async (t) => {
    const errors = [
      { code: "QUESTION_EMPTY", status: 400, message: "Saisis une question." },
      {
        code: "QUESTION_TOO_LONG",
        status: 400,
        message: "Question trop longue (500 caractères maximum).",
      },
      {
        code: "DOCUMENT_INVALID",
        status: 400,
        message: "Identifiant de document invalide.",
      },
      { code: "DOCUMENT_NOT_FOUND", status: 404, message: "Document introuvable." },
      {
        code: "DOCUMENT_FORBIDDEN",
        status: 403,
        message: "Tu n’as pas accès à ce document.",
      },
    ];

    for (const error of errors) {
      await t.test(error.code, () =>
        assertTranslatedError({ ...error, recovery: "none" }),
      );
    }
  });

  it("marque comme réessayables les erreurs de service prévues", async (t) => {
    const errors = [
      {
        code: "LLM_UNAVAILABLE",
        status: 503,
        message: "Service de réponse indisponible. Réessaie.",
      },
      {
        code: "LLM_RATE_LIMITED",
        status: 429,
        message: "Service de réponse saturé. Réessaie dans un instant.",
      },
      { code: "INTERNAL_ERROR", status: 500, message: "Erreur interne. Réessaie." },
    ];

    for (const error of errors) {
      await t.test(error.code, () =>
        assertTranslatedError({ ...error, recovery: "retry" }),
      );
    }
  });

  it("recrée la session et rejoue une fois pour les quatre codes de session", async (t) => {
    const sessionCodes = [
      "SESSION_MISSING",
      "SESSION_INVALID",
      "SESSION_NOT_FOUND",
      "SESSION_EXPIRED",
    ];

    for (const code of sessionCodes) {
      await t.test(code, async () => {
        setSessionId("old-session");
        const calls = [];
        globalThis.fetch = async (url, init) => {
          const call = { url: String(url), init };
          calls.push(call);

          if (call.url.endsWith("/sessions")) {
            return response(
              {
                sessionId: "fresh-session",
                remainingQuestions: 10,
                expiresAt: "2026-12-17T00:00:00.000Z",
              },
              201,
            );
          }

          const questionCalls = calls.filter((item) => item.url.endsWith("/questions"));
          if (questionCalls.length === 1) {
            return response(
              { statusCode: 401, code, message: "Session invalide" },
              401,
            );
          }
          return response({ answer: "Réponse", sources: [], remainingQuestions: 9 }, 201);
        };

        const result = await askQuestion({
          documentId: "a1b2c3d4-e5f6-4789-8abc-0123456789ab",
          question: "Question de test",
        });
        const questionCalls = calls.filter((call) => call.url.endsWith("/questions"));

        assert.equal(result.answer, "Réponse");
        assert.equal(questionCalls.length, 2);
        assert.equal(questionCalls[0].init.headers["X-Session-Id"], "old-session");
        assert.equal(questionCalls[1].init.headers["X-Session-Id"], "fresh-session");
        assert.equal(calls.filter((call) => call.url.endsWith("/sessions")).length, 1);
      });
    }
  });

  it("affiche la progression réelle puis l’étape de traitement de l’upload", async () => {
    setSessionId("upload-session");
    configureFakeXhr((xhr) => {
      queueMicrotask(() => {
        xhr.upload.onprogress({ lengthComputable: true, loaded: 25, total: 100 });
        xhr.upload.onload();
        xhr.complete(201, {
          id: "document-1",
          title: "test",
          isExample: false,
          pageCount: 1,
          createdAt: "2026-12-19T10:00:00.000Z",
          chunkCount: 1,
        });
      });
    });
    const progress = [];

    await uploadDocument(
      new File(["contenu"], "test.pdf", { type: "application/pdf" }),
      (value) => progress.push(value),
    );

    const xhr = FakeXMLHttpRequest.requests[0];
    assert.equal(xhr.method, "POST");
    assert.equal(xhr.url, "https://api.example.test/documents");
    assert.equal(xhr.headers["X-Session-Id"], "upload-session");
    assert.equal(xhr.timeout, 60_000);
    assert.equal(xhr.body.get("file").name, "test.pdf");
    assert.deepEqual(progress, [
      { phase: "uploading", loaded: 25, total: 100, percentage: 25 },
      { phase: "processing", loaded: 7, total: 7, percentage: 100 },
    ]);
  });

  it("lit et traduit le JSON des réponses HTTP XHR 4xx et 5xx", async (t) => {
    const errors = [
      {
        status: 413,
        code: "FILE_TOO_LARGE",
        message: "Fichier trop gros (4 Mo maximum).",
        recovery: "none",
      },
      {
        status: 415,
        code: "FILE_NOT_PDF",
        message: "Le fichier doit être un PDF.",
        recovery: "none",
      },
      {
        status: 422,
        code: "PDF_NO_TEXT",
        message: "PDF scanné sans texte détectable.",
        recovery: "none",
      },
      {
        status: 503,
        code: "LLM_UNAVAILABLE",
        message: "Service de réponse indisponible. Réessaie.",
        recovery: "retry",
      },
    ];

    for (const item of errors) {
      await t.test(`${item.status} ${item.code}`, async () => {
        setSessionId("upload-session");
        configureFakeXhr((xhr) => {
          queueMicrotask(() =>
            xhr.complete(item.status, {
              statusCode: item.status,
              message: "Message backend",
              code: item.code,
            }),
          );
        });

        await assert.rejects(
          uploadDocument(new File(["contenu"], "test.pdf")),
          (error) => {
            assert.ok(error instanceof ApiError);
            assert.equal(error.status, item.status);
            assert.equal(error.code, item.code);
            assert.equal(error.message, item.message);
            assert.equal(error.recovery, item.recovery);
            return true;
          },
        );
        assert.equal(
          JSON.parse(FakeXMLHttpRequest.requests[0].responseText).code,
          item.code,
        );
      });
    }
  });

  it("signale un timeout XHR au délai d’envoi configuré", async () => {
    setSessionId("upload-session");
    configureFakeXhr((xhr) => queueMicrotask(() => xhr.ontimeout()));

    await assert.rejects(
      uploadDocument(new File(["contenu"], "slow.pdf")),
      (error) => {
        assert.ok(error instanceof ApiError);
        assert.equal(error.status, 0);
        assert.equal(error.code, "INTERNAL_ERROR");
        assert.equal(
          error.message,
          "Le traitement prend trop de temps, réessaie dans un instant.",
        );
        assert.equal(error.recovery, "retry");
        return true;
      },
    );
    assert.equal(FakeXMLHttpRequest.requests[0].timeout, 60_000);
  });

  it("distingue une erreur réseau XHR du délai dépassé avec le statut 0", async () => {
    for (const event of ["onerror", "status-zero-load"]) {
      await assert.rejects(
        (async () => {
          setSessionId("upload-session");
          configureFakeXhr((xhr) => {
            queueMicrotask(() => {
              if (event === "onerror") {
                xhr.status = 0;
                xhr.onerror();
              } else {
                xhr.complete(0, { message: "private network detail" });
              }
            });
          });
          return uploadDocument(new File(["contenu"], "offline.pdf"));
        })(),
        (error) => {
          assert.ok(error instanceof ApiError);
          assert.equal(error.status, 0);
          assert.equal(error.code, "INTERNAL_ERROR");
          assert.equal(
            error.message,
            "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
          );
          assert.equal(error.recovery, "retry");
          return true;
        },
      );
    }
  });

  it("recrée la session et rejoue une fois l’upload avec son nouvel identifiant", async () => {
    setSessionId("old-upload-session");
    const sessionCalls = [];
    globalThis.fetch = async (url) => {
      sessionCalls.push(String(url));
      return response(
        {
          sessionId: "fresh-upload-session",
          remainingQuestions: 10,
          expiresAt: "2026-12-20T10:00:00.000Z",
        },
        201,
      );
    };
    configureFakeXhr((xhr) => {
      queueMicrotask(() => {
        if (FakeXMLHttpRequest.requests.length === 1) {
          xhr.complete(401, {
            statusCode: 401,
            message: "Session expirée",
            code: "SESSION_EXPIRED",
          });
        } else {
          xhr.complete(201, {
            id: "document-1",
            title: "retry",
            isExample: false,
            pageCount: 1,
            createdAt: "2026-12-19T10:00:00.000Z",
            chunkCount: 1,
          });
        }
      });
    });

    await uploadDocument(new File(["contenu"], "retry.pdf"));

    assert.equal(FakeXMLHttpRequest.requests.length, 2);
    assert.equal(
      FakeXMLHttpRequest.requests[0].headers["X-Session-Id"],
      "old-upload-session",
    );
    assert.equal(
      FakeXMLHttpRequest.requests[1].headers["X-Session-Id"],
      "fresh-upload-session",
    );
    assert.deepEqual(sessionCalls, ["https://api.example.test/sessions"]);
  });

  it("ne recrée pas la session pour les autres codes, y compris les autres 401 et 429", async (t) => {
    const sessionCodes = new Set([
      "SESSION_MISSING",
      "SESSION_INVALID",
      "SESSION_NOT_FOUND",
      "SESSION_EXPIRED",
    ]);
    const errors = [
      ["SESSION_QUESTION_LIMIT", 429],
      ["DAILY_LLM_LIMIT", 429],
      ["IP_RATE_LIMIT_SESSION_CREATE", 429],
      ["IP_RATE_LIMIT_DOCUMENT_UPLOAD", 429],
      ["FILE_MISSING", 400],
      ["FILE_TOO_LARGE", 413],
      ["FILE_NOT_PDF", 415],
      ["SESSION_DOCUMENT_LIMIT", 403],
      ["PDF_TOO_MANY_PAGES", 422],
      ["PDF_NO_TEXT", 422],
      ["PDF_UNREADABLE", 422],
      ["QUESTION_EMPTY", 400],
      ["QUESTION_TOO_LONG", 400],
      ["DOCUMENT_INVALID", 400],
      ["DOCUMENT_NOT_FOUND", 404],
      ["DOCUMENT_FORBIDDEN", 403],
      ["LLM_UNAVAILABLE", 503],
      ["LLM_RATE_LIMITED", 429],
      ["INTERNAL_ERROR", 500],
    ].filter(([code]) => !sessionCodes.has(code));

    for (const [code, status] of errors) {
      await t.test(code, async () => {
        setSessionId("existing-session");
        const calls = [];
        globalThis.fetch = async (url) => {
          calls.push(String(url));
          return response({ statusCode: status, code, message: "Erreur backend" }, status);
        };

        await assert.rejects(
          askQuestion({
            documentId: "a1b2c3d4-e5f6-4789-8abc-0123456789ab",
            question: "Question de test",
          }),
          (error) => error instanceof ApiError && error.code === code,
        );
        assert.equal(calls.length, 1);
        assert.equal(calls.some((url) => url.endsWith("/sessions")), false);
      });
    }
  });

  it("retombe sur un message générique par statut si le code est absent ou inconnu", async (t) => {
    for (const body of [
      { statusCode: 404, message: "Détail backend privé", code: "UNKNOWN_CODE" },
      { statusCode: 429, message: "Détail backend privé" },
    ]) {
      await t.test(String(body.code ?? "sans code"), async () => {
        globalThis.fetch = async () => response(body, body.statusCode);

        await assert.rejects(getHealth(), (error) => {
          assert.ok(error instanceof ApiError);
          assert.equal(error.status, body.statusCode);
          assert.equal(error.code, "INTERNAL_ERROR");
          assert.equal(error.message, body.statusCode === 404
            ? "Ressource introuvable."
            : "Trop de tentatives. Réessaie dans quelques minutes.");
          assert.equal(error.message.includes("privé"), false);
          return true;
        });
      });
    }
  });

  it("ne recrée pas de session pour un code absent ou inconnu sur 401/429", async (t) => {
    const cases = [
      { status: 401, code: "UNKNOWN_401", message: "Ta session n’est plus valide." },
      { status: 401, code: undefined, message: "Ta session n’est plus valide." },
      {
        status: 429,
        code: "UNKNOWN_429",
        message: "Trop de tentatives. Réessaie dans quelques minutes.",
      },
      {
        status: 429,
        code: undefined,
        message: "Trop de tentatives. Réessaie dans quelques minutes.",
      },
    ];

    for (const item of cases) {
      await t.test(`${item.status} ${item.code ?? "sans code"}`, async () => {
        setSessionId("existing-session");
        const calls = [];
        globalThis.fetch = async (url) => {
          calls.push(String(url));
          return response(
            { statusCode: item.status, message: "Message backend", code: item.code },
            item.status,
          );
        };

        await assert.rejects(
          askQuestion({
            documentId: "a1b2c3d4-e5f6-4789-8abc-0123456789ab",
            question: "Question de test",
          }),
          (error) => {
            assert.ok(error instanceof ApiError);
            assert.equal(error.status, item.status);
            assert.equal(error.code, "INTERNAL_ERROR");
            assert.equal(error.message, item.message);
            return true;
          },
        );
        assert.equal(calls.length, 1);
        assert.equal(calls.some((url) => url.endsWith("/sessions")), false);
      });
    }
  });

  it("signale clairement une URL d’API manquante", async () => {
    delete process.env.NEXT_PUBLIC_API_URL;
    globalThis.fetch = async () => assert.fail("fetch ne doit pas être appelé");

    await assert.rejects(getHealth(), {
      name: "ApiError",
      code: "INTERNAL_ERROR",
      recovery: "none",
    });
  });

  it("traduit une coupure réseau en erreur explicite", async () => {
    globalThis.fetch = async () => {
      throw new TypeError("fetch failed");
    };

    await assert.rejects(getHealth(), {
      name: "ApiError",
      code: "INTERNAL_ERROR",
      recovery: "retry",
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
        code: "INTERNAL_ERROR",
        recovery: "retry",
      });
      assert.equal(scheduledDelay, 45_000);
    } finally {
      globalThis.setTimeout = originalSetTimeout;
      globalThis.clearTimeout = originalClearTimeout;
    }
  });
});
