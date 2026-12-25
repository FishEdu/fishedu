
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

import { useLanguage } from "../hooks/useLanguage/useLanguage";
import { useTheme } from "../hooks/useTheme/useTheme";
import { getTranslation } from "../utils/translation/getTranslation";

export default function TabsLayout() {
  const { languageCode } = useLanguage();
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        sceneStyle: {
          backgroundColor: colors.background.app,
        },
        headerStyle: {
          backgroundColor: colors.background.card,
        },
        headerTintColor: colors.text.main,
        tabBarStyle: {
          backgroundColor: colors.background.card,
          borderTopColor: colors.border.card,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text.muted,
      }}
    >
      <Tabs.Screen
        name="fish/search"
        options={{
          headerShown: false,
          title: getTranslation(
            "tabs.fishSearch",
            languageCode
          ),
          tabBarIcon: ({ size, color }) => (
            <Ionicons
              name="fish"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="journal"
        options={{
          headerShown: false,
          title: getTranslation(
            "tabs.journal",
            languageCode
          ),
          tabBarIcon: ({ size, color }) => (
            <Ionicons
              name="document-text-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: getTranslation(
            "tabs.home",
            languageCode
          ),
          tabBarIcon: ({ size, color }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="education"
        options={{
          headerShown: false,
          title: getTranslation(
            "tabs.education",
            languageCode
          ),
          tabBarIcon: ({ size, color }) => (
            <Ionicons
              name="library"
              size={size}
              color={color}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          title: getTranslation(
            "tabs.settings",
            languageCode
          ),
          tabBarIcon: ({ size, color }) => (
            <Ionicons
              name="settings"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
      name="articles/index"
      options={{
        title: getTranslation('tabs.articles', languageCode),
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="newspaper-outline" size={size} color={color} />
        ),
        }}
      />

      <Tabs.Screen
        name="beginnerEssentials/index"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="beginnerEssentials/[slug]"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="beginnerEssentials/protectedCatch"
        options={{
          href: null,
          headerShown: false,
        }}
      />
    

      <Tabs.Screen
        name="favorite/favorites"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="ecoTips"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="recipe"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="material/pdf"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="material/video"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="material/quiz"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="material/[id]"
        options={{
          href: null,
          headerShown: false,
        }}
      />

       <Tabs.Screen
        name="fish/[id]"
        options={{
          href: null,
          headerShown: false,
        }}
      />


      <Tabs.Screen
        name="fishingMethods"
        options={{
          href: null,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="articles/[id]"
        options={{
          href: null,
          headerShown: false,
        }}
      />
    </Tabs>


  );
}
