import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { Article } from "@/app/types/article.types";

type ArticleCardProps = {
  article: Article;
  onPress: () => void;
};

export default function ArticleCard({
  article,
  onPress,
}: ArticleCardProps) {
  const { colors } = useTheme();

  const formattedDate = new Date(
    article.createdAt
  ).toLocaleDateString();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border.card,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={styles.content}>
        <Text
          style={[styles.title, { color: colors.text.main }]}
        >
          {article.title}
        </Text>

        <Text
          style={[styles.date, { color: colors.text.muted }]}
        >
          {formattedDate}
        </Text>

        {article.articleTags?.length > 0 && (
          <View style={styles.tags}>
            {article.articleTags.map((tag) => (
              <View
                key={tag.id}
                style={[
                  styles.tag,
                  {
                    backgroundColor: colors.background.primarySoft,
                    borderColor: colors.border.subtle,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.tagText,
                    { color: colors.primary },
                  ]}
                >
                  {tag.name}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <Ionicons
        name="chevron-forward"
        size={21}
        color={colors.text.muted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 82,
    padding: 16,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
  },
  date: {
    fontSize: 12,
    marginTop: 6,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 11,
    fontWeight: "600",
  },
});