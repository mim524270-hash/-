import React, { createContext, useContext, useState, useEffect } from 'react';

interface SavedSpotsContextType {
  savedIds: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  clearSaved: () => void;
  count: number;
}

const SavedSpotsContext = createContext<SavedSpotsContextType | undefined>(undefined);

export const SavedSpotsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('jeddah_plus_saved');
      if (stored) {
        setSavedIds(JSON.parse(stored));
      } else {
        // Default with 2 top spots pre-saved for delightful first experience
        setSavedIds(['al-balad-historic', 'jeddah-waterfront']);
      }
    } catch {
      setSavedIds(['al-balad-historic', 'jeddah-waterfront']);
    }
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
      try {
        localStorage.setItem('jeddah_plus_saved', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isSaved = (id: string) => savedIds.includes(id);

  const clearSaved = () => {
    setSavedIds([]);
    try {
      localStorage.removeItem('jeddah_plus_saved');
    } catch {
      // ignore
    }
  };

  return (
    <SavedSpotsContext.Provider
      value={{
        savedIds,
        toggleSave,
        isSaved,
        clearSaved,
        count: savedIds.length,
      }}
    >
      {children}
    </SavedSpotsContext.Provider>
  );
};

export const useSavedSpots = () => {
  const context = useContext(SavedSpotsContext);
  if (!context) {
    throw new Error('useSavedSpots must be used within a SavedSpotsProvider');
  }
  return context;
};
