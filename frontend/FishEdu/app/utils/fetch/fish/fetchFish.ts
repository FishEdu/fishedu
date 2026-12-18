import { LanguageCode } from "@/app/constants/language";
import { FishGetResponse } from "@/app/api/fish";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchApi } from "../fetchApi";

export type FishLocalStorage = {
  fish: Partial<Record<LanguageCode, FishGetResponse[]>>;
  lastSaveTime: number;
};

export type FetchFishReturn = {
  fish: FishGetResponse[];
  isDataStale: boolean;
};

export const fetchFish = async (
  isConnected: boolean | undefined,
  name?: string
): Promise<FetchFishReturn> => {

  const storedLanguage = await AsyncStorage.getItem("language");
  const language = (storedLanguage || "pl") as LanguageCode;


  const raw = await AsyncStorage.getItem("fish");

  let stored: FishLocalStorage = {
    fish: {},
    lastSaveTime: 0,
  };

  if (raw) {
    try {
      const parsed = JSON.parse(raw);

      stored = {
        fish: parsed?.fish ?? {},
        lastSaveTime:
          typeof parsed?.lastSaveTime === "number"
            ? parsed.lastSaveTime
            : 0,
      };
    } catch {
      console.warn("[Fish] Nie udało się odczytać lokalnego cache.");
    }
  }

  const minute = 60 * 1000;
  const staleTimeInMinutes = 5 * minute;

  const isDataStale =
    Date.now() - stored.lastSaveTime > staleTimeInMinutes;

  const normalizedName = name?.trim().toLowerCase() ?? "";
  const nameIncluded = normalizedName.length > 0;


  const cachedFish = stored.fish?.[language];
  const localDataExists = Array.isArray(cachedFish);

  const localFish = localDataExists ? cachedFish : [];
  const filterFish = (fish: FishGetResponse[]) => {
    if (!nameIncluded) return fish;

    return fish.filter(item =>
      (item.name ?? "").toLowerCase().includes(normalizedName)
    );
  };

  if (localDataExists && !isDataStale) {
    console.log("[Fish] Hit from fresh cache");

    return {
      fish: filterFish(localFish),
      isDataStale,
    };
  }

  if (isConnected === false) {
    console.log("[Fish] Hit from offline cache");

    return {
      fish: filterFish(localFish),
      isDataStale,
    };
  }


  const queryParams = `language=${encodeURIComponent(language)}&publicationStatus=published`;

  const endpoint = nameIncluded
    ? `fish/search/${encodeURIComponent(normalizedName)}?${queryParams}`
    : `fish?${queryParams}`;

  console.log("[Fish] Hit from API:", endpoint);

  try {
    const response: unknown = await fetchApi(endpoint);


    let fish: FishGetResponse[];

    if (Array.isArray(response)) {
      fish = response as FishGetResponse[];
    } else if (
      response &&
      typeof response === "object" &&
      "fish" in response &&
      Array.isArray(response.fish)
    ) {
      fish = response.fish as FishGetResponse[];
    } else {
      throw new Error("API returned an invalid fish response.");
    }

    if (!nameIncluded) {
      stored.fish = {
        ...stored.fish,
        [language]: fish,
      };

      stored.lastSaveTime = Date.now();

      await AsyncStorage.setItem(
        "fish",
        JSON.stringify(stored)
      );
    }

    return {
      fish,
      isDataStale: false,
    };
  } catch (error) {
    console.error("[Fish] API request failed:", error);

    if (localDataExists) {
      console.warn("[Fish] Using stale local cache.");

      return {
        fish: filterFish(localFish),
        isDataStale: true,
      };
    }

    throw error;
  }
};