import { RecipesGetResponse } from "@/app/api/recipes"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"

export const useFetchRecipes = () => {
  const { language } = useLanguage()

  const endpoint = "recipes?publication_status=published"
  const localStorageId = "recipes_published"

  const { data: recipes } = useFetchQuery<RecipesGetResponse>({
    endpoint,
    localStorageId,
    language,
  })

  return recipes
}