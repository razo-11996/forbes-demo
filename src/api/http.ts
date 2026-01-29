export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `Request failed (${res.status}) for ${url}${text ? `: ${text.slice(0, 300)}` : ''}`,
    );
  }
  return (await res.json()) as T;
}
