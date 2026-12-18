
import Container from "@/app/components/ui/Container";
import { useFetchProtectedCatches } from "@/app/hooks/useFetchProtectedCatch/useFetchProtectedCatch";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type EditedContentProps = {
  content: string;
};

const EditedContent = ({ content }: EditedContentProps) => {
  const paragraphs = content
    .trim()
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <View style={styles.content}>
      {paragraphs.map((paragraph, index) => {
        const isBullet = paragraph.startsWith("•");
        const isNumbered = /^\d+\./.test(paragraph);

        return (
          <Text
            key={index}
            style={[
              styles.paragraph,
              isBullet && styles.bullet,
              isNumbered && styles.numbered,
            ]}
          >
            {paragraph}
          </Text>
        );
      })}
    </View>
  );
};

export default function ProtectedCatch() {
  const { data: protectedCatches } = useFetchProtectedCatches();

  return (
    <Container>
      <ScrollView contentContainerStyle={styles.container}>
        {
          protectedCatches?.map((section) => (
            <View key={section.id} style={styles.section}>
              <Text style={styles.title}>
                {section.sectionTitle}
              </Text>

              <EditedContent content={section.sectionContent} />
            </View>
          ))
        }
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 32,
  },
  section: {
    marginBottom: 28,
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    paddingBottom: 12,
  },
  content: {
    gap: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },
  bullet: {
    paddingLeft: 8,
  },
  numbered: {
    fontWeight: "600",
    marginTop: 8,
  },
});
