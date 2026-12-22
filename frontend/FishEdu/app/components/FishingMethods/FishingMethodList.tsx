import { FlatList } from "react-native"

import FishingMethodListElement from "./FishingMethodListElement"

import type {
  FishingMethodId,
  FishingMethodsListResponse,
} from "@/app/types/fishingMethods"

type Props = {
  data: FishingMethodsListResponse
  onSelect: (id: FishingMethodId) => void
}

export default function FishingMethodList({
  data,
  onSelect,
}: Props) {
  const sortedMethods = [...data].sort(
    (a, b) => a.sort_order - b.sort_order
  )

  return (
    <FlatList
      data={sortedMethods}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <FishingMethodListElement
          method={item}
          onPress={onSelect}
        />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 24,
      }}
    />
  )
}