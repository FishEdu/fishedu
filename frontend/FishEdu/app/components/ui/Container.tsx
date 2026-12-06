import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

type LocalProps = {
  children: ReactNode;
  topPadding?: number;
};

function Container({ children, topPadding = 64 }: LocalProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {children}
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.background.app,
      flex: 1,
      paddingHorizontal: 16,
      position: "relative",
    },
  });

export default Container;