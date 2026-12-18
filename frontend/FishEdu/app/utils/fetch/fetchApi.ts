import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl"

export const fetchApi = async (endpoint: string) => {
  // TODO: Add fetch for GET/POST/PUT/PATCH
  const apiBaseUrl = getBaseApiUrl();
  const url = `${apiBaseUrl}/${endpoint}`;
  console.log(`FETCHING: ${url}`)
  
  const response = await fetch(url)

  console.log(`FETCHING: ${url}`)
    if (!response.ok) {
      const errorBody = await response.text();

      console.error(
        `FETCH FAILED. Status: ${response.status}.`,
        `URL: ${url}`,
        `Response: ${errorBody}`
      );

      throw new Error(
        `Request failed with status ${response.status}: ${errorBody}`
      );
    }

  const json = await response.json()

  return json
} 