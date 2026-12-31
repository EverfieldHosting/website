import { useCallback, useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api';

// Loads the current session from the backend (HttpOnly cookie based).
// status: 'loading' | 'authenticated' | 'anonymous'
export default function useAuth() {
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const data = await apiGet('/v1/auth/me');
      setUser(data.id ? data : null);
      setStatus('authenticated');
    } catch {
      setUser(null);
      setStatus('anonymous');
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const logout = useCallback(async () => {
    try {
      await apiPost('/v1/auth/logout');
    } catch {
      // ignore; clear local state regardless
    }
    setUser(null);
    setStatus('anonymous');
  }, []);

  return { status, user, refresh, logout };
}
