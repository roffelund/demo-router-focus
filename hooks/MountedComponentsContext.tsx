import React, { createContext, useContext, useState, useCallback } from 'react';

interface MountedComponent {
  name: string;
  isFocused: boolean;
  mountedAt: number;
}

interface MountedComponentsContextType {
  mountedComponents: MountedComponent[];
  registerComponent: (name: string) => () => void;
  setFocused: (name: string, isFocused: boolean) => void;
}

const MountedComponentsContext = createContext<MountedComponentsContextType | undefined>(undefined);

export function MountedComponentsProvider({ children }: { children: React.ReactNode }) {
  const [mountedComponents, setMountedComponents] = useState<MountedComponent[]>([]);

  const registerComponent = useCallback((name: string) => {
    setMountedComponents((prev) => {
      const exists = prev.some((c) => c.name === name);
      if (exists) return prev;
      return [...prev, { name, isFocused: false, mountedAt: Date.now() }];
    });

    return () => {
      setMountedComponents((prev) => prev.filter((c) => c.name !== name));
    };
  }, []);

  const setFocused = useCallback((name: string, isFocused: boolean) => {
    setMountedComponents((prev) =>
      prev.map((c) => (c.name === name ? { ...c, isFocused } : c))
    );
  }, []);

  return (
    <MountedComponentsContext.Provider value={{ mountedComponents, registerComponent, setFocused }}>
      {children}
    </MountedComponentsContext.Provider>
  );
}

export function useMountedComponents() {
  const context = useContext(MountedComponentsContext);
  if (!context) {
    throw new Error('useMountedComponents must be used within MountedComponentsProvider');
  }
  return context;
}
