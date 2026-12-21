import { RecipesGetResponse } from "@/app/api/recipes"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"
import { useNetworkState } from "expo-network"

export const useFetchRecipes = () => {
  const { language } = useLanguage()
  const networkState = useNetworkState()

  const endpoint = "recipes?publication_status=published"
  const localStorageId = "recipes_published"

  const { data: recipes } = useFetchQuery<RecipesGetResponse>({
    endpoint,
    localStorageId,
    language,
    isConnected: networkState.isConnected,
  })

  return recipes
}