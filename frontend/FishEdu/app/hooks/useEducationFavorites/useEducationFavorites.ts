import { EducationMaterial } from "@/app/api/education";
import { useFavorites } from "@/app/hooks/useFavorites/useFavorites";

export const useEducationFavorites = () => {
  const {
    favorites,
    ready,
    toggleFavorite,
  } = useFavorites();

  return {
    favoriteIds: favorites.material_ids,
    isReady: ready,

    toggleFavorite: (material: EducationMaterial) =>
      toggleFavorite(
        "material",
        material.id,
        material
      ),
  };
};