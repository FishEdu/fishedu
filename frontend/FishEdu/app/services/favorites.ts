import AsyncStorage from "@react-native-async-storage/async-storage";

import { FishGetResponse } from "@/app/api/fish";
import { EducationMaterial } from "@/app/api/education";

import {
  getOfflineFavorites,
  saveFavoriteOffline,
} from "./favoritesOffline";

export type FavoriteKind = "fish" | "material";

export type FavoriteItem =
  | FishGetResponse
  | EducationMaterial;

export type Favorites = {
  fish_ids: number[];
  material_ids: number[];
  fish: FishGetResponse[];
  materials: EducationMaterial[];
};

type FavoriteDetailsCache = {
  fish: FishGetResponse[];
  materials: EducationMaterial[];
};

export const emptyFavorites: Favorites = {
  fish_ids: [],
  material_ids: [],
  fish: [],
  materials: [],
};

const listeners = new Set<() => void>();

function notifyFavorites() {
  listeners.forEach(listener => listener());
}

export function subscribeFavorites(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function detailsKey(language: string) {
  return `@fishedu/favorites/details:v1:${language}`;
}

async function getDetailsCache(
  language: string
): Promise<FavoriteDetailsCache> {
  const raw = await AsyncStorage.getItem(detailsKey(language));

  if (!raw) {
    return {
      fish: [],
      materials: [],
    };
  }

  try {
    const parsed = JSON.parse(raw);

    return {
      fish: Array.isArray(parsed.fish)
        ? parsed.fish
        : [],

      materials: Array.isArray(parsed.materials)
        ? parsed.materials
        : [],
    };
  } catch {
    return {
      fish: [],
      materials: [],
    };
  }
}

async function saveFavoriteDetails(
  kind: FavoriteKind,
  item: FavoriteItem,
  language: string
) {
  const details = await getDetailsCache(language);

  if (kind === "fish") {
    const fishItem = item as FishGetResponse;

    details.fish = [
      ...details.fish.filter(
        value => value.id !== fishItem.id
      ),
      fishItem,
    ];
  } else {
    const materialItem = item as EducationMaterial;

    details.materials = [
      ...details.materials.filter(
        value => value.id !== materialItem.id
      ),
      materialItem,
    ];
  }

  await AsyncStorage.setItem(
    detailsKey(language),
    JSON.stringify(details)
  );
}

async function removeFavoriteDetails(
  kind: FavoriteKind,
  id: number,
  language: string
) {
  const details = await getDetailsCache(language);

  if (kind === "fish") {
    details.fish = details.fish.filter(
      item => item.id !== id
    );
  } else {
    details.materials = details.materials.filter(
      item => item.id !== id
    );
  }

  await AsyncStorage.setItem(
    detailsKey(language),
    JSON.stringify(details)
  );
}

export async function getCachedFavorites(
  language: string
): Promise<Favorites> {
  const [local, details] = await Promise.all([
    getOfflineFavorites(),
    getDetailsCache(language),
  ]);

  return {
    fish_ids: local.fish_ids,
    material_ids: local.material_ids,

    fish: details.fish.filter(item =>
      local.fish_ids.includes(item.id)
    ),

    materials: details.materials.filter(item =>
      local.material_ids.includes(item.id)
    ),
  };
}

export async function fetchFavorites(
  language: string
): Promise<Favorites> {
  return getCachedFavorites(language);
}

export async function setFavorite(
  kind: FavoriteKind,
  id: number,
  saved: boolean,
  language: string = "pl",
  item?: FavoriteItem
): Promise<void> {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("Invalid item ID");
  }

  await saveFavoriteOffline(
    kind,
    id,
    saved
  );

  if (saved && item && item.id === id) {
    await saveFavoriteDetails(
      kind,
      item,
      language
    );
  }

  if (!saved) {
    await removeFavoriteDetails(
      kind,
      id,
      language
    );
  }

  notifyFavorites();
}