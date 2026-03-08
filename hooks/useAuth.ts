
import { useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'manager';
  company: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const timer = setTimeout(() => {
      setUser({
        id: '1',
        name: 'Ahmed Al Mansoori',
        email: 'ahmed@dubairealty.ae',
        role: 'owner',
        company: 'Dubai Prestige Realty'
      });
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return { user, loading, login: () => {}, logout: () => {} };
};
