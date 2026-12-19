"use client";

import { MAX_SESSION_DOCUMENTS, PDF_LIMITS } from "./config.ts";

export type ApiErrorCode =
  | "SESSION_MISSING"
  | "SESSION_INVALID"
  | "SESSION_NOT_FOUND"
  | "SESSION_EXPIRED"
  | "SESSION_QUESTION_LIMIT"
  | "DAILY_LLM_LIMIT"
  | "IP_RATE_LIMIT_SESSION_CREATE"
  | "IP_RATE_LIMIT_DOCUMENT_UPLOAD"
  | "FILE_MISSING"
  | "FILE_TOO_LARGE"
  | "FILE_NOT_PDF"
  | "SESSION_DOCUMENT_LIMIT"
  | "PDF_TOO_MANY_PAGES"
  | "PDF_NO_TEXT"
  | "PDF_UNREADABLE"
  | "QUESTION_EMPTY"
  | "QUESTION_TOO_LONG"
  | "DOCUMENT_INVALID"
  | "DOCUMENT_NOT_FOUND"
  | "DOCUMENT_FORBIDDEN"
  | "LLM_UNAVAILABLE"
  | "LLM_RATE_LIMITED"
  | "INTERNAL_ERROR";

interface ApiErrorTranslation {
  message: string | (() => string);
  recovery: "new-session" | "retry" | "none";
}

const API_ERROR_TRANSLATIONS: Record<ApiErrorCode, ApiErrorTranslation> = {
  SESSION_MISSING: {
    message: "Ta session n’est plus valide. Une nouvelle session va être créée.",
    recovery: "new-session",
  },
  SESSION_INVALID: {
    message: "Ta session n’est plus valide. Une nouvelle session va être créée.",
    recovery: "new-session",
  },
  SESSION_NOT_FOUND: {
    message: "Ta session n’est plus valide. Une nouvelle session va être créée.",
    recovery: "new-session",
  },
  SESSION_EXPIRED: {
    message: "Ta session n’est plus valide. Une nouvelle session va être créée.",
    recovery: "new-session",
  },
  SESSION_QUESTION_LIMIT: {
    message: "Limite de questions de la session atteinte.",
    recovery: "none",
  },
  DAILY_LLM_LIMIT: {
    message: "Plafond quotidien de la démo atteint. Réessaie demain.",
    recovery: "none",
  },
  IP_RATE_LIMIT_SESSION_CREATE: {
    message: "Trop de tentatives depuis ton adresse. Réessaie dans quelques minutes.",
    recovery: "none",
  },
  IP_RATE_LIMIT_DOCUMENT_UPLOAD: {
    message: "Trop de tentatives depuis ton adresse. Réessaie dans quelques minutes.",
    recovery: "none",
  },
  FILE_MISSING: {
    message: "Choisis le fichier PDF à envoyer.",
    recovery: "none",
  },
  FILE_TOO_LARGE: {
    message: () => `Fichier trop gros (${PDF_LIMITS.maxSizeLabel} maximum).`,
    recovery: "none",
  },
  FILE_NOT_PDF: {
    message: "Le fichier doit être un PDF.",
    recovery: "none",
  },
  SESSION_DOCUMENT_LIMIT: {
    message: "Limite de documents de la session atteinte.",
    recovery: "none",
  },
  PDF_TOO_MANY_PAGES: {
    message: () => `PDF trop long (${PDF_LIMITS.maxPages} pages maximum).`,
    recovery: "none",
  },
  PDF_NO_TEXT: {
    message: "PDF scanné sans texte détectable.",
    recovery: "none",
  },
  PDF_UNREADABLE: {
    message: "PDF illisible. Vérifie le fichier puis réessaie.",
    recovery: "none",
  },
  QUESTION_EMPTY: {
    message: "Saisis une question.",
    recovery: "none",
  },
  QUESTION_TOO_LONG: {
    message: "Question trop longue (500 caractères maximum).",
    recovery: "none",
  },
  DOCUMENT_INVALID: {
    message: "Identifiant de document invalide.",
    recovery: "none",
  },
  DOCUMENT_NOT_FOUND: {
    message: "Document introuvable.",
    recovery: "none",
  },
  DOCUMENT_FORBIDDEN: {
    message: "Tu n’as pas accès à ce document.",
    recovery: "none",
  },
  LLM_UNAVAILABLE: {
    message: "Service de réponse indisponible. Réessaie.",
    recovery: "retry",
  },
  LLM_RATE_LIMITED: {
    message: "Service de réponse saturé. Réessaie dans un instant.",
    recovery: "retry",
  },
  INTERNAL_ERROR: {
    message: "Erreur interne. Réessaie.",
    recovery: "retry",
  },
};

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly recovery: "new-session" | "retry" | "none";

  constructor(
    status: number,
    message: string,
    code: ApiErrorCode,
    recovery = API_ERROR_TRANSLATIONS[code].recovery,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.recovery = recovery;
  }
}

