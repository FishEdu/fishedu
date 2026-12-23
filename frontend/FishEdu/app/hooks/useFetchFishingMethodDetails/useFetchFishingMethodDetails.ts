
import type {
  FishingMethodDetailsData,
  FishingRigApiResponse,
} from "@/app/types/fishingMethods";

import { useFetchFishingMethods } from "../useFetchFishingMethods/useFetchFishingMethods";
import { useFetchFishingTechniques } from "../useFetchFishingTechniques/useFetchFishingTechniques";
import { useFetchFishingRigs } from "../useFetchFishingRigs/useFetchFishingRigs";

export const useFetchFishingMethodDetails = (
  id: number | null
) => {
  const {
    data: methods,
    error: methodsError,
    loading: methodsLoading,
    refetch: refetchMethods,
  } = useFetchFishingMethods();

  const {
    data: techniques,
    error: techniquesError,
    loading: techniquesLoading,
    refetch: refetchTechniques,
  } = useFetchFishingTechniques();

  const {
    data: allRigs,
    error: rigsError,
    loading: rigsLoading,
    refetch: refetchRigs,
  } = useFetchFishingRigs();

  const method = methods.find(
    (item) => item.id === id
  );

  const methodTechniques = techniques
    .filter(
      (technique) => technique.fishingMethodId === id
    )
    .map((technique) => {
      const techniqueRigs: FishingRigApiResponse[] =
        allRigs.filter((rig) =>
          rig.fishingTechniqueIds.includes(technique.id)
        );

      return {
        ...technique,
        rigs: techniqueRigs,
      };
    });

  const methodRigs = allRigs.filter((rig) =>
    rig.fishingMethodIds.includes(id ?? -1)
  );

  const data: FishingMethodDetailsData | null = method
    ? {
        ...method,
        techniques: methodTechniques,
        rigs: methodRigs,
      }
    : null;

  const loading =
    methodsLoading || techniquesLoading || rigsLoading;

  const error =
    methodsError || techniquesError || rigsError;

  const refetch = () => {
    refetchMethods();
    refetchTechniques();
    refetchRigs();
  };

  return {
    data,
    error,
    loading,
    refetch,
  };
};
