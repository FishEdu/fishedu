import { Article } from "@/app/types/article.types";
import { useFetchQuery } from "../useFetchQuery/useFetchQuery";
import { useLanguage } from "../useLanguage/useLanguage";

export const useFetchArticles = () => {
  const { language } = useLanguage()
  const endpoint = `articles?publicationStatus=published` 
  
  const { data, loading, error, refetch } =
    useFetchQuery<Article>({
      endpoint: endpoint,
      localStorageId: "articles",
      language: language,
    });

  return {
    data,
    loading,
    error,
    refetch
  }
}