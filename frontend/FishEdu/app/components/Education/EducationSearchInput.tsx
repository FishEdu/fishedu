
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import SearchField from "@/app/components/ui/SearchField";

type Props = {
  value: string;
  onChangeText: (value: string) => void;
};

export default function EducationSearchInput({
  value,
  onChangeText,
}: Props) {
  const { language } = useLanguage();

  return (
    <SearchField
      value={value}
      onChangeText={onChangeText}
      placeholder={getTranslation("education.search", language)}
    />
  );
}
