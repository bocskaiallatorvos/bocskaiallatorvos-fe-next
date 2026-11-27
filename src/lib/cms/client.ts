import { CMS_API_URL, CMS_REVALIDATE_SECONDS } from "./config";

/**
 * Alacsony szintű HTTP kliens a WordPress REST API-hoz.
 * Az oldal MINDEN CMS-lekérdezése ezen a függvényen megy keresztül.
 */

const HEADERS: HeadersInit = {
  // A tárhely egyes kéréseket letilt, ha nincs böngészőszerű User-Agent
  "User-Agent": "Mozilla/5.0 (compatible; BocskaiNext/1.0)",
  Accept: "application/json",
};

export class CmsError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "CmsError";
    this.status = status;
  }
}

interface RequestOptions {
  /** Másodperc, amíg a válasz friss marad. `false` = soha nem veszi újra. */
  revalidate?: number | false;
  tags?: string[];
  retries?: number;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function buildUrl(path: string): string {
  return path.startsWith("http") ? path : `${CMS_API_URL}${path}`;
}

async function request(
  path: string,
  { revalidate = CMS_REVALIDATE_SECONDS, tags, retries = 3 }: RequestOptions = {},
): Promise<Response> {
  const url = buildUrl(path);
  let lastError: unknown;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: HEADERS,
        signal: AbortSignal.timeout(30_000),
        next: { revalidate, tags },
      });

      if (res.ok) return res;

      // 4xx hibát nem érdemes újrapróbálni
      if (res.status >= 400 && res.status < 500) {
        throw new CmsError(`HTTP ${res.status} (${url})`, res.status);
      }
      lastError = new CmsError(`HTTP ${res.status} (${url})`, res.status);
    } catch (err) {
      if (err instanceof CmsError && err.status && err.status < 500) throw err;
      lastError = err;
    }

    if (attempt < retries) await sleep(attempt * 1000);
  }

  throw lastError instanceof Error
    ? lastError
    : new CmsError(`Sikertelen CMS lekérés: ${url}`);
}

/** Egyetlen JSON-válasz lekérése. */
export async function cmsFetch<T>(
  path: string,
  options?: RequestOptions,
): Promise<T> {
  const res = await request(path, options);
  return (await res.json()) as T;
}

/**
 * Listavégpont összes oldalának lekérése.
 * A WordPress egy kérésben legfeljebb 100 elemet ad vissza.
 */
export async function cmsFetchAll<T>(
  path: string,
  options?: RequestOptions,
  perPage = 100,
): Promise<T[]> {
  const sep = path.includes("?") ? "&" : "?";
  const all: T[] = [];

  for (let page = 1; ; page++) {
    const res = await request(
      `${path}${sep}per_page=${perPage}&page=${page}`,
      options,
    );
    const items = (await res.json()) as T[];
    if (!Array.isArray(items)) return all;

    all.push(...items);

    const totalPages = Number(res.headers.get("x-wp-totalpages") ?? 0);
    if (totalPages ? page >= totalPages : items.length < perPage) break;
  }

  return all;
}

/** Írási művelet (pl. üzenetküldés) – soha nincs gyorsítótárazva. */
export async function cmsPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "POST",
    headers: { ...HEADERS, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(30_000),
  });

  const text = await res.text();
  let data: unknown = text;
  try {
    data = JSON.parse(text);
  } catch {
    /* nem JSON válasz */
  }

  if (!res.ok) {
    const message =
      typeof data === "object" && data !== null && "message" in data
        ? String((data as { message: unknown }).message)
        : `HTTP ${res.status}`;
    throw new CmsError(message, res.status);
  }

  return data as T;
}
