import AsyncStorage from "@react-native-async-storage/async-storage";

import type { FishGetResponse } from "@/app/api/fish";
import type { EducationMaterial } from "@/app/api/education";

import { fetchApi } from "@/app/utils/fetch/fetchApi";
import { fetchFish } from "@/app/utils/fetch/fish/fetchFish";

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
      {
        ...materialItem,
        is_favorite: true,
      },
    ];
  }

  await AsyncStorage.setItem(
    detailsKey(language),
    JSON.stringify(details)
  );
}

async function saveFavoriteDetailsBatch(
  language: string,
  fishItems: FishGetResponse[],
  materialItems: EducationMaterial[]
) {
  const details = await getDetailsCache(language);

  const fishById = new Map<number, FishGetResponse>();

  details.fish.forEach(item => {
    fishById.set(item.id, item);
  });

  fishItems.forEach(item => {
    fishById.set(item.id, item);
  });

  const materialsById = new Map<number, EducationMaterial>();

  details.materials.forEach(item => {
    materialsById.set(item.id, item);
  });

  materialItems.forEach(item => {
    materialsById.set(item.id, {
      ...item,
      is_favorite: true,
    });
  });

  details.fish = Array.from(fishById.values());
  details.materials = Array.from(materialsById.values());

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

async function fetchMissingEducationMaterials(
  ids: number[],
  language: string
): Promise<EducationMaterial[]> {
  const results = await Promise.all(
    ids.map(async id => {
      try {
        const params = new URLSearchParams({
          language,
        });

        const response: unknown = await fetchApi(
          `education-materials/${id}?${params.toString()}`
        );

        if (
          !response ||
          typeof response !== "object" ||
          !("id" in response) ||
          typeof response.id !== "number"
        ) {
          throw new Error(
            `Nieprawidłowa odpowiedź API dla materiału ${id}.`
          );
        }

        return response as EducationMaterial;
      } catch (error) {
        console.warn(
          `[Favorites] Nie udało się pobrać materiału ${id}:`,
          error
        );

        return null;
      }
    })
  );

  return results.filter(
    (item): item is EducationMaterial => item !== null
  );
}

export async function loadFavoritesWithDetails(
  language: string,
  isConnected?: boolean
): Promise<Favorites> {
  const cached = await getCachedFavorites(language);

  const missingFishIds = cached.fish_ids.filter(
    id => !cached.fish.some(item => item.id === id)
  );

  const missingMaterialIds = cached.material_ids.filter(
    id => !cached.materials.some(item => item.id === id)
  );

  if (
    isConnected === false ||
    (missingFishIds.length === 0 &&
      missingMaterialIds.length === 0)
  ) {
    return cached;
  }

  const fishPromise: Promise<FishGetResponse[]> =
    missingFishIds.length > 0
      ? fetchFish(isConnected)
          .then(({ fish }) =>
            fish.filter(item =>
              missingFishIds.includes(item.id)
            )
          )
          .catch(error => {
            console.warn(
              "[Favorites] Nie udało się uzupełnić danych ryb:",
              error
            );

            return [];
          })
      : Promise.resolve([]);

  const materialsPromise: Promise<EducationMaterial[]> =
    missingMaterialIds.length > 0
      ? fetchMissingEducationMaterials(
          missingMaterialIds,
          language
        )
      : Promise.resolve([]);

  const [fishItems, materialItems] = await Promise.all([
    fishPromise,
    materialsPromise,
  ]);

  if (fishItems.length > 0 || materialItems.length > 0) {
    await saveFavoriteDetailsBatch(
      language,
      fishItems,
      materialItems
    );
  }

  return getCachedFavorites(language);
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