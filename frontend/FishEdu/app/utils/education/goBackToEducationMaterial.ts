import { router } from "expo-router";

export const goBackToEducationMaterial = (id?: string) => {
  if (!id) {
    router.replace("/(tabs)/education" as Parameters<typeof router.replace>[0]);
    return;
  }

  router.replace({
    pathname: "/(tabs)/material/[id]",
    params: { id },
  } as unknown as Parameters<typeof router.replace>[0]);
};
