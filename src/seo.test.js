import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { en } from "./locales/en.ts"

describe("Qlic SEO metadata", () => {
  it("provides the English share card in the HTML crawlers receive", () => {
    const html = readFileSync(new URL("../index.html", import.meta.url), "utf8")
    const publicUrl = "https://1acc0238-2620-13984-aplicaciones-mov.github.io/qlic-landing-page/"
    const imageUrl = publicUrl + "qlic-share.jpg"

    expect(html).toContain('<link rel="canonical" href="' + publicUrl + '"')
    expect(html).toContain('<meta property="og:title" content="' + en.meta.title + '"')
    expect(html).toContain('<meta property="og:description" content="' + en.meta.description + '"')
    expect(html).toContain('<meta property="og:image" content="' + imageUrl + '"')
    expect(html).toContain('<meta property="og:image:type" content="image/jpeg"')
    expect(html).toContain('<meta property="og:image:width" content="1200"')
    expect(html).toContain('<meta property="og:image:height" content="630"')
    expect(html).toContain('<meta property="og:image:alt" content="Qlic')
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image"')
    expect(html).toContain('<meta name="twitter:image" content="' + imageUrl + '"')
    expect(readFileSync(new URL("../public/qlic-share.jpg", import.meta.url)).subarray(0, 3))
      .toEqual(Buffer.from([0xff, 0xd8, 0xff]))
  })
})
