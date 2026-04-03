import { useState, useEffect, useCallback } from 'react';

export function useStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chrome.storage.sync.get(key, (result) => {
      if (result[key] !== undefined) {
        setValue(result[key] as T);
      }
      setLoading(false);
    });

    const handleChange = (changes: Record<string, chrome.storage.StorageChange>, area: string) => {
      if (area === 'sync' && changes[key]) {
        setValue((changes[key].newValue as T) ?? defaultValue);
      }
    };
    chrome.storage.onChanged.addListener(handleChange);
    return () => chrome.storage.onChanged.removeListener(handleChange);
  }, [key, defaultValue]);

  const save = useCallback((newValue: T) => {
    setValue(newValue);
    chrome.storage.sync.set({ [key]: newValue }, () => {
      if (chrome.runtime.lastError) {
        console.error(`Storage save failed for "${key}":`, chrome.runtime.lastError.message);
      }
    });
  }, [key]);

  return [value, save, loading] as const;
}
