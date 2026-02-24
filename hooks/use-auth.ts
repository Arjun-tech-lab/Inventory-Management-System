'use client';

import { useEffect, useState } from 'react';

export function useAuth() {
  const [role, setRole] = useState<'ADMIN' | 'STAFF' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    const storedToken = localStorage.getItem('token');

    if (storedRole && storedToken) {
      setRole(storedRole as 'ADMIN' | 'STAFF');
    } else {
      setRole(null);
    }

    setLoading(false);
  }, []);

  return {
    role,
    loading,
  };
}