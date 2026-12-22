
export const capitalizeText = (text?: string | null): string => {
  if (!text || typeof text !== "string") {
    return ""
  }

  return `${text.charAt(0).toUpperCase()}${text.substring(1)}`
}
