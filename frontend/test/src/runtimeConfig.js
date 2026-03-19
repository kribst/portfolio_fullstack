let _config = null;

export async function loadRuntimeConfig() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2000);

  try {
    const res = await fetch("/config.json", {
      cache: "no-store",
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`config.json HTTP ${res.status}`);
    }

    _config = await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

export function apiBaseUrl() {
  const url = _config?.API_BASE_URL || "http://127.0.0.1:8000";
  return url.replace(/\/$/, "");
}