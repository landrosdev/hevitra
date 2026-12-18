"use client";

import { PDF_LIMITS } from "./config.ts";

export type ApiErrorCode =
  | "CONFIGURATION_ERROR"
  | "SESSION_EXPIRED"
  | "SESSION_QUESTION_LIMIT"
  | "DAILY_DEMO_LIMIT"
  | "IP_RATE_LIMIT"
  | "FILE_TOO_LARGE"
  | "TOO_MANY_PAGES"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "INVALID_RESPONSE"
  | "API_ERROR";

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;

  constructor(status: number, message: string, code: ApiErrorCode) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export interface HealthResponse {
  status: "ok";
  uptime: number;
  timestamp: string;
}

export interface SessionView {
  sessionId: string;
  remainingQuestions: number;
  expiresAt: string;
}

export interface DocumentView {
  id: string;
  title: string;
  isExample: boolean;
  pageCount: number | null;
  createdAt: string;
}

export interface UploadedDocumentView extends DocumentView {
  chunkCount: number;
}

export interface QuestionSource {
  number: number;
  page: number | null;
  excerpt: string;
}

export interface AskQuestionInput {
  documentId: string;
  question: string;
}

export interface AskQuestionResponse {
  answer: string;
  sources: QuestionSource[];
  remainingQuestions: number;
}

const SESSION_STORAGE_KEY = "hevitra.sessionId";
const QUESTION_TIMEOUT_MS = 45_000;
const UPLOAD_TIMEOUT_MS = 60_000;
let volatileSessionId: string | null = null;

function getApiBaseUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!configuredUrl) {
    throw new ApiError(
      0,
      "La variable NEXT_PUBLIC_API_URL est absente. Configurez l’URL de l’API avant de démarrer Hevitra.",
      "CONFIGURATION_ERROR",
    );
  }

  return configuredUrl.replace(/\/+$/, "");
}

function readSessionId(): string | null {
  if (typeof window === "undefined") return volatileSessionId;

  try {
    volatileSessionId = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return volatileSessionId;
  } catch {
    return volatileSessionId;
  }
}

function writeSessionId(sessionId: string): void {
  volatileSessionId = sessionId;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, sessionId);
  } catch {
    volatileSessionId = sessionId;
  }
}

function clearSessionId(): void {
  volatileSessionId = null;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    volatileSessionId = null;
  }
}

async function fetchWithTimeout(
  path: string,
  init: RequestInit,
  timeoutMs = QUESTION_TIMEOUT_MS,
): Promise<Response> {
  const url = `${getApiBaseUrl()}${path}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiError(
        0,
        "La requête a dépassé le délai autorisé. Réessayez.",
        "TIMEOUT",
      );
    }

    throw new ApiError(
      0,
      "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
      "NETWORK_ERROR",
    );
  } finally {
    clearTimeout(timeout);
  }
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

function messageFromBody(body: unknown): string {
  if (typeof body !== "object" || body === null || !("message" in body)) {
    return "";
  }

  const message = body.message;
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.filter((item) => typeof item === "string").join(". ");
  return "";
}

function toApiError(status: number, body: unknown): ApiError {
  const apiMessage = messageFromBody(body);
  const normalizedMessage = apiMessage.toLocaleLowerCase("fr");

  if (status === 401 && normalizedMessage.includes("session inconnue ou expirée")) {
    return new ApiError(
      status,
      "Votre session a expiré. Une nouvelle session va être créée.",
      "SESSION_EXPIRED",
    );
  }

  if (status === 429 && normalizedMessage.includes("questions atteinte pour cette session")) {
    return new ApiError(
      status,
      "Vous avez atteint la limite de questions de cette session.",
      "SESSION_QUESTION_LIMIT",
    );
  }

  if (status === 429 && normalizedMessage.includes("limite quotidienne de la démo")) {
    return new ApiError(
      status,
      "Le plafond quotidien de la démonstration est atteint. Réessayez demain.",
      "DAILY_DEMO_LIMIT",
    );
  }

  if (status === 429 && normalizedMessage.includes("depuis cette ip")) {
    return new ApiError(
      status,
      "Trop de requêtes ont été envoyées depuis cette adresse. Réessayez dans quelques minutes.",
      "IP_RATE_LIMIT",
    );
  }

  if (status === 413) {
    return new ApiError(
      status,
      `Le fichier dépasse la taille maximale autorisée de ${PDF_LIMITS.maxSizeLabel}.`,
      "FILE_TOO_LARGE",
    );
  }

  if (status === 422 && normalizedMessage.includes("maximum est de") && normalizedMessage.includes("pages")) {
    return new ApiError(
      status,
      `Ce PDF dépasse la limite de ${PDF_LIMITS.maxPages} pages.`,
      "TOO_MANY_PAGES",
    );
  }

  return new ApiError(
    status,
    apiMessage || "La requête n’a pas pu aboutir. Réessayez.",
    "API_ERROR",
  );
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  timeoutMs = QUESTION_TIMEOUT_MS,
): Promise<T> {
  const response = await fetchWithTimeout(path, init, timeoutMs);
  const body = await readJson(response);

  if (!response.ok) throw toApiError(response.status, body);
  if (body === undefined) {
    throw new ApiError(response.status, "La réponse du serveur est invalide.", "INVALID_RESPONSE");
  }

  return body as T;
}

function jsonRequest(method: "POST", body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

async function getOrCreateSessionId(): Promise<string> {
  const storedSessionId = readSessionId();
  if (storedSessionId) return storedSessionId;

  return (await createSession()).sessionId;
}

async function requestWithSession<T>(
  makeRequest: (sessionId: string) => Promise<T>,
): Promise<T> {
  const sessionId = await getOrCreateSessionId();

  try {
    return await makeRequest(sessionId);
  } catch (error) {
    if (!(error instanceof ApiError) || error.code !== "SESSION_EXPIRED") throw error;

    clearSessionId();
    const newSession = await createSession();
    return makeRequest(newSession.sessionId);
  }
}

export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>("/health");
}

export async function createSession(): Promise<SessionView> {
  const session = await request<SessionView>("/sessions", { method: "POST" });
  writeSessionId(session.sessionId);
  return session;
}

export function getCurrentSession(): Promise<SessionView> {
  return requestWithSession((sessionId) =>
    request<SessionView>("/sessions/current", {
      headers: { "X-Session-Id": sessionId },
    }),
  );
}

export function listDocuments(): Promise<DocumentView[]> {
  return requestWithSession((sessionId) =>
    request<DocumentView[]>("/documents", {
      headers: { "X-Session-Id": sessionId },
    }),
  );
}

export function uploadDocument(file: File): Promise<UploadedDocumentView> {
  const body = new FormData();
  body.append("file", file);

  return requestWithSession((sessionId) =>
    request<UploadedDocumentView>(
      "/documents",
      {
        method: "POST",
        headers: { "X-Session-Id": sessionId },
        body,
      },
      UPLOAD_TIMEOUT_MS,
    ),
  );
}

export function askQuestion(input: AskQuestionInput): Promise<AskQuestionResponse> {
  return requestWithSession((sessionId) =>
    request<AskQuestionResponse>(
      "/questions",
      {
        ...jsonRequest("POST", input),
        headers: {
          "Content-Type": "application/json",
          "X-Session-Id": sessionId,
        },
      },
      QUESTION_TIMEOUT_MS,
    ),
  );
}
