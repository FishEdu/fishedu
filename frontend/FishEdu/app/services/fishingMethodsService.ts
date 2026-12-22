import type {
  FishingMethodApiResponse,
  FishingMethodDetailsData,
  FishingMethodSummary,
  FishingMethodsListResponse,
  FishingMethodsRequestParams,
  FishingRigApiResponse,
  FishingTechniqueApiResponse,
} from "@/app/types/fishingMethods";

import type { LanguageCode } from "@/app/constants/language";

import { fetchData } from "@/app/services/api";
import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl";

const fetchList = async <T>(
  endpoint: string,
  language: LanguageCode
): Promise<T[]> => {
  const url = `${getBaseApiUrl()}/${endpoint}`;

  return fetchData<T>(url, language);
};

const fetchSingle = async <T>(
  endpoint: string,
  language: LanguageCode
): Promise<T> => {
  const separator = endpoint.includes("?") ? "&" : "?";

  const url =
    `${getBaseApiUrl()}/${endpoint}` +
    `${separator}language=${encodeURIComponent(language)}`;

  const response = await fetch(url, {
    signal: AbortSignal.timeout(2000),
  });

  if (!response.ok) {
    throw new Error("Nie udało się pobrać danych z serwera.");
  }

  return response.json() as Promise<T>;
};

export const mapFishingMethodToSummary = (
  method: FishingMethodApiResponse,
  index: number
): FishingMethodSummary => ({
  id: method.id,
  name: method.title,
  description: method.content,
  image_url: null,
  sort_order: index,
});

export const getFishingMethods = async (
  params: FishingMethodsRequestParams
): Promise<FishingMethodsListResponse> => {
  const { language, publicationStatus } = params;

  const methods = await fetchList<FishingMethodApiResponse>(
    `api/v1/fishingMethods?publication_status=${publicationStatus}`,
    language
  );

  return methods.map(mapFishingMethodToSummary);
};

export const getFishingMethodDetails = async (
  id: number,
  params: FishingMethodsRequestParams
): Promise<FishingMethodDetailsData> => {
  const { language, publicationStatus } = params;

  const method = await fetchSingle<FishingMethodApiResponse>(
    `api/v1/fishingMethods/${id}?publication_status=${publicationStatus}`,
    language
  );

  const techniques = await fetchList<FishingTechniqueApiResponse>(
    `api/v1/fishingTechniques?publication_status=${publicationStatus}&fishing_method_id=${id}`,
    language
  );

  if (techniques.length === 0) {
    const rigs = await fetchList<FishingRigApiResponse>(
      `api/v1/fishingRigs?publication_status=${publicationStatus}&fishing_method_id=${id}`,
      language
    );

    return {
      ...method,
      techniques: [],
      rigs,
    };
  }

  const techniquesWithRigs = await Promise.all(
    techniques.map(async (technique) => {
      const rigs = await fetchList<FishingRigApiResponse>(
        `api/v1/fishingRigs?publication_status=${publicationStatus}&fishing_technique_id=${technique.id}`,
        language
      );

      return {
        ...technique,
        rigs,
      };
    })
  );

  return {
    ...method,
    techniques: techniquesWithRigs,
    rigs: [],
  };
};