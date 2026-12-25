import { Image, Linking, StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { ArticleNode } from "@/app/types/article.types";

type ArticleContentProps = {
  content: ArticleNode[];
};

export default function ArticleContent({
  content,
}: ArticleContentProps) {
  return (
    <View>
      {content.map((node, index) => (
        <ArticleNodeRenderer
          key={`${node.type}-${index}`}
          node={node}
        />
      ))}
    </View>
  );
}

function ArticleNodeRenderer({ node }: { node: ArticleNode }) {
  const { colors } = useTheme();

  if (node.type === "text") {
    const marks = node.marks ?? [];

    return (
      <Text
        style={[
          styles.text,
          { color: colors.text.main },
          marks.some((mark) => mark.type === "bold") && styles.bold,
          marks.some((mark) => mark.type === "italic") && styles.italic,
          marks.some((mark) => mark.type === "underline") && styles.underline,
          marks.some((mark) => mark.type === "strike") && styles.strike,
        ]}
      >
        {node.text}
      </Text>
    );
  }

  if (node.type === "hardBreak") {
    return <Text>{"\n"}</Text>;
  }

  if (node.type === "image") {
    const src = node.attrs?.src;

    if (typeof src !== "string" || !src) return null;

    return (
      <Image
        source={{ uri: src }}
        style={styles.image}
        resizeMode="contain"
      />
    );
  }

  if (node.type === "youtube") {
    const src = node.attrs?.src;

    if (typeof src !== "string" || !src) return null;

    return (
      <Text
        onPress={() => Linking.openURL(src)}
        style={[styles.link, { color: colors.primary }]}
      >
        {`▶ ${"Watch video"}`}
      </Text>
    );
  }

  if (node.type === "paragraph") {
    return (
      <Text style={[styles.paragraph, { color: colors.text.main }]}>
        {node.content?.map((child, index) => (
          <ArticleNodeRenderer
            key={`paragraph-${index}`}
            node={child}
          />
        ))}
      </Text>
    );
  }

  if (node.type === "heading") {
    const level = Number(node.attrs?.level ?? 2);

    return (
      <Text
        style={[
          styles.heading,
          { color: colors.text.main },
          level === 1 && styles.heading1,
          level === 2 && styles.heading2,
          level >= 3 && styles.heading3,
        ]}
      >
        {node.content?.map((child, index) => (
          <ArticleNodeRenderer
            key={`heading-${index}`}
            node={child}
          />
        ))}
      </Text>
    );
  }

  if (node.type === "bulletList" || node.type === "orderedList") {
    return (
      <View style={styles.list}>
        {node.content?.map((child, index) => (
          <View
            key={`list-${index}`}
            style={styles.listItem}
          >
            <Text style={{ color: colors.text.main }}>
              {node.type === "orderedList"
                ? `${index + 1}. `
                : "• "}
            </Text>

            <View style={styles.listItemContent}>
              <ArticleNodeRenderer node={child} />
            </View>
          </View>
        ))}
      </View>
    );
  }

  if (node.type === "listItem") {
    return (
      <View>
        {node.content?.map((child, index) => (
          <ArticleNodeRenderer
            key={`list-item-${index}`}
            node={child}
          />
        ))}
      </View>
    );
  }

  if (node.type === "blockquote") {
    return (
      <View
        style={[
          styles.blockquote,
          { borderLeftColor: colors.primary },
        ]}
      >
        {node.content?.map((child, index) => (
          <ArticleNodeRenderer
            key={`blockquote-${index}`}
            node={child}
          />
        ))}
      </View>
    );
  }

  return (
    <View>
      {node.content?.map((child, index) => (
        <ArticleNodeRenderer
          key={`${node.type}-${index}`}
          node={child}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 25,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 16,
  },
  bold: {
    fontWeight: "700",
  },
  italic: {
    fontStyle: "italic",
  },
  underline: {
    textDecorationLine: "underline",
  },
  strike: {
    textDecorationLine: "line-through",
  },
  heading: {
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 12,
  },
  heading1: {
    fontSize: 28,
  },
  heading2: {
    fontSize: 23,
  },
  heading3: {
    fontSize: 19,
  },
  image: {
    width: "100%",
    height: 230,
    marginBottom: 16,
    borderRadius: 12,
  },
  list: {
    marginBottom: 16,
    gap: 8,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  listItemContent: {
    flex: 1,
  },
  blockquote: {
    borderLeftWidth: 4,
    paddingLeft: 14,
    marginVertical: 12,
  },
  link: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 16,
  },
});