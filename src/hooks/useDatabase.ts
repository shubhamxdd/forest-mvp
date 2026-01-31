import { useState, useEffect } from 'react';
import { initDatabase } from '../services/database/schema';

export const useDatabase = () => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await initDatabase();
        setIsReady(true);
      } catch (err) {
        setError(err as Error);
        console.error('Database initialization error:', err);
      }
    };

    init();
  }, []);

  return { isReady, error };
};
