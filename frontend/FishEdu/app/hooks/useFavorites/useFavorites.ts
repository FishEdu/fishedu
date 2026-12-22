import {
  useCallback,
  useRef,
  useState,
} from "react";

import { useFocusEffect } from "expo-router";
import { Alert } from "react-native";
import { useNetworkState } from "expo-network";

import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import {
  emptyFavorites,
  getCachedFavorites,
  loadFavoritesWithDetails,
  setFavorite,
  subscribeFavorites,
} from "@/app/services/favorites";

import type {
  FavoriteItem,
  FavoriteKind,
} from "@/app/services/favorites";

export function useFavorites() {
  const { languageCode } = useLanguage();
  const networkState = useNetworkState();

  const [favorites, setFavorites] = useState(emptyFavorites);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);

  const busy = useRef(new Set<string>());
  const reload = useRef<() => void>(() => {});

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const load = async () => {
        setLoading(true);

        try {
          const loaded = await loadFavoritesWithDetails(
            languageCode,
            networkState.isConnected ?? undefined
          );

          if (active) {
            setFavorites(loaded);
            setReady(true);
            setError(false);
          }
        } catch (error) {
          console.error(
            "[Favorites] Błąd odczytu lokalnych danych:",
            error
          );

          if (active) {
            setReady(false);
            setError(true);
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      };

      reload.current = () => {
        void load();
      };

      const unsubscribe = subscribeFavorites(() => {
        reload.current();
      });

      void load();

      return () => {
        active = false;
        unsubscribe();
        reload.current = () => {};
      };
    }, [languageCode, networkState.isConnected])
  );

  const toggleFavorite = async (
    kind: FavoriteKind,
    id: number,
    item?: FavoriteItem
  ) => {
    const key = `${kind}:${id}`;

    if (busy.current.has(key)) return;

    if (!ready) {
      Alert.alert(
        languageCode === "pl" ? "Ulubione" : "Favorites",
        languageCode === "pl"
          ? "Nie udało się odczytać lokalnych danych."
          : "Could not read local favorites."
      );

      return;
    }

    busy.current.add(key);

    const ids =
      kind === "fish"
        ? favorites.fish_ids
        : favorites.material_ids;

    const saved = !ids.includes(id);

    try {
      await setFavorite(
        kind,
        id,
        saved,
        languageCode,
        item
      );

      const updated = await getCachedFavorites(languageCode);

      setFavorites(updated);
    } catch (error) {
      console.error("[Favorites] Błąd zapisu:", error);

      Alert.alert(
        languageCode === "pl" ? "Błąd zapisu" : "Save error",
        languageCode === "pl"
          ? "Nie udało się zapisać ulubionych na urządzeniu."
          : "Could not save favorites on this device."
      );
    } finally {
      busy.current.delete(key);
    }
  };

  return {
    favorites,
    loading,
    error,
    ready,
    toggleFavorite,
    refresh: () => reload.current(),
  };
}