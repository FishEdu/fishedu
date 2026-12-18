export async function fetchData<T>(
  endpoint: string,
  language: string | null
): Promise<T[]> {
  const separator = endpoint.includes("?") ? "&" : "?"
  console.warn(separator)

  const languageQuery = language
    ? `language=${encodeURIComponent(language)}`
    : ""

  const url = languageQuery
    ? `${endpoint}${separator}${languageQuery}`
    : endpoint
  
  console.log(url)

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch data")
  }

  return await response.json()
}