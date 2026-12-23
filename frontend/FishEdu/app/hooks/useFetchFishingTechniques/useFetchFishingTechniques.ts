
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import type {
  FishingTechniqueApiResponse,
} from "@/app/types/fishingMethods";

import { useFetchQuery } from "../useFetchQuery/useFetchQuery";

export const useFetchFishingTechniques = () => {
  const { language } = useLanguage();

  const {
    data,
    error,
    loading,
    refetch,
  } = useFetchQuery<FishingTechniqueApiResponse>({
    endpoint: "fishingTechniques/?publicationStatus=published",
    localStorageId: "fishingTechniqueSummary",
    language,
  });

  return {
    data,
    error,
    loading,
    refetch,
  };
};
