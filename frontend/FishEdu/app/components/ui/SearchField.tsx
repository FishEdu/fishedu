
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
} from "react-native";

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  onClear?: () => void;
  clearLabel?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export default function SearchField({
  value,
  onChangeText,
  placeholder,
  onClear,
  clearLabel,
  containerStyle,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={[styles.container, containerStyle]}>
      <Ionicons
        name="search-outline"
        size={19}
        color={colors.primary}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.text.muted}
        selectionColor={colors.primary}
        style={styles.input}
      />

      {value.length > 0 && onClear ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={clearLabel}
          onPress={onClear}
          hitSlop={8}
        >
          <Ionicons
            name="close-circle"
            size={18}
            color={colors.text.muted}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderRadius: 14,
      borderWidth: 1,
      flexDirection: "row",
      gap: 9,
      minHeight: 50,
      paddingHorizontal: 12,
    },
    input: {
      color: colors.text.main,
      flex: 1,
      fontSize: 14,
      fontWeight: "500",
      minWidth: 0,
      paddingVertical: 8,
    },
  });