export function apiErrorFromUnknown(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  const translation = API_ERROR_TRANSLATIONS.INTERNAL_ERROR;
  const message =
    typeof translation.message === "function"
      ? translation.message()
      : translation.message;
  return new ApiError(500, message, "INTERNAL_ERROR", translation.recovery);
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

export function getRemainingDocumentCount(
  documents: readonly DocumentView[],
): number {
  const uploadedCount = documents.filter((document) => !document.isExample).length;
  return Math.max(0, MAX_SESSION_DOCUMENTS - uploadedCount);
}

export interface UploadedDocumentView extends DocumentView {
  chunkCount: number;
}

export interface UploadProgress {
  phase: "uploading" | "processing";
  loaded: number;
  total: number | null;
  percentage: number | null;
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
      "INTERNAL_ERROR",
      "none",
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
        "INTERNAL_ERROR",
      );
    }

    throw new ApiError(
      0,
      "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
      "INTERNAL_ERROR",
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

function isApiErrorCode(code: unknown): code is ApiErrorCode {
  return (
    typeof code === "string" &&
    Object.prototype.hasOwnProperty.call(API_ERROR_TRANSLATIONS, code)
  );
}

function genericMessageForStatus(status: number): string {
  switch (status) {
    case 400:
      return "La requête est invalide. Vérifie les informations.";
    case 401:
      return "Ta session n’est plus valide.";
    case 403:
      return "Tu n’as pas accès à cette ressource.";
    case 404:
      return "Ressource introuvable.";
    case 413:
      return `Fichier trop gros (${PDF_LIMITS.maxSizeLabel} maximum).`;
    case 415:
      return "Le fichier doit être un PDF.";
    case 422:
      return "Le document n’a pas pu être traité.";
    case 429:
      return "Trop de tentatives. Réessaie dans quelques minutes.";
    case 503:
      return "Service temporairement indisponible. Réessaie.";
    default:
      return "Erreur interne. Réessaie.";
  }
}

function genericRecoveryForStatus(status: number): ApiError["recovery"] {
  if (status === 401) return "none";
  if (status === 0 || status === 429 || status === 500 || status === 503) return "retry";
  return "none";
}

function toApiError(status: number, body: unknown): ApiError {
  const rawCode =
    typeof body === "object" && body !== null && "code" in body
      ? body.code
      : undefined;

  if (!isApiErrorCode(rawCode)) {
    return new ApiError(
      status,
      genericMessageForStatus(status),
      "INTERNAL_ERROR",
      genericRecoveryForStatus(status),
    );
  }

  const translation = API_ERROR_TRANSLATIONS[rawCode];
  const message =
    typeof translation.message === "function"
      ? translation.message()
      : translation.message;
  return new ApiError(status, message, rawCode, translation.recovery);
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
    throw new ApiError(response.status, "La réponse du serveur est invalide.", "INTERNAL_ERROR");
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
    if (!(error instanceof ApiError) || error.recovery !== "new-session") throw error;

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

export function uploadDocument(
  file: File,
  onProgress?: (progress: UploadProgress) => void,
): Promise<UploadedDocumentView> {
  return requestWithSession((sessionId) =>
    uploadWithProgress(file, sessionId, onProgress),
  );
}

function uploadWithProgress(
  file: File,
  sessionId: string,
  onProgress?: (progress: UploadProgress) => void,
): Promise<UploadedDocumentView> {
  const url = `${getApiBaseUrl()}/documents`;
  const body = new FormData();
  body.append("file", file);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.timeout = UPLOAD_TIMEOUT_MS;
    xhr.setRequestHeader("X-Session-Id", sessionId);

    xhr.upload.onprogress = (event) => {
      onProgress?.({
        phase: "uploading",
        loaded: event.loaded,
        total: event.lengthComputable ? event.total : null,
        percentage: event.lengthComputable
          ? Math.round((event.loaded / event.total) * 100)
          : null,
      });
    };
    xhr.upload.onload = () => {
      onProgress?.({
        phase: "processing",
        loaded: file.size,
        total: file.size,
        percentage: 100,
      });
    };
    xhr.onload = () => {
      if (xhr.status === 0) {
        reject(uploadNetworkError());
        return;
      }

      let responseBody: unknown;
      try {
        responseBody = JSON.parse(xhr.responseText);
      } catch {
        responseBody = undefined;
      }

      if (xhr.status < 200 || xhr.status >= 300) {
        reject(toApiError(xhr.status, responseBody));
      } else if (responseBody === undefined) {
        reject(
          new ApiError(
            xhr.status,
            "La réponse du serveur est invalide.",
            "INTERNAL_ERROR",
          ),
        );
      } else {
        resolve(responseBody as UploadedDocumentView);
      }
    };
    xhr.onerror = () => reject(uploadNetworkError());
    xhr.ontimeout = () => {
      reject(
        new ApiError(
          0,
          "Le traitement prend trop de temps, réessaie dans un instant.",
          "INTERNAL_ERROR",
        ),
      );
    };
    xhr.onabort = () => {
      reject(
        new ApiError(0, "L’envoi a été interrompu.", "INTERNAL_ERROR", "none"),
      );
    };
    xhr.send(body);
  });
}

function uploadNetworkError(): ApiError {
  return new ApiError(
    0,
    "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
    "INTERNAL_ERROR",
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
