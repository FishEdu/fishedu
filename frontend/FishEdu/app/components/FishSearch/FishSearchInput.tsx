
import { useMemo, useState } from "react";
import { useNetworkState } from "expo-network";

import { FishGetResponse } from "@/app/api/fish";
import { debounce } from "@/app/utils/debounce";
import { fetchFish } from "@/app/utils/fetch/fish/fetchFish";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import SearchField from "@/app/components/ui/SearchField";

type LocalProps = {
  lastFishQuery: string;
  setLastFishQuery: React.Dispatch<
    React.SetStateAction<string>
  >;
  setFish: React.Dispatch<
    React.SetStateAction<FishGetResponse[]>
  >;
};

export default function FishSearchInput({
  lastFishQuery,
  setFish,
  setLastFishQuery,
}: LocalProps) {
  const { languageCode } = useLanguage();
  const networkState = useNetworkState();
  const [query, setQuery] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce((rawQuery: string) => {
        const fishQuery = rawQuery.trim().toLowerCase();

        if (fishQuery === lastFishQuery) {
          return;
        }

        fetchFish(networkState.isConnected, fishQuery)
          .then(({ fish }) => {
            setFish(Array.isArray(fish) ? fish : []);
            setLastFishQuery(fishQuery);
          })
          .catch((error) => {
            console.error(
              "[FishSearchInput] Błąd wyszukiwania:",
              error
            );

            setFish([]);
          });
      }, 500),
    [
      lastFishQuery,
      networkState.isConnected,
      setFish,
      setLastFishQuery,
    ]
  );

  const handleChangeText = (value: string) => {
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <SearchField
      value={query}
      onChangeText={handleChangeText}
      placeholder={getTranslation(
        "fishSearch.searchFish",
        languageCode
      )}
      containerStyle={{ marginBottom: 2 }}
    />
  );
}
