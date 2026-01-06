
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Page = 'home' | 'booking' | 'services' | 'about' | 'blog' | 'lead-capture';

interface NavigationContextType {
  currentPage: Page;
  previousPage: Page;
  navigateTo: (page: Page) => void;
  refreshKey: number;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [previousPage, setPreviousPage] = useState<Page>('home');
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const navigateTo = (page: Page) => {
    // scroll to top immediately when switching views
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    if (currentPage !== page) {
      setPreviousPage(currentPage);
    }
    
    setCurrentPage(page);
    // Increment key to force remount of the page component, resetting its internal state
    setRefreshKey(prev => prev + 1);
  };

  return (
    <NavigationContext.Provider value={{ currentPage, previousPage, navigateTo, refreshKey }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
