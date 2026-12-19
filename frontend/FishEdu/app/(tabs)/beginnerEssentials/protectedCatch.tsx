
import Container from "@/app/components/ui/Container"
import LoadingIndicator from "@/app/components/ui/LoadingIndicator"
import { AppColors } from "@/app/constants/theme"
import { useFetchProtectedCatches } from "@/app/hooks/useFetchProtectedCatch/useFetchProtectedCatch"
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage"
import { useTheme } from "@/app/hooks/useTheme/useTheme"
import { ScrollView, StyleSheet, Text, View } from "react-native"

type EditedContentProps = {
  content: string
}

const EditedContent = ({ content }: EditedContentProps) => {
  const { colors } = useTheme()
  const styles = createStyles(colors)
  
  const paragraphs = content
    .trim()
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return (
    <View style={styles.content}>
      {paragraphs.map((paragraph, index) => {
        const isBullet = paragraph.startsWith("•")
        const isNumbered = /^\d+\./.test(paragraph)

        return (
          <Text
            key={index}
            style={[
              styles.paragraph,
              isBullet && styles.bullet,
              isNumbered && styles.numbered,
            ]}
          >
            { paragraph }
          </Text>
        )
      })}
    </View>
  )
}

export default function ProtectedCatch() {
  const { data: protectedCatches, loading, error } = useFetchProtectedCatches()
  const { language } = useLanguage()
  
  const { colors } = useTheme()
  const styles = createStyles(colors)

  if(loading) {
    return (
      <Container>
        <LoadingIndicator language={language} />
      </Container>
    )
  }

  if(error && protectedCatches.length === 0) {
    return (
      <Container>
        <Text style={[styles.failTitle]}>Nie udało się pobrać danych.</Text>
        <Text style={[styles.failContent]}>Spróbuj później.</Text>
      </Container>
    )
  }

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
  )
}
const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    paddingBottom: 32,
  },
  section: {
    marginBottom: 64,
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    paddingBottom: 12,
    color: colors.text.main
  },
  content: {
    gap: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text.main
  },
  bullet: {
    paddingLeft: 8,
  },
  numbered: {
    fontWeight: "600",
    marginTop: 8,
  },
  textColor: {
    color: colors.text.main
  },
  failTitle: {
    color: colors.text.main,
    fontWeight: '700',
    fontSize: 36,
    marginBottom: 12
  },
  failContent: {
    color: colors.text.muted,
    fontSize: 16
  }
})
