
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import type {
  FishingRigApiResponse,
} from "@/app/types/fishingMethods";

import { useFetchQuery } from "../useFetchQuery/useFetchQuery";

export const useFetchFishingRigs = () => {
  const { language } = useLanguage();

  const {
    data,
    error,
    loading,
    refetch,
  } = useFetchQuery<FishingRigApiResponse>({
    endpoint: "fishingRigs/?publicationStatus=published",
    localStorageId: "fishingRigSummary",
    language,
  });

  return {
    data,
    error,
    loading,
    refetch,
  };
};
