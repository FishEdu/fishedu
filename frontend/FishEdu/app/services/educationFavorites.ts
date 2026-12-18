import { EducationMaterial } from "@/app/api/education";

import {
  getCachedFavorites,
  setFavorite,
} from "./favorites";

export type EducationFavoritesRepository = {
  getFavoriteIds: (language?: string) => Promise<number[]>;

  addFavorite: (
    materialId: number,
    material?: EducationMaterial,
    language?: string
  ) => Promise<void>;

  removeFavorite: (
    materialId: number,
    language?: string
  ) => Promise<void>;
};

export const educationFavoritesRepository: EducationFavoritesRepository = {
  getFavoriteIds: async (language = "pl") => {
    const favorites = await getCachedFavorites(language);

    return favorites.material_ids;
  },

  addFavorite: async (
    materialId,
    material,
    language = "pl"
  ) => {
    await setFavorite(
      "material",
      materialId,
      true,
      language,
      material
    );
  },

  removeFavorite: async (
    materialId,
    language = "pl"
  ) => {
    await setFavorite(
      "material",
      materialId,
      false,
      language
    );
  },
};