import AsyncStorage from "@react-native-async-storage/async-storage";

export type OfflineFavoriteKind = "fish" | "material";

export type OfflineFavorites = {
  fish_ids: number[];
  material_ids: number[];
};

const STORAGE_KEY = "@fishedu/favorites/offline-v1";

const emptyFavorites = (): OfflineFavorites => ({
  fish_ids: [],
  material_ids: [],
});

let writeQueue: Promise<unknown> = Promise.resolve();

function serialize<T>(
  operation: () => Promise<T>
): Promise<T> {
  const result = writeQueue.then(operation);

  writeQueue = result.then(
    () => undefined,
    () => undefined
  );

  return result;
}

function normalizeIds(value: unknown): number[] {
  if (!Array.isArray(value)) return [];

  return [
    ...new Set(
      value.filter(
        (id): id is number =>
          typeof id === "number" &&
          Number.isSafeInteger(id) &&
          id > 0
      )
    ),
  ];
}

async function readState(): Promise<OfflineFavorites> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return emptyFavorites();
  }

  try {
    const parsed = JSON.parse(raw);

    const favorites = parsed.favorites ?? parsed;

    return {
      fish_ids: normalizeIds(favorites.fish_ids),
      material_ids: normalizeIds(favorites.material_ids),
    };
  } catch {
    return emptyFavorites();
  }
}

async function writeState(
  favorites: OfflineFavorites
) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      favorites,
    })
  );
}

export async function getOfflineFavorites(): Promise<OfflineFavorites> {
  await writeQueue;

  return readState();
}

export async function saveFavoriteOffline(
  kind: OfflineFavoriteKind,
  id: number,
  saved: boolean
): Promise<OfflineFavorites> {
  return serialize(async () => {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("Invalid favorite ID");
    }

    const favorites = await readState();

    const field =
      kind === "fish"
        ? "fish_ids"
        : "material_ids";

    const ids = favorites[field];

    const updated: OfflineFavorites = {
      ...favorites,
      [field]: saved
        ? [...new Set([...ids, id])]
        : ids.filter(value => value !== id),
    };

    await writeState(updated);

    return updated;
  });
}