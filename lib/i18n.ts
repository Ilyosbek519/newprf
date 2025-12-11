import enDict from "@/locales/en.json"
import ruDict from "@/locales/ru.json"
import uzDict from "@/locales/uz.json"

type Dictionary = typeof enDict

const dictionaries: Record<string, Dictionary> = {
  en: enDict,
  ru: ruDict,
  uz: uzDict,
}

export function getDictionary(locale: string): Dictionary {
  return dictionaries[locale as keyof typeof dictionaries] || dictionaries.en
}
