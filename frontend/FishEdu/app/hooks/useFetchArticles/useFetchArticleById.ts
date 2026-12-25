import { useFetchArticles } from "./useFetchArticles";

export const useFetchArticleById = (id: number) => {
  const { data, error, loading } =useFetchArticles()

  const article = data.find(article => article.id === id)

  return {
    article,
    error,
    loading,
    refetch: useFetchArticleById
  }
}
