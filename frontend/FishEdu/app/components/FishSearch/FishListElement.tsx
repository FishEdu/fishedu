import { FishGetResponse } from "@/app/api/fish"
import { AppColors } from "@/app/constants/theme"
import { useTheme } from "@/app/hooks/useTheme/useTheme"
import { getBaseURL } from "@/app/utils/getBaseURL"
import { router } from "expo-router"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"

type LocalProps = {
  fish: FishGetResponse
  imageUrl?: string
  name: string
}

export default function FishListElement({
  fish,
  name,
  imageUrl,
}: LocalProps) {
  const { colors } = useTheme()
  const styles = createStyles(colors)

  const handlePress = () => {
    const fishDetailsHref = {
      pathname: "/fish/[id]",
      params: {
        id: String(fish.id),
        fish: JSON.stringify(fish),
      },
    } as unknown as Parameters<typeof router.push>[0]

    router.push(fishDetailsHref)
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.containerPressed,
      ]}
    >
      <Image
        source={
            { uri: getBaseURL() + imageUrl }
        }
        style={styles.image}
      />

      <View style={styles.textContainer}>
        <View style={styles.nameContainer}>
          <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text>
        </View>
      </View>
    </Pressable>
  )
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 96,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background.card,
    borderColor: colors.border.card,
    borderRadius: 8,
    borderWidth: 1,
    overflow: "hidden",
    padding: 7,
    gap: 14,

    shadowColor: colors.text.main,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },

  containerPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },

  image: {
    width: 110,
    height: 82,
    borderRadius: 6,
    resizeMode: "cover",
  },

  textContainer: {
    flex: 1,
    alignSelf: "stretch",
    minHeight: 82,
    paddingRight: 4,
  },

  nameContainer: {
    flex: 1,
    justifyContent: "center",
  },

  name: {
    color: colors.text.main,
    fontSize: 21,
    fontWeight: "700",
    lineHeight: 26,
  },
})