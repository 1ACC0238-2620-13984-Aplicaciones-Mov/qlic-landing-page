import { describe, expect, it } from "vitest"
import { localeResources } from "./locales/index.ts"
import { fallbackPlans } from "./plans.js"

function translationShape(value) {
  if (Array.isArray(value)) return value.map(translationShape)
  if (typeof value === "string") return "text"
  return Object.fromEntries(Object.entries(value).map(([key, resource]) => [key, translationShape(resource)]))
}

describe("Qlic translations", () => {
  it("provides the same translation keys across the full landing page", () => {
    const english = localeResources.en.translation
    const spanish = localeResources["es-419"].translation

    expect(translationShape(english)).toEqual(translationShape(spanish))
    expect(english.sections.pricing.month).toBe("/ month")
    expect(spanish.sections.pricing.month).toBe("/ mes")
  })

  it("names each plan in both languages", () => {
    for (const { translation } of Object.values(localeResources)) {
      for (const { plan } of fallbackPlans) {
        expect(translation.sections.pricing.names[plan]).toEqual(expect.any(String))
      }
    }
  })
})
