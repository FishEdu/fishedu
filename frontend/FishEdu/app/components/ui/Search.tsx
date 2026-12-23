
import { useMemo, useState } from "react";

import { debounce } from "@/app/utils/debounce";
import SearchField from "./SearchField";

type FetchResult<T> = {
  result: T[];
};

type LocalProps<T> = {
  lastQuery: string;
  placeholder: string;
  setLastQuery: React.Dispatch<React.SetStateAction<string>>;
  setItems: React.Dispatch<React.SetStateAction<T[]>>;
  fetchFn: ((query: string) => Promise<FetchResult<T>>) | undefined;
};

export default function Search<T>({
  lastQuery,
  placeholder,
  setLastQuery,
  setItems,
  fetchFn,
}: LocalProps<T>) {
  const [query, setQuery] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce(async (rawQuery: string) => {
        const normalizedQuery = rawQuery.trim().toLowerCase();

        if (normalizedQuery === lastQuery) return;
        if (!fetchFn) return;

        try {
          const { result } = await fetchFn(normalizedQuery);

          setItems(result);
          setLastQuery(normalizedQuery);
        } catch (error) {
          console.error("[Search] Search error:", error);
          setItems([]);
        }
      }, 500),
    [lastQuery, fetchFn, setItems, setLastQuery]
  );

  const handleChangeText = (value: string) => {
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <SearchField
      value={query}
      onChangeText={handleChangeText}
      placeholder={placeholder}
      containerStyle={{ marginBottom: 20 }}
    />
  );
}
