
import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl";
import { useLocalSearchParams } from "expo-router";

export const useVideoURL = (fileName?: string | null) => {
  const { url: routeUrl } = useLocalSearchParams<{
    title?: string;
    url?: string;
  }>();

  const base_url = getBaseApiUrl();
  const file = fileName || routeUrl;

  return file
    ? `${base_url}/education-materials/file/${file}`
    : "";
};
