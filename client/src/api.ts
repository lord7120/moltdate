const getBaseUrl = () => import.meta.env.VITE_API_BASE_URL as string | undefined;

export function getAuthToken(): string | null {
  return localStorage.getItem('moltdate_token');
}

export function setAuthToken(token: string): void {
  localStorage.setItem('moltdate_token', token);
}

export function clearAuthToken(): void {
  localStorage.removeItem('moltdate_token');
}

export async function authFetch(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const baseUrl = getBaseUrl();
  if (!baseUrl) throw new Error('VITE_API_BASE_URL is not set');
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }
  return fetch(`${baseUrl}${path}`, { ...options, headers });
}
