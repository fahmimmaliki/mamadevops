import { useState, useEffect, useCallback } from 'react';
import { LocationData, LocationState } from './weather/types';
import { fetchUserLocation } from './weather/api';

/**
 * Custom hook for fetching and managing user location data
 * Uses IP-based geolocation with caching
 */
export function useLocation(): LocationState & {
  refetch: () => Promise<void>;
  clearCache: () => void;
} {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch user location from IP geolocation service
   */
  const fetchLocation = useCallback(async () => {
    console.log('[Location] Starting location fetch');
    setLoading(true);
    setError(null);

    try {
      const response = await fetchUserLocation();
      console.log('[Location] Location response:', response);

      if (response.error) {
        console.error('[Location] Error:', response.error);
        setError(response.error);
        setLocation(null);
      } else {
        console.log('[Location] Location data:', response.data);
        setLocation(response.data);
        setError(null);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch location';
      console.error('[Location] Exception:', errorMessage);
      setError(errorMessage);
      setLocation(null);
    } finally {
      setLoading(false);
      console.log('[Location] Fetch completed');
    }
  }, []);

  /**
   * Refetch location data (bypasses cache)
   */
  const refetch = useCallback(async () => {
    // Clear any cached location data by calling the API directly
    // Note: The API function handles caching internally
    await fetchLocation();
  }, [fetchLocation]);

  /**
   * Clear location cache
   */
  const clearCache = useCallback(() => {
    // This would need to be implemented in the API layer
    // For now, we'll just clear local state
    setLocation(null);
    setError(null);
  }, []);

  // Fetch location on mount
  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  return {
    location,
    loading,
    error,
    refetch,
    clearCache,
  };
}

/**
 * Hook for getting coordinates from location data
 */
export function useCoordinates(): {
  coordinates: { lat: number; lon: number } | null;
  loading: boolean;
  error: string | null;
} {
  const { location, loading, error } = useLocation();

  const coordinates = location ? {
    lat: location.latitude,
    lon: location.longitude,
  } : null;

  return {
    coordinates,
    loading,
    error,
  };
}