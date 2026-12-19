import React, { useState, useEffect } from 'react';
import { PublicReviewPage } from './pages/PublicReviewPage';
import { AdminReviewsPage } from './pages/AdminReviewsPage';

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const isAdminView = currentPath.startsWith('/admin');

  return (
    <div className="relative">
      {isAdminView ? <AdminReviewsPage /> : <PublicReviewPage />}
    </div>
  );
};

export default App;
