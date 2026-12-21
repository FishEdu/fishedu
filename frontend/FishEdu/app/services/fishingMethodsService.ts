import type {
  FishingMethodDetailsResponse,
  FishingMethodsListResponse,
  FishingMethodsRequestParams,
} from "@/app/types/fishingMethods";

import {
  getMockFishingMethods,
  getMockFishingMethodDetails,
} from "@/app/mocks/fishingMethods";

export const getFishingMethods = async (
  params: FishingMethodsRequestParams
): Promise<FishingMethodsListResponse> => {
  const { language } = params;

  return getMockFishingMethods(language);
};

export const getFishingMethodDetails = async (
  id: number,
  params: FishingMethodsRequestParams
): Promise<FishingMethodDetailsResponse> => {
  const { language } = params;

  const method = getMockFishingMethodDetails(id, language);

  if (!method) {
    throw new Error(`Nie znaleziono metody połowu o ID: ${id}`);
  }

  return method;
};