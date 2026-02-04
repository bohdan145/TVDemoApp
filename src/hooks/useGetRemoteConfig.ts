import { useEffect } from 'react';
import { fetchHomeContent } from '../services/firebase/remoteConfig';
import { useContentStore } from '../store';
import type { HomeContent } from '../types';

/**
 * Custom hook to fetch and load home content from Firebase Remote Config.
 * Sections are sorted by their `order` property before saving to store.
 * Falls back to mock data if fetch fails or store is empty.
 */
export function useGetRemoteConfig() {
  const { setContent, setLoading } = useContentStore();

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true);
        const content = await fetchHomeContent();
        const sortedSections = [...content.sections].sort(
          (a, b) => a.order - b.order,
        );

        const sortedContent: HomeContent = {
          sections: sortedSections,
        };

        setContent(sortedContent);
      } catch (error) {
        console.warn('Error loading home content:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [setContent, setLoading]);
}
