import type { LanguageCode } from "@/app/constants/language";

export type FishingMethodId = number;
export type FishingSubmethodId = number;
export type FishingSetupId = number;

export type FishingMethodSummary = {
  id: FishingMethodId;
  name: string;
  description: string;
  image_url: string | null;
  sort_order: number;
};


export type FishingMethodDetails = FishingMethodSummary & {
  submethods: FishingSubmethod[];
  setups: FishingSetup[];
};

export type FishingSubmethod = {
  id: FishingSubmethodId;
  method_id: FishingMethodId;
  name: string;
  description: string;
  sort_order: number;
  setups: FishingSetup[];
};


export type FishingSetup = {
  id: FishingSetupId;
  method_id: FishingMethodId;
  submethod_id: FishingSubmethodId | null;
  name: string;
  description: string | null;
  sort_order: number;
  items: FishingSetupItem[];
};

export type FishingSetupItem = {
  id: number;
  setup_id: FishingSetupId;
  name: string;
  description: string | null;
  quantity: string | null;
  sort_order: number;
};

export type FishingMethodsListResponse =
  FishingMethodSummary[];


export type FishingMethodDetailsResponse =
  FishingMethodDetails;


export type FishingMethodsRequestParams = {
  language: LanguageCode;
  publicationStatus: "published";
};