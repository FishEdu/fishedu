import { RecipesGetResponse } from "@/app/api/recipes"
import { FlatList, StyleSheet } from "react-native"
import RecipesListElement from "./RecipesListElement"

type LocalProps = {
  recipes: RecipesGetResponse[]
}

export default function RecipesList({ recipes }: LocalProps) {
  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={recipes}
      renderItem={({ item }) => (
        <RecipesListElement
          id={item.id}
          name={item.name}
          content={item.content}
          fish={item.fish}
          ingredients={item.ingredients}
          preparation={item.preparation}
          how_to_use={item.how_to_use}
          language={item.language}
        />
      )}
      keyExtractor={item => String(item.id)}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    display: "flex",
    gap: 16,
    paddingBottom: 64,
  },
})