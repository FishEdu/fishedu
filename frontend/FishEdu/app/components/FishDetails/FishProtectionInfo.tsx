import { useLanguage } from "@/app/hooks/useLanguage/useLanguage"
import { getTranslation } from "@/app/utils/translation/getTranslation"
import { FishGetResponse } from "@/app/api/fish"
import FishDetailSection from "./FishDetailSection"

export default function FishProtectionInfo({ fish }: { fish: FishGetResponse }) {
  const { languageCode } = useLanguage()

  const protectionLength = fish
    ? `${fish.minProtectionLength} - ${
        fish.maxProtectionLength
          ? fish.maxProtectionLength
          : getTranslation('fishDetails.protectionLength.none', languageCode)
      }`
    : ""

  return (
    <FishDetailSection
      title={getTranslation('fishDetails.protectionInPoland', languageCode)}
    >
      {[
        `${getTranslation('fishDetails.protectionLength', languageCode)}: ${protectionLength}`,
      ]}
    </FishDetailSection>
  )
}