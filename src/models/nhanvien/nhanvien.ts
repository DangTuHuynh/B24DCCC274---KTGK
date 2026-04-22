import { useNhanVienStorage } from '@/hooks/useNhanVienStorage';
import { useEffect, useRef } from 'react';

export default () => {
  const storage = useNhanVienStorage();
  const initialLoadRef = useRef(false);
  
  // Load initial data from localStorage (only once)
  useEffect(() => {
    if (!initialLoadRef.current) {
      initialLoadRef.current = true;
      storage.getModel();
    }
  }, []);

  return {
    ...storage,
  };
};

