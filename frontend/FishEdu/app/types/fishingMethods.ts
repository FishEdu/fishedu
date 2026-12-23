import type { LanguageCode } from "@/app/constants/language";

export type FishingMethodId = number;
export type FishingTechniqueId = number;
export type FishingRigId = number;

export type FishingMethodApiResponse = {
  id: FishingMethodId;
  title: string;
  content: string;
  language: LanguageCode;
  isPublished: boolean;
};

export type FishingTechniqueApiResponse = {
  id: FishingTechniqueId;
  title: string;
  content: string;
  language: LanguageCode;
  isPublished: boolean;
  fishingMethodId: FishingMethodId;
};

export type FishingRigApiResponse = {
  id: FishingRigId;
  title: string;
  content: string;
  language: LanguageCode;
  isPublished: boolean;
  fishingMethodIds: FishingMethodId[];
  fishingTechniqueIds: FishingTechniqueId[];
};

export type FishingTechniqueWithRigs =
  FishingTechniqueApiResponse & {
    rigs: FishingRigApiResponse[];
  };

export type FishingMethodDetailsData =
  FishingMethodApiResponse & {
    techniques: FishingTechniqueWithRigs[];
    rigs: FishingRigApiResponse[];
  };

export type FishingMethodSummary = FishingMethodApiResponse;

export type FishingMethodsListResponse =
  FishingMethodSummary[];

export type FishingMethodsRequestParams = {
  language: LanguageCode;
  publicationStatus: "published";
};


export type FishingSubmethodId = number;
export type FishingSetupId = number;

export type FishingMethodDetails = FishingMethodSummary & {
  submethods: FishingSubmethod[];
  setups: FishingSetupItem[];
};

export type FishingSubmethod = {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
  fishingMethodId: number;
};


export type FishingSetupItem = {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
  fishingMethodIds: FishingMethodId[];
  fishingTechniqueIds: FishingTechniqueId[];
};

export type FishingMethodDetailsResponse =
  FishingMethodDetails;